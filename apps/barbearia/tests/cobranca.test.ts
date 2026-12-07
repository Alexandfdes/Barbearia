// A cobrança pela Asaas: o Checkout, o webhook e o cancelar (`src/lib/cobranca.ts`).
//
// ── O QUE ISTO IMPEDE ────────────────────────────────────────────────────────
//
// O webhook é a única coisa que muda o status de uma barbearia sozinho — e cada
// defeito dele é dinheiro ou site fora do ar de alguém:
//
//  - webhook aberto: qualquer um marca qualquer barbearia como paga;
//  - evento repetido processado de novo: a Asaas entrega "pelo menos uma vez";
//  - evento de uma barbearia mexendo em outra;
//  - a cobrança vencida de uma assinatura ANTIGA — removida quando o dono trocou
//    de cartão — atrasando quem já está em dia;
//  - pagamento desfazendo a suspensão que você fez à mão;
//  - estorno reativando ou desligando sozinho.
//
// E do Checkout: o número do cartão nunca passa por aqui, a primeira cobrança é
// no dia seguinte ao fim do teste, e a chave da Asaas não aparece em lugar nenhum.
//
// A Asaas daqui é de mentira (`fetch` trocado). Os eventos seguem os exemplos da
// documentação de 10/10/2026 — menos os do bloco "como no sandbox", que seguem o que o sandbox
// de verdade mandou em 23/11/2026 (`docs/PENDENCIAS-ABERTAS.md` §4.14).
import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import postgres from 'postgres';
import { formatInTimeZone, fromZonedTime } from 'date-fns-tz';
import { exigirBancoDeTeste } from './guardaBanco.js';
import { recriarSchema } from './migrations.js';
import { fimDaCarencia, situacaoDe, type Situacao } from '../src/lib/situacao';
import { TZ_PADRAO as TZ } from '../src/lib/timezone';
import {
  CHECKOUTS_GUARDADOS, dataDaPrimeiraCobranca, erroDefinitivo, fimDoPeriodoPago, podeCadastrarCartao, primeiraCobrancaDaBarbearia,
  referenciaDaBarbearia, umMesDepois,
} from '../src/lib/cobranca';
import { configDaAsaas } from '../src/lib/asaas';
import { tokenConfere } from '../src/pages/api/asaas/webhook';

process.env.SESSION_SECRET ??= 'segredo-de-teste-com-mais-de-32-caracteres-ok';

const TEM_BANCO = Boolean(process.env.DATABASE_URL);
if (TEM_BANCO) exigirBancoDeTeste(process.env.DATABASE_URL);

const DIA = 24 * 60 * 60 * 1000;
const diaNoFuso = (d: Date) => formatInTimeZone(d, TZ, 'yyyy-MM-dd');
const meiaNoite = (dia: string) => fromZonedTime(`${dia}T00:00:00`, TZ);

// ── A Asaas de mentira ──────────────────────────────────────────────────────

interface Chamada { metodo: string; caminho: string; corpo: unknown; cabecalhos: Record<string, string> }
let chamadas: Chamada[] = [];
let responder: (c: Chamada) => { status?: number; corpo?: unknown } = () => ({ corpo: {} });

function ligarAsaasDeMentira(): void {
  vi.stubGlobal('fetch', vi.fn(async (url: string | URL, init?: RequestInit) => {
    const u = new URL(String(url));
    const c: Chamada = {
      metodo: init?.method ?? 'GET',
      caminho: u.pathname.replace(/^\/v3/, '') + u.search,
      corpo: init?.body ? JSON.parse(String(init.body)) : undefined,
      cabecalhos: Object.fromEntries(new Headers(init?.headers).entries()),
    };
    chamadas.push(c);
    const r = responder(c);
    return new Response(r.corpo === undefined ? '' : JSON.stringify(r.corpo), {
      status: r.status ?? 200, headers: { 'content-type': 'application/json' },
    });
  }));
}

const AMBIENTE = {
  ASAAS_API_KEY: 'chave-de-teste-que-nunca-pode-vazar',
  ASAAS_URL: 'http://asaas.de.mentira/v3',
  ASAAS_WEBHOOK_TOKEN: 'token-do-webhook-de-teste',
};

// ── Sem banco: as regras ────────────────────────────────────────────────────

describe('quem pode ir ao Checkout', () => {
  const agora = new Date('2026-10-10T15:00:00Z');
  const casos: [string, Situacao, boolean][] = [
    ['no teste', { fase: 'teste', ate: new Date(agora.getTime() + 3 * DIA) }, true],
    ['na carência do teste', { fase: 'carencia', motivo: 'teste', ate: agora }, true],
    ['na carência da cobrança', { fase: 'carencia', motivo: 'cobranca', ate: agora }, true],
    ['fora do ar por falta de pagamento', { fase: 'suspensa', motivo: 'cobranca', desde: agora }, true],
    ['fora do ar depois de cancelar', { fase: 'suspensa', motivo: 'cancelada', desde: agora }, true],
    ['cancelou e ainda está no período pago — reativa', { fase: 'ativa', encerraEm: new Date(agora.getTime() + DIA) }, true],
    ['em dia — já tem cartão', { fase: 'ativa' }, false],
    ['tirada do ar à mão', { fase: 'suspensa', motivo: 'manual', desde: null }, false],
    ['encerrada', { fase: 'cancelada' }, false],
  ];
  for (const [nome, s, esperado] of casos) {
    it(nome, () => expect(podeCadastrarCartao(s)).toBe(esperado));
  }
});

describe('o dia da primeira cobrança', () => {
  const agora = new Date('2026-10-10T15:00:00Z');

  it('no teste: o dia seguinte ao último dia do teste — nada é cobrado antes', () => {
    // Teste até o fim de 15/10: `ate` é a meia-noite que começa o dia 16, no fuso.
    const ate = meiaNoite('2026-10-16');
    expect(dataDaPrimeiraCobranca({ fase: 'teste', ate }, TZ, agora)).toBe('2026-10-16');
  });

  it('cancelou e ainda está no período pago: o dia em que ele acaba — o mesmo mês não é cobrado duas vezes', () => {
    const encerraEm = meiaNoite('2026-11-03');
    expect(dataDaPrimeiraCobranca({ fase: 'ativa', encerraEm }, TZ, agora)).toBe('2026-11-03');
  });

  it('na carência, fora do ar e com a cobrança atrasada: hoje, no fuso da barbearia', () => {
    for (const s of [
      { fase: 'carencia', motivo: 'teste', ate: agora },
      { fase: 'suspensa', motivo: 'cobranca', desde: agora },
      { fase: 'suspensa', motivo: 'cancelada', desde: agora },
    ] as Situacao[]) {
      expect(dataDaPrimeiraCobranca(s, TZ, agora)).toBe(diaNoFuso(agora));
    }
  });

  it('o dia é o do fuso, não o do servidor: 23h de Fortaleza já é amanhã em UTC', () => {
    const noite = fromZonedTime('2026-10-10T23:30:00', TZ);
    expect(dataDaPrimeiraCobranca({ fase: 'carencia', motivo: 'teste', ate: noite }, TZ, noite)).toBe('2026-10-10');
  });

  it('a tela de assinatura promete o dia pela MESMA função do Checkout — a que sabe da dívida (23/11/2026)', () => {
    // Ela chamava `dataDaPrimeiraCobranca` sem o `deve`: a quem cancelou devendo, prometia "até lá,
    // nada é cobrado" no fim da carência, e o Checkout cobrava no mesmo dia. O caso com banco, lá
    // embaixo ("cancelou DEVENDO"), prova a função; este, que a tela usa a função.
    const tela = readFileSync('src/pages/admin/assinatura.astro', 'utf8');
    expect(tela).toMatch(/await primeiraCobrancaDaBarbearia\(tenant\.id, situacao, fuso\)/);
    expect(tela).not.toMatch(/dataDaPrimeiraCobranca/);
  });
});

describe('um mês depois do vencimento pago', () => {
  it('o mesmo dia no mês seguinte — e o último dia, quando o mês seguinte não tem aquele', () => {
    expect(umMesDepois('2026-11-26')).toBe('2026-12-26');
    expect(umMesDepois('2026-12-26')).toBe('2027-01-26');
    expect(umMesDepois('2026-10-31')).toBe('2026-11-30');
    expect(umMesDepois('2027-01-31')).toBe('2027-02-28');
    expect(umMesDepois('2028-01-31')).toBe('2028-02-29');
  });
});

describe('o fim do período pago', () => {
  const agora = new Date('2026-10-10T15:00:00Z');
  it('a meia-noite, no fuso, do dia da próxima cobrança', () => {
    expect(fimDoPeriodoPago('2026-11-10', TZ, agora).toISOString()).toBe(meiaNoite('2026-11-10').toISOString());
  });
  it('sem data, com a data no passado ou com lixo: agora', () => {
    for (const v of [undefined, null, '', '2026-01-01', 'amanhã']) {
      expect(fimDoPeriodoPago(v as string | null | undefined, TZ, agora).getTime(), String(v)).toBe(agora.getTime());
    }
  });
});

describe('a situação de quem cancelou', () => {
  const encerraEm = meiaNoite('2026-11-10');
  it('antes do fim do período pago: em dia, com a data de saída', () => {
    expect(situacaoDe({ status: 'active', encerraEm, fuso: TZ }, new Date(encerraEm.getTime() - 1000)))
      .toEqual({ fase: 'ativa', encerraEm });
  });
  it('depois: fora do ar, sem carência — foi escolha dele', () => {
    expect(situacaoDe({ status: 'active', encerraEm, fuso: TZ }, encerraEm))
      .toEqual({ fase: 'suspensa', motivo: 'cancelada', desde: encerraEm });
  });
  it('sem data de saída, em dia como sempre', () => {
    expect(situacaoDe({ status: 'active', encerraEm: null, fuso: TZ })).toEqual({ fase: 'ativa' });
  });
});

describe('a configuração da Asaas', () => {
  it('sem chave, a cobrança está desligada', () => {
    expect(configDaAsaas({})).toBeNull();
    expect(configDaAsaas({ ASAAS_API_KEY: '   ' })).toBeNull();
  });
  it('⚠️ sem ASAAS_AMBIENTE=producao é sandbox — a variável esquecida não cobra ninguém', () => {
    expect(configDaAsaas({ ASAAS_API_KEY: 'x' })?.url).toBe('https://api-sandbox.asaas.com/v3');
    expect(configDaAsaas({ ASAAS_API_KEY: 'x', ASAAS_AMBIENTE: 'prod' })?.ambiente).toBe('sandbox');
    expect(configDaAsaas({ ASAAS_API_KEY: 'x', ASAAS_AMBIENTE: 'producao' })?.url).toBe('https://api.asaas.com/v3');
  });
});

describe('o token do webhook', () => {
  it('confere só o igual, e nunca sem token configurado', () => {
    expect(tokenConfere('abc', 'abc')).toBe(true);
    expect(tokenConfere('abd', 'abc')).toBe(false);
    expect(tokenConfere('', 'abc')).toBe(false);
    expect(tokenConfere(null, 'abc')).toBe(false);
    expect(tokenConfere('abc', undefined)).toBe(false);
    expect(tokenConfere('', '')).toBe(false);
  });
});

describe('o erro que não volta para a fila da Asaas', () => {
  it('dado em conflito (23) e dado que o banco recusa (22): é do evento, e se repetiria em toda reentrega — não volta', () => {
    for (const code of ['23505', '23503', '23514', '22P02', '22P05', '22007']) expect(erroDefinitivo({ code })).toBe(true);
  });

  it('o resto volta: concorrência, conexão — e erro de programa, que quebraria todos os eventos iguais', () => {
    for (const code of ['40001', '40P01', '08006', '57P01', '53300', '42703', '42P01', '42501', 'ECONNREFUSED', 'CONNECTION_CLOSED']) {
      expect(erroDefinitivo({ code })).toBe(false);
    }
    expect(erroDefinitivo(new TypeError('x is undefined'))).toBe(false);
    expect(erroDefinitivo(null)).toBe(false);
    expect(erroDefinitivo(undefined)).toBe(false);
  });
});

describe('o middleware deixa passar o que a cobrança precisa — e só isso', () => {
  const fonte = readFileSync('src/middleware.ts', 'utf8');
  it('o webhook passa antes de decidir a barbearia, mas DEPOIS da conferência da origem', () => {
    const corpo = fonte.slice(fonte.indexOf('export const onRequest'));
    expect(corpo.indexOf("caminho.startsWith('/api/asaas/')")).toBeGreaterThan(corpo.indexOf('motivoDaRecusa('));
    expect(corpo.indexOf("caminho.startsWith('/api/asaas/')")).toBeLessThan(corpo.indexOf('tenantDaRequisicao('));
  });
  it('fora do ar, abre a tela de assinatura, o botão do cartão, o cancelar e os dados em planilha — e nada mais', () => {
    // O cancelar também: fora do ar pela cobrança, a assinatura segue viva na Asaas.
    // E, desde 11/10/2026, as duas rotas da exportação (`lib/exportacao.ts`): quem
    // saiu leva a lista de clientes. O conjunto delas é conferido em
    // `tests/exportacao.test.ts` — são as duas, e só elas.
    expect(fonte).toMatch(/if \(caminho === TELA_DE_ASSINATURA \|\| caminho === ROTA_DO_CARTAO \|\| caminho === ROTA_DO_CANCELAMENTO\s*\|\|\s*ROTAS_DA_EXPORTACAO\.has\(caminho\)\) \{\s*return servirComTenant/);
    expect(fonte.split('servirComTenant(fora.tenant').length - 1).toBe(1);
  });
});

// ── Com banco: o webhook ────────────────────────────────────────────────────

let conn: ReturnType<typeof postgres>;
let sqlConnDoApp: { end: (o?: { timeout?: number }) => Promise<void> };
let carregarTenants: (forcar?: boolean) => Promise<void>;
let tenantDoHost: (r: Request) => { id: number } | null;
let tenantSuspensoDoHost: (h: string | null) => { id: number } | null;
let WEBHOOK: (ctx: { request: Request }) => Promise<Response>;
let CARTAO: (ctx: { request: Request }) => Promise<Response>;
let CANCELAR: (ctx: { request: Request }) => Promise<Response>;
let makeSessionCookie: (d: { barberId: number; role: 'admin' | 'barber'; tenantId: number }) => Promise<string>;

const ambienteAntes: Record<string, string | undefined> = {};

beforeAll(async () => {
  if (!TEM_BANCO) return;
  for (const [k, v] of Object.entries(AMBIENTE)) { ambienteAntes[k] = process.env[k]; process.env[k] = v; }
  conn = postgres(process.env.DATABASE_URL!, { max: 1, onnotice: () => {} });
  await recriarSchema(conn);
  const daqui7 = new Date(Date.now() + 7 * DIA);
  const ha20 = new Date(Date.now() - 20 * DIA);
  const ha10 = new Date(Date.now() - 10 * DIA);
  const agora = new Date();
  await conn`INSERT INTO tenants (id, slug, business_name, status, trial_ends_at, past_due_since, asaas_customer_id, asaas_subscription_id, asaas_checkout_ids) VALUES
    (1,  'ze',       'Cortes do Zé',      'trial',     ${daqui7}, NULL,      NULL,         NULL,         '{chk_ze}'),
    (2,  'vintage',  'Barbearia Vintage', 'trial',     ${daqui7}, NULL,      NULL,         NULL,         '{chk_vintage}'),
    (3,  'manual',   'Tirada à Mão',      'suspended', NULL,      NULL,      'cus_manual', 'sub_manual', '{}'),
    (4,  'novo',     'Barbearia Nova',    'trial',     ${daqui7}, NULL,      NULL,         NULL,         '{}'),
    (5,  'antigo',   'Cliente Antigo',    'trial',     ${daqui7}, NULL,      'cus_antigo', NULL,         '{}'),
    (6,  'vencido',  'Teste Vencido',     'trial',     ${ha20},   NULL,      NULL,         NULL,         '{}'),
    (7,  'emdia',    'Em Dia',            'active',    NULL,      NULL,      'cus_emdia',  'sub_emdia',  '{}'),
    (8,  'atrasado', 'Atrasado',          'past_due',  NULL,      ${agora},  'cus_atr',    'sub_atr',    '{}'),
    (9,  'dono-a',   'Do Mesmo Dono A',   'trial',     ${daqui7}, NULL,      NULL,         NULL,         '{chk_a}'),
    (10, 'dono-b',   'Do Mesmo Dono B',   'trial',     ${daqui7}, NULL,      NULL,         NULL,         '{chk_b}'),
    (11, 'fora',     'Fora pela Cobrança', 'past_due', NULL,      ${ha10},   'cus_fora',   'sub_fora',   '{}'),
    (12, 'prazo-paga',   'Prazo e Pagou',     'past_due', NULL,   ${ha10},   'cus_pp',     'sub_pp',     '{}'),
    (13, 'prazo-cancela', 'Prazo e Cancelou', 'past_due', NULL,   ${ha10},   'cus_pc',     'sub_pc',     '{}'),
    (14, 'espera',   'Esperando Aprovação', 'trial',   ${daqui7}, NULL,      NULL,         NULL,         '{}'),
    (15, 'real',     'Como no Sandbox',   'trial',     ${daqui7}, NULL,      NULL,         NULL,         '{chk_real}')`;
  // A 14 veio do cadastro pela web e espera a aprovação do operador (migration 0020).
  await conn`UPDATE tenants SET site_aprovado_em = NULL WHERE id = 14`;
  // As duas com a carência estendida pelo operador (migration 0016): a cobrança
  // falhou há 10 dias, e elas continuam no ar.
  await conn`UPDATE tenants SET carencia_ate = ${new Date(Date.now() + 5 * DIA)} WHERE id IN (12, 13)`;
  await conn`SELECT setval('tenants_id_seq', 20)`;
  // Um dono por barbearia, e um barbeiro comum na 4.
  await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone, email) VALUES
    (4, 40, 'Dono Novo',    'dono', 'admin',  'x', true, '84990000040', 'dono@novo.com.br'),
    (4, 41, 'Barbeiro',     'barb', 'barber', 'x', true, '84990000041', NULL),
    (5, 50, 'Dono Antigo',  'dono', 'admin',  'x', true, '84990000050', 'dono@antigo.com.br'),
    (6, 60, 'Dono Vencido', 'dono', 'admin',  'x', true, '84990000060', NULL),
    (7, 70, 'Dono Em Dia',  'dono', 'admin',  'x', true, '84990000070', NULL),
    (8, 80, 'Dono Atraso',  'dono', 'admin',  'x', true, '84990000080', NULL),
    (3, 30, 'Dono Manual',  'dono', 'admin',  'x', true, '84990000030', NULL),
    (11, 110, 'Dono Fora',  'dono', 'admin',  'x', true, '84990000110', NULL),
    (12, 120, 'Dono PP',    'dono', 'admin',  'x', true, '84990000120', NULL),
    (13, 130, 'Dono PC',    'dono', 'admin',  'x', true, '84990000130', NULL),
    (14, 140, 'Dono Espera', 'dono', 'admin', 'x', true, '84990000140', 'dono@espera.com.br')`;

  ({ POST: WEBHOOK } = await import('../src/pages/api/asaas/webhook.js') as never);
  ({ POST: CARTAO } = await import('../src/pages/api/admin/assinatura/cartao.js') as never);
  ({ POST: CANCELAR } = await import('../src/pages/api/admin/assinatura/cancelar.js') as never);
  ({ makeSessionCookie } = await import('../src/lib/session.js') as never);
  const tenant = await import('../src/lib/tenant.js');
  carregarTenants = tenant.carregarTenants;
  tenantDoHost = tenant.tenantDoHost as never;
  tenantSuspensoDoHost = tenant.tenantSuspensoDoHost as never;
  await carregarTenants(true);
  ({ sqlConn: sqlConnDoApp } = await import('../src/db/index.js') as never);
}, 60_000);

afterAll(async () => {
  if (!TEM_BANCO) return;
  for (const [k, v] of Object.entries(ambienteAntes)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; }
  await conn?.end({ timeout: 5 });
  await sqlConnDoApp?.end({ timeout: 5 });
});

beforeEach(() => {
  chamadas = [];
  responder = () => ({ corpo: {} });
  ligarAsaasDeMentira();
});
afterEach(() => { vi.unstubAllGlobals(); });

async function enviar(evento: Record<string, unknown>, token: string | null = AMBIENTE.ASAAS_WEBHOOK_TOKEN) {
  const r = await WEBHOOK({
    request: new Request('https://painel.fadeline.com.br/api/asaas/webhook', {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(token === null ? {} : { 'asaas-access-token': token }) },
      body: JSON.stringify(evento),
    }),
  });
  return { status: r.status, corpo: await r.json() as Record<string, unknown> };
}

async function linha(id: number) {
  const [t] = await conn`
    SELECT status, past_due_since, subscription_ends_at, asaas_customer_id, asaas_subscription_id, asaas_checkout_ids
    FROM tenants WHERE id = ${id}`;
  return t;
}

async function desfecho(eventoId: string) {
  const [e] = await conn`SELECT tenant_id, outcome FROM webhook_events WHERE gateway_event_id = ${eventoId}`;
  return e;
}

describe.skipIf(!TEM_BANCO)('o webhook só aceita a Asaas', () => {
  it('sem ASAAS_WEBHOOK_TOKEN configurado, recusa tudo — webhook aberto seria qualquer um pagando qualquer barbearia', async () => {
    const antes = process.env.ASAAS_WEBHOOK_TOKEN;
    delete process.env.ASAAS_WEBHOOK_TOKEN;
    try {
      const r = await enviar({ id: 'evt_sem_token', event: 'CHECKOUT_PAID', checkout: { id: 'chk_ze' } }, 'qualquer');
      expect(r.status).toBe(503);
    } finally {
      process.env.ASAAS_WEBHOOK_TOKEN = antes;
    }
    expect(await desfecho('evt_sem_token')).toBeUndefined();
  });

  it('token errado ou ausente: 401, e nada é gravado', async () => {
    expect((await enviar({ id: 'evt_falso', event: 'CHECKOUT_PAID', checkout: { id: 'chk_ze' } }, 'chute')).status).toBe(401);
    expect((await enviar({ id: 'evt_falso', event: 'CHECKOUT_PAID', checkout: { id: 'chk_ze' } }, null)).status).toBe(401);
    expect(await desfecho('evt_falso')).toBeUndefined();
    expect((await linha(1)).status).toBe('trial');
  });

  it('evento sem id ou sem tipo: 400', async () => {
    expect((await enviar({ event: 'CHECKOUT_PAID' })).status).toBe(400);
    expect((await enviar({ id: 'evt_x' })).status).toBe(400);
  });
});

describe.skipIf(!TEM_BANCO)('o webhook mantém a barbearia em dia', () => {
  it('CHECKOUT_PAID: a barbearia DO Checkout fica em dia, guarda o cliente e desliga as notificações dele — a outra não muda', async () => {
    const r = await enviar({ id: 'evt_1', event: 'CHECKOUT_PAID', checkout: { id: 'chk_ze', customer: 'cus_ze', status: 'PAID' } });
    expect(r).toEqual({ status: 200, corpo: { ok: true } });
    expect(await linha(1)).toMatchObject({ status: 'active', asaas_customer_id: 'cus_ze', past_due_since: null });
    expect((await linha(2)).status).toBe('trial');
    expect(await desfecho('evt_1')).toMatchObject({ tenant_id: 1, outcome: 'em dia: o cartão foi cadastrado' });
    await vi.waitFor(() => expect(chamadas).toHaveLength(1));
    expect(chamadas[0]).toMatchObject({ metodo: 'PUT', caminho: '/customers/cus_ze', corpo: { notificationDisabled: true } });
    expect(chamadas[0].cabecalhos.access_token).toBe(AMBIENTE.ASAAS_API_KEY);
    expect(chamadas[0].cabecalhos['user-agent']).toMatch(/^Fadeline\//);
  });

  it('o mesmo evento de novo: 200, e nada acontece duas vezes', async () => {
    const r = await enviar({ id: 'evt_1', event: 'CHECKOUT_PAID', checkout: { id: 'chk_ze', customer: 'cus_ze' } });
    expect(r).toEqual({ status: 200, corpo: { ok: true, duplicado: true } });
    const [{ n }] = await conn`SELECT count(*)::int AS n FROM webhook_events WHERE gateway_event_id = 'evt_1'`;
    expect(n).toBe(1);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(chamadas).toHaveLength(0);
  });

  it('SUBSCRIPTION_CREATED, achado pelo cliente: liga a assinatura à barbearia', async () => {
    await enviar({ id: 'evt_2', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_ze_1', customer: 'cus_ze', nextDueDate: '2026-12-01' } });
    expect((await linha(1)).asaas_subscription_id).toBe('sub_ze_1');
    expect(chamadas).toHaveLength(0); // não havia assinatura antes: nada a remover
  });

  it('a cobrança que falha atrasa desde a PRIMEIRA falha; a paga põe em dia', async () => {
    await enviar({ id: 'evt_3', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_1', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    const atrasada = await linha(1);
    expect(atrasada.status).toBe('past_due');
    expect(Date.now() - atrasada.past_due_since.getTime()).toBeLessThan(60_000);

    await enviar({ id: 'evt_4', event: 'PAYMENT_CREDIT_CARD_CAPTURE_REFUSED', payment: { id: 'pay_1', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect((await linha(1)).past_due_since.getTime()).toBe(atrasada.past_due_since.getTime());

    await enviar({ id: 'evt_5', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_1', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect(await linha(1)).toMatchObject({ status: 'active', past_due_since: null });
  });

  it('atrasada, o pagamento de OUTRA cobrança — o do mês passado, que no cartão chega 32 dias depois — não tira do atraso', async () => {
    await enviar({ id: 'evt_m1', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_nov', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect((await linha(1)).status).toBe('past_due');
    // O PAYMENT_RECEIVED da pay_1, paga em outubro: o dinheiro ficou disponível agora.
    await enviar({ id: 'evt_m2', event: 'PAYMENT_RECEIVED', payment: { id: 'pay_1', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect((await linha(1)).status).toBe('past_due');
    expect((await desfecho('evt_m2')).outcome).toBe('continua atrasada: a cobrança paga não é a que falhou (pay_nov)');
    // A que falhou, paga: aí sim.
    await enviar({ id: 'evt_m3', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_nov', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect(await linha(1)).toMatchObject({ status: 'active', past_due_since: null });
  });

  it('a carência estendida pelo operador cai com o pagamento — e a falha seguinte começa os 3 dias de novo', async () => {
    const carenciaAte = async () => (await conn`SELECT carencia_ate FROM tenants WHERE id = 12`)[0].carencia_ate as Date | null;
    const host = 'prazo-paga.fadeline.com.br';
    await carregarTenants(true);
    expect(tenantDoHost(new Request(`https://${host}/`, { headers: { host } }))?.id).toBe(12); // no ar pela extensão
    expect(await carenciaAte()).not.toBeNull();

    await enviar({ id: 'evt_pp_1', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_pp', customer: 'cus_pp', subscription: 'sub_pp' } });
    expect(await linha(12)).toMatchObject({ status: 'active', past_due_since: null });
    expect(await carenciaAte()).toBeNull();

    await enviar({ id: 'evt_pp_2', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_pp_2', customer: 'cus_pp', subscription: 'sub_pp' } });
    const atrasada = await linha(12);
    expect(atrasada.status).toBe('past_due');
    expect(await carenciaAte()).toBeNull();
    expect(situacaoDe({ status: 'past_due', atrasadaDesde: atrasada.past_due_since, carenciaAte: null, fuso: TZ }))
      .toEqual({ fase: 'carencia', motivo: 'cobranca', ate: fimDaCarencia(atrasada.past_due_since, TZ) });
  });

  it('cartão trocado: a assinatura nova entra, a antiga é removida na Asaas — e um evento atrasado da antiga não atrasa ninguém', async () => {
    responder = (c) => ({ corpo: c.metodo === 'GET' ? { id: 'sub_ze_1', status: 'ACTIVE', deleted: false } : { deleted: true } });
    await enviar({ id: 'evt_6', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_ze_2', customer: 'cus_ze' } });
    expect((await linha(1)).asaas_subscription_id).toBe('sub_ze_2');
    await vi.waitFor(() => expect(chamadas).toHaveLength(2));
    expect(chamadas.map((c) => `${c.metodo} ${c.caminho}`)).toEqual(['GET /subscriptions/sub_ze_1', 'DELETE /subscriptions/sub_ze_1']);

    await enviar({ id: 'evt_7', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_velho', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect((await linha(1)).status).toBe('active');
    expect((await desfecho('evt_7')).outcome).toMatch(/não é mais a desta barbearia/);
  });

  it('o PAGAMENTO numa assinatura antiga — que devia ter sido removida — pede olho: é o dono pagando duas (23/11/2026)', async () => {
    // A remoção da antiga é um efeito depois do commit: falhou (a Asaas fora, um reinício), e ela
    // continuou cobrando o cartão antigo. Até 23/11/2026 o pagamento dela virava "nada muda", fora
    // do "pede olho" do operador — e quem descobria a cobrança em dobro era o dono, pela fatura.
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { DESFECHOS_QUE_PEDEM_OLHO } = await import('../src/lib/operadorBarbearias');
    await enviar({ id: 'evt_7b', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_dobro', customer: 'cus_ze', subscription: 'sub_ze_1', dueDate: '2026-01-10' } });
    const d = (await desfecho('evt_7b')).outcome as string;
    expect(d).toMatch(/^alerta: pagamento numa assinatura que não é mais a desta barbearia \(sub_ze_1\)/);
    expect(DESFECHOS_QUE_PEDEM_OLHO.some((p) => d.startsWith(p))).toBe(true);
    expect(aviso).toHaveBeenCalledWith(expect.stringMatching(/pay_dobro na assinatura sub_ze_1, que não é mais a da barbearia 1/));
    // O PAYMENT_RECEIVED de um mês pago ANTES da troca chega ~32 dias depois do CONFIRMED: normal.
    await enviar({ id: 'evt_7c', event: 'PAYMENT_RECEIVED', payment: { id: 'pay_1', customer: 'cus_ze', subscription: 'sub_ze_1' } });
    expect((await desfecho('evt_7c')).outcome).toBe('nada muda: cobrança de uma assinatura que não é mais a desta barbearia');
    // E a assinatura NOVA, cujo SUBSCRIPTION_CREATED ainda não chegou, também é "outra" — mas nunca
    // foi desta barbearia: alertar mandaria o operador remover a que vai valer (revisão de 23/11/2026).
    await enviar({ id: 'evt_7d', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_nova', customer: 'cus_ze', subscription: 'sub_ze_nova' } });
    expect((await desfecho('evt_7d')).outcome).toBe('nada muda: cobrança de uma assinatura que não é mais a desta barbearia');
    expect(await linha(1)).toMatchObject({ status: 'active', asaas_subscription_id: 'sub_ze_2' });
    aviso.mockRestore();
  });

  it('a assinatura antiga que já foi removida — quem cancelou e assinou de novo — não é removida outra vez, nem gera alarme', async () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    responder = (c) => (c.caminho === '/subscriptions/sub_v1' ? { corpo: { id: 'sub_v1', deleted: true } } : { status: 404, corpo: { errors: [{ code: 'not_found' }] } });
    // O cliente ela já conhece: o assunto aqui é a assinatura, e o desligar das notificações
    // (que o cliente novo pede no SUBSCRIPTION_CREATED, desde 23/11/2026) não entra na conta.
    await conn`UPDATE tenants SET asaas_subscription_id = 'sub_v1', asaas_customer_id = 'cus_v' WHERE id = 2`;
    await enviar({ id: 'evt_v2', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_v2', customer: 'cus_v', externalReference: 'barbearia:2' } });
    await enviar({ id: 'evt_v3', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_v3', customer: 'cus_v', externalReference: 'barbearia:2' } });
    await vi.waitFor(() => expect(chamadas).toHaveLength(2));
    await new Promise((resolve) => setTimeout(resolve, 50));
    // Removida (deleted) ou que a Asaas nem acha (404): só a leitura, nenhum DELETE.
    expect(chamadas.map((c) => `${c.metodo} ${c.caminho}`)).toEqual(['GET /subscriptions/sub_v1', 'GET /subscriptions/sub_v2']);
    expect(aviso).not.toHaveBeenCalled();
    await conn`UPDATE tenants SET asaas_subscription_id = NULL, asaas_customer_id = NULL WHERE id = 2`;
    aviso.mockRestore();
  });

  it('a cobrança avulsa, fora da assinatura, não mexe em nada', async () => {
    await enviar({ id: 'evt_8', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_avulsa', customer: 'cus_ze', subscription: null } });
    expect((await linha(1)).status).toBe('active');
  });

  it('estorno e contestação: alerta no log, e nada muda sozinho', async () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    for (const [id, tipo] of [['evt_9', 'PAYMENT_REFUNDED'], ['evt_10', 'PAYMENT_CHARGEBACK_REQUESTED']]) {
      await enviar({ id, event: tipo, payment: { id: 'pay_2', customer: 'cus_ze', subscription: 'sub_ze_2' } });
      expect((await desfecho(id)).outcome).toMatch(/^alerta/);
    }
    expect((await linha(1)).status).toBe('active');
    expect(aviso).toHaveBeenCalledWith(expect.stringMatching(/PAYMENT_REFUNDED na barbearia 1/));
    aviso.mockRestore();
  });

  it('suspensa à mão continua suspensa, mesmo com pagamento — pagamento não desfaz o que você fez', async () => {
    await enviar({ id: 'evt_11', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_m', customer: 'cus_manual', subscription: 'sub_manual' } });
    expect((await linha(3)).status).toBe('suspended');
    await enviar({ id: 'evt_12', event: 'CHECKOUT_PAID', checkout: { id: 'chk_qualquer', customer: 'cus_manual' } });
    expect((await linha(3)).status).toBe('suspended');
  });

  it('a referência do Checkout (barbearia:N) também acha a barbearia — e só ela', async () => {
    expect(referenciaDaBarbearia(2)).toBe('barbearia:2');
    await enviar({ id: 'evt_13', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_vintage', customer: 'cus_vintage', externalReference: 'barbearia:2' } });
    expect(await linha(2)).toMatchObject({ asaas_subscription_id: 'sub_vintage', asaas_customer_id: 'cus_vintage', status: 'trial' });
    expect((await linha(1)).asaas_subscription_id).toBe('sub_ze_2');
  });

  it('o evento de uma barbearia não encosta na outra', async () => {
    await enviar({ id: 'evt_14', event: 'CHECKOUT_PAID', checkout: { id: 'chk_vintage', customer: 'cus_vintage' } });
    await enviar({ id: 'evt_15', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_v', customer: 'cus_vintage', subscription: 'sub_vintage' } });
    expect((await linha(2)).status).toBe('past_due');
    expect(await linha(1)).toMatchObject({ status: 'active', past_due_since: null });
  });

  it('evento que não acha barbearia nenhuma fica guardado, sem barbearia, e responde 200 — recusar pararia a fila', async () => {
    const r = await enviar({ id: 'evt_16', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_x', customer: 'cus_ninguem', subscription: 'sub_ninguem' } });
    expect(r.status).toBe(200);
    expect(await desfecho('evt_16')).toMatchObject({ tenant_id: null, outcome: expect.stringMatching(/^sem barbearia/) });
  });

  it('evento que não interessa: registrado, 200', async () => {
    expect((await enviar({ id: 'evt_17', event: 'PAYMENT_CREATED', payment: { id: 'pay_3', customer: 'cus_ze', subscription: 'sub_ze_2' } })).status).toBe(200);
    expect((await desfecho('evt_17')).outcome).toBe('registrado');
  });

  it('assinatura em vigor removida na Asaas, por fora do painel: no ar até um mês depois da última cobrança PAGA — não até o nextDueDate; a de uma antiga não muda nada', async () => {
    // A cobrança paga vence no dia 10 do mês que vem; o período pago acaba no dia 10 do outro.
    // Dia 10: o "um mês depois" não depende do tamanho do mês (esse caso está em `umMesDepois`).
    const [ano, mes] = diaNoFuso(new Date()).split('-').map(Number);
    const dia10 = (n: number) => {
      const m = mes - 1 + n;
      return `${ano + Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, '0')}-10`;
    };
    // O `nextDueDate` que a Asaas manda já está DOIS ciclos à frente (sandbox, 23/11/2026): até
    // 23/11 era ele o fim, e o site ficava um mês a mais no ar sem pagar.
    await enviar({ id: 'evt_18a', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_ze_pago', customer: 'cus_ze', subscription: 'sub_ze_2', dueDate: dia10(1) } });
    await enviar({ id: 'evt_18', event: 'SUBSCRIPTION_DELETED', subscription: { id: 'sub_ze_1', customer: 'cus_ze', nextDueDate: dia10(3) } });
    expect((await linha(1)).subscription_ends_at).toBeNull();

    await enviar({ id: 'evt_19', event: 'SUBSCRIPTION_DELETED', subscription: { id: 'sub_ze_2', customer: 'cus_ze', nextDueDate: dia10(3) } });
    expect((await desfecho('evt_19')).outcome).toBe('assinatura encerrada: no ar até o fim do período pago');
    expect((await linha(1)).subscription_ends_at.toISOString()).toBe(meiaNoite(dia10(2)).toISOString());

    await carregarTenants(true);
    const req = new Request('https://ze.fadeline.com.br/', { headers: { host: 'ze.fadeline.com.br' } });
    expect(tenantDoHost(req)?.id).toBe(1); // ainda no ar
  });

  it('o papel do app não lê a tabela de eventos — só o webhook, como dono', async () => {
    await expect(conn.begin(async (tx) => {
      await tx`SET LOCAL ROLE barbearia_app`;
      await tx`SELECT set_config('app.tenant_id', '1', true)`;
      await tx`SELECT count(*) FROM webhook_events`;
    })).rejects.toThrow(/permission denied/);
  });
});

// ── Os eventos como o sandbox da Asaas mandou (23/11/2026) ──────────────────
//
// O dono novo vai ao Checkout sem cliente, e a página da Asaas o cria. O que chegou, nesta ordem
// (as chaves e os nulos são os do sandbox; os valores pessoais, não):
//  - CHECKOUT_PAID com `checkout.customer` e `checkout.customerData` NULOS — o evento não diz quem
//    é o cliente;
//  - SUBSCRIPTION_CREATED com o cliente, o `checkoutSession` e o `externalReference` nulo, e o
//    `nextDueDate` já dois ciclos à frente da primeira cobrança (26/01, com a primeira em 26/11).
// Os casos de cima usam `checkout.customer` preenchido — o formato da documentação —, e por isso
// não pegavam as notificações nunca desligadas nem a saída pelo `nextDueDate`.

describe.skipIf(!TEM_BANCO)('como no sandbox: o cartão do dono novo, e a assinatura removida no teste', () => {
  const doisCiclos = () => diaNoFuso(new Date(Date.now() + 62 * DIA));

  it('CHECKOUT_PAID sem cliente: em dia, achada pelo Checkout — e nada a desligar ainda', async () => {
    const r = await enviar({
      id: 'evt_real_1', event: 'CHECKOUT_PAID', dateCreated: '2026-11-23 20:24:31', account: { id: 'acc_teste' },
      checkout: {
        id: 'chk_real', link: null, status: 'PAID', customer: null, customerData: null, externalReference: 'barbearia:15',
        billingTypes: ['CREDIT_CARD'], chargeTypes: ['RECURRENT'], minutesToExpire: 60, installment: null, split: null,
        callback: { successUrl: 'https://painel.fadeline.com.br/admin/assinatura?cartao=ok' }, items: [{ name: 'Fadeline — mensal', value: 100, quantity: 1 }],
        subscription: { cycle: 'MONTHLY', nextDueDate: '2026-11-26T03:00:00+0000', endDate: null },
      },
    });
    expect(r).toEqual({ status: 200, corpo: { ok: true } });
    expect(await desfecho('evt_real_1')).toMatchObject({ tenant_id: 15, outcome: 'em dia: o cartão foi cadastrado' });
    expect(await linha(15)).toMatchObject({ status: 'active', asaas_customer_id: null, asaas_subscription_id: null });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(chamadas).toHaveLength(0);
  });

  it('SUBSCRIPTION_CREATED traz o cliente: liga a assinatura e o cliente, e desliga as notificações da Asaas para ele', async () => {
    const evento = {
      id: 'evt_real_2', event: 'SUBSCRIPTION_CREATED', dateCreated: '2026-11-23 20:24:33', account: { id: 'acc_teste' },
      subscription: {
        object: 'subscription', id: 'sub_real', dateCreated: '2026-11-23', customer: 'cus_real', paymentLink: null,
        value: 100, nextDueDate: doisCiclos(), cycle: 'MONTHLY', description: 'Fadeline — mensal', billingType: 'CREDIT_CARD',
        deleted: false, status: 'ACTIVE', externalReference: null, checkoutSession: 'chk_real', sendPaymentByPostalService: false,
        fine: { value: 0 }, interest: { value: 0 }, split: null, creditCard: { creditCardNumber: '0000', creditCardBrand: 'VISA' },
        pixAutomaticAuthorizationMode: null,
      },
    };
    expect(await enviar(evento)).toEqual({ status: 200, corpo: { ok: true } });
    expect(await linha(15)).toMatchObject({ status: 'active', asaas_customer_id: 'cus_real', asaas_subscription_id: 'sub_real' });
    await vi.waitFor(() => expect(chamadas).toHaveLength(1));
    expect(chamadas[0]).toMatchObject({ metodo: 'PUT', caminho: '/customers/cus_real', corpo: { notificationDisabled: true } });

    // A reentrega não pede de novo.
    chamadas.length = 0;
    expect(await enviar(evento)).toEqual({ status: 200, corpo: { ok: true, duplicado: true } });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(chamadas).toHaveLength(0);
  });

  it('a assinatura removida na Asaas ainda no teste, sem nada pago: no ar até o fim do TESTE — não dois meses, pelo nextDueDate', async () => {
    await enviar({
      id: 'evt_real_3', event: 'SUBSCRIPTION_DELETED',
      subscription: { object: 'subscription', id: 'sub_real', customer: 'cus_real', nextDueDate: doisCiclos(), deleted: true, status: 'INACTIVE', externalReference: null, checkoutSession: 'chk_real' },
    });
    const [{ trial_ends_at }] = await conn`SELECT trial_ends_at FROM tenants WHERE id = 15`;
    expect((await linha(15)).subscription_ends_at.toISOString()).toBe(trial_ends_at.toISOString());
  });
});

describe.skipIf(!TEM_BANCO)('o mesmo dono com duas barbearias', () => {
  it('cada Checkout pago acha a sua — o cliente repetido na Asaas não quebra nada', async () => {
    expect(await enviar({ id: 'evt_a1', event: 'CHECKOUT_PAID', checkout: { id: 'chk_a', customer: 'cus_dono' } }))
      .toEqual({ status: 200, corpo: { ok: true } });
    expect(await enviar({ id: 'evt_b1', event: 'CHECKOUT_PAID', checkout: { id: 'chk_b', customer: 'cus_dono' } }))
      .toEqual({ status: 200, corpo: { ok: true } });
    expect(await linha(9)).toMatchObject({ status: 'active', asaas_customer_id: 'cus_dono' });
    expect(await linha(10)).toMatchObject({ status: 'active', asaas_customer_id: 'cus_dono' });
  });

  it('o evento que só traz o cliente não escolhe nenhuma das duas — fica guardado, para tratar à mão', async () => {
    const r = await enviar({ id: 'evt_dono_sub', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_dono_x', customer: 'cus_dono' } });
    expect(r.status).toBe(200);
    expect(await desfecho('evt_dono_sub')).toMatchObject({ tenant_id: null, outcome: expect.stringMatching(/mais de uma barbearia/) });
    expect((await linha(9)).asaas_subscription_id).toBeNull();
    expect((await linha(10)).asaas_subscription_id).toBeNull();
  });

  it('com o Checkout na assinatura, acha a certa — e a cobrança dela atrasa só ela', async () => {
    await enviar({ id: 'evt_b2', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_dono_b', customer: 'cus_dono', checkoutSession: 'chk_b' } });
    expect((await linha(10)).asaas_subscription_id).toBe('sub_dono_b');
    expect((await linha(9)).asaas_subscription_id).toBeNull();
    await enviar({ id: 'evt_b3', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_b', customer: 'cus_dono', subscription: 'sub_dono_b' } });
    expect((await linha(10)).status).toBe('past_due');
    expect((await linha(9)).status).toBe('active');
  });
});

describe.skipIf(!TEM_BANCO)('o evento que falha', () => {
  it('por causa dele — um dado em conflito: 200, guardado com o erro, e a fila da Asaas não para', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {});
    // A assinatura da barbearia 7 chegando pelo Checkout da 9: a UNIQUE recusa,
    // e recusaria igual em toda reentrega.
    const evento = { id: 'evt_conflito', event: 'SUBSCRIPTION_CREATED', subscription: { id: 'sub_emdia', customer: 'cus_dono', checkoutSession: 'chk_a' } };
    expect(await enviar(evento)).toEqual({ status: 200, corpo: { ok: true, falhou: true } });
    expect(await desfecho('evt_conflito')).toMatchObject({ tenant_id: null, outcome: expect.stringMatching(/^erro: .*tenants_asaas_subscription_id_key/) });
    expect((await linha(9)).asaas_subscription_id).toBeNull();
    expect((await linha(7)).asaas_subscription_id).toBe('sub_emdia');
    expect(erro).toHaveBeenCalledWith(expect.stringMatching(/evt_conflito falhou de um jeito que se repetiria/), expect.anything());
    // A reentrega não tenta de novo: o evento já está guardado.
    expect(await enviar(evento)).toEqual({ status: 200, corpo: { ok: true, duplicado: true } });
    erro.mockRestore();
  });

  it('por causa do corpo, que o jsonb recusa (um \\u0000): guardado como texto, 200', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {});
    const r = await enviar({ id: 'evt_nulo', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_n', description: 'a\u0000b', subscription: 'sub_dono_b' } });
    expect(r).toEqual({ status: 200, corpo: { ok: true, falhou: true } });
    const [e] = await conn`SELECT jsonb_typeof(payload) AS tipo, payload #>> '{}' AS texto, outcome FROM webhook_events WHERE gateway_event_id = 'evt_nulo'`;
    expect(e.tipo).toBe('string');
    expect(e.texto).toContain('"pay_n"');
    expect(e.outcome).toMatch(/^erro: /);
    erro.mockRestore();
  });

  it('por erro de programa — uma coluna que não existe: 500, nada guardado; consertado, a reentrega processa', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {});
    // A cobrança paga é a que atrasou (`pay_b`, do evt_b3): desde 17/10/2026, outra não tira do atraso.
    const evento = { id: 'evt_programa', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_b', customer: 'cus_dono', subscription: 'sub_dono_b' } };
    // A coluna some de `tenants`, não de `webhook_events`: guardar o evento como
    // falha funcionaria — e é justamente o que não se quer aqui.
    await conn`ALTER TABLE tenants RENAME COLUMN asaas_subscription_id TO asaas_subscription_id_sumiu`;
    let r: Awaited<ReturnType<typeof enviar>>;
    try {
      r = await enviar(evento);
    } finally {
      await conn`ALTER TABLE tenants RENAME COLUMN asaas_subscription_id_sumiu TO asaas_subscription_id`;
    }
    // Quebraria todos os eventos iguais: a fila parar é o certo — conserta-se e religa.
    expect(r.status).toBe(500);
    expect(await desfecho('evt_programa')).toBeUndefined();
    expect((await linha(10)).status).toBe('past_due');

    expect((await enviar(evento)).status).toBe(200);
    expect((await linha(10)).status).toBe('active');
    erro.mockRestore();
  });
});

// ── O que o webhook manda tratar à mão chega ao operador (17/10/2026) ───────

describe('o que o webhook manda "tratar à mão" aparece no "pede olho" do operador', () => {
  it('todo desfecho que diz "tratar à mão" começa por um dos que pedem olho', async () => {
    const { DESFECHOS_QUE_PEDEM_OLHO } = await import('../src/lib/operadorBarbearias');
    const fonte = readFileSync('src/lib/cobranca.ts', 'utf8');
    const desfechos = [...fonte.matchAll(/['`]([^'`\n]*tratar à mão[^'`\n]*)['`]/g)].map((m) => m[1]);
    // Controle: o estorno, a barbearia ambígua e a assinatura removida fora do ar.
    expect(desfechos.length).toBeGreaterThanOrEqual(3);
    for (const d of desfechos) {
      expect(DESFECHOS_QUE_PEDEM_OLHO.some((p) => d.startsWith(p)), d).toBe(true);
    }
  });
});

describe.skipIf(!TEM_BANCO)('estorno, contestação e assinatura removida fora do ar', () => {
  it('a assinatura em vigor removida com a barbearia tirada do ar: marca a saída e pede olho', async () => {
    const dia = formatInTimeZone(new Date(Date.now() + 12 * DIA), TZ, 'yyyy-MM-dd');
    // Uma tirada do ar só deste caso: a 3 é usada pelo cancelar, mais abaixo.
    await conn`INSERT INTO tenants (id, slug, business_name, status, asaas_customer_id, asaas_subscription_id)
               VALUES (19, 'manual-2', 'Tirada à Mão 2', 'suspended', 'cus_manual_2', 'sub_manual_2')`;
    await enviar({ id: 'evt_del_manual', event: 'SUBSCRIPTION_DELETED', subscription: { id: 'sub_manual_2', customer: 'cus_manual_2', nextDueDate: dia } });
    const l = await linha(19);
    expect(l.status).toBe('suspended');
    // Reativada pelo operador, ela sai do ar no fim do período pago — e não fica em dia sem assinatura.
    expect(l.subscription_ends_at).not.toBeNull();
    // Nada pago registrado e sem teste: o fim é agora — não os 12 dias do nextDueDate (23/11/2026).
    expect(l.subscription_ends_at.getTime()).toBeLessThanOrEqual(Date.now());
    expect((await desfecho('evt_del_manual')).outcome).toMatch(/^alerta: a assinatura em vigor foi removida na Asaas com a barbearia suspended/);
  });

  it('o estorno e a contestação, e a remoção de cima, entram no "pede olho" — o Início e a Cobrança contam', async () => {
    await enviar({ id: 'evt_estorno', event: 'PAYMENT_REFUNDED', payment: { id: 'pay_est', customer: 'cus_emdia', subscription: 'sub_emdia' } });
    await enviar({ id: 'evt_contesta', event: 'PAYMENT_CHARGEBACK_REQUESTED', payment: { id: 'pay_cb', customer: 'cus_emdia', subscription: 'sub_emdia' } });
    expect((await desfecho('evt_estorno')).outcome).toBe('alerta: estorno ou contestação — tratar à mão');
    const { eventosQuePedemOlho } = await import('../src/lib/operadorBarbearias');
    const ids = (await eventosQuePedemOlho(100)).map((e) => e.idNaAsaas);
    expect(ids).toEqual(expect.arrayContaining(['evt_estorno', 'evt_contesta', 'evt_del_manual']));
    const { cobrancaNoPainel } = await import('../src/lib/operadorNumeros');
    const c = await cobrancaNoPainel({}, new Date(), {});
    expect(c.eventos.filter((e) => e.pedeOlho).map((e) => e.idNaAsaas)).toEqual(expect.arrayContaining(['evt_estorno', 'evt_contesta']));
  });
});

// ── Com banco: o Checkout e o cancelar ──────────────────────────────────────

async function pedir(rota: typeof CARTAO, sessao: { barberId: number; role: 'admin' | 'barber'; tenantId: number }) {
  const cookie = (await makeSessionCookie(sessao)).split(';')[0];
  const r = await rota({ request: new Request('https://painel.fadeline.com.br/x', { method: 'POST', headers: { cookie } }) });
  return { status: r.status, corpo: await r.json() as Record<string, unknown> };
}

describe.skipIf(!TEM_BANCO)('o Checkout', () => {
  beforeEach(async () => { await carregarTenants(true); });

  it('sem ASAAS_API_KEY: 503, dizendo que ainda não dá — e ninguém é chamado', async () => {
    const antes = process.env.ASAAS_API_KEY;
    delete process.env.ASAAS_API_KEY;
    try {
      const r = await pedir(CARTAO, { barberId: 40, role: 'admin', tenantId: 4 });
      expect(r.status).toBe(503);
      expect(String(r.corpo.error)).toMatch(/ainda não está ligada/);
    } finally {
      process.env.ASAAS_API_KEY = antes;
    }
    expect(chamadas).toHaveLength(0);
  });

  it('o barbeiro que não é o dono não cadastra cartão', async () => {
    expect((await pedir(CARTAO, { barberId: 41, role: 'barber', tenantId: 4 })).status).toBe(403);
    expect(chamadas).toHaveLength(0);
  });

  it('no teste: cartão, recorrente, mensal, R$ 100, primeira cobrança no dia seguinte ao fim do teste — e o id fica na barbearia', async () => {
    responder = () => ({ corpo: { id: 'chk_novo', link: 'https://sandbox.asaas.com/checkoutSession/show?id=chk_novo' } });
    const r = await pedir(CARTAO, { barberId: 40, role: 'admin', tenantId: 4 });
    expect(r).toEqual({ status: 200, corpo: { url: 'https://sandbox.asaas.com/checkoutSession/show?id=chk_novo' } });

    expect(chamadas).toHaveLength(1);
    const { metodo, caminho, corpo } = chamadas[0] as { metodo: string; caminho: string; corpo: Record<string, any> };
    expect([metodo, caminho]).toEqual(['POST', '/checkouts']);
    expect(corpo.billingTypes).toEqual(['CREDIT_CARD']);
    expect(corpo.chargeTypes).toEqual(['RECURRENT']);
    expect(corpo.subscription.cycle).toBe('MONTHLY');
    const [{ trial_ends_at }] = await conn`SELECT trial_ends_at FROM tenants WHERE id = 4`;
    expect(corpo.subscription.nextDueDate).toBe(diaNoFuso(trial_ends_at));
    expect(corpo.items).toHaveLength(1);
    expect(corpo.items[0]).toMatchObject({ quantity: 1, value: 100 });
    expect(corpo.items[0].name.length).toBeLessThanOrEqual(30);
    expect(corpo.items[0].imageBase64).toMatch(/^iVBOR/); // um PNG — a Asaas exige imagem
    expect(corpo.externalReference).toBe('barbearia:4');
    // A volta leva o selo da ida: só ela grava (`seloConfere`, revisão de 25/11/2026).
    expect(corpo.callback.successUrl).toMatch(/\/admin\/assinatura\?cartao=ok&volta=\d+\.[\w-]+$/);
    expect(corpo.callback.cancelUrl).toMatch(/\/admin\/assinatura\?cartao=cancelado$/);
    // Cliente novo: NADA do cliente — a página da Asaas pede tudo. No sandbox (23/11/2026), o
    // `customerData` pela metade (nome, e-mail, telefone) era recusado com 400: exige o pacote inteiro.
    expect(corpo.customerData).toBeUndefined();
    expect(corpo.customer).toBeUndefined();
    expect(JSON.stringify(corpo)).not.toMatch(/card(Number|Holder)|ccv|cvv/i);
    expect((await linha(4)).asaas_checkout_ids).toEqual(['chk_novo']);
  });

  it('cliente que já existe na Asaas vai como `customer` — nunca junto com `customerData`', async () => {
    responder = () => ({ corpo: { id: 'chk_antigo', link: 'https://x/chk_antigo' } });
    await pedir(CARTAO, { barberId: 50, role: 'admin', tenantId: 5 });
    const corpo = chamadas[0].corpo as Record<string, unknown>;
    expect(corpo.customer).toBe('cus_antigo');
    expect(corpo.customerData).toBeUndefined();
  });

  it('fora do ar, com o teste vencido: abre também — e a cobrança é hoje', async () => {
    responder = () => ({ corpo: { id: 'chk_vencido', link: 'https://x/chk_vencido' } });
    const r = await pedir(CARTAO, { barberId: 60, role: 'admin', tenantId: 6 });
    expect(r.status).toBe(200);
    expect((chamadas[0].corpo as { subscription: { nextDueDate: string } }).subscription.nextDueDate).toBe(diaNoFuso(new Date()));
  });

  it('dois Checkouts abertos, e o dono paga no PRIMEIRO: a barbearia é achada — guardado só o último, o cartão ficaria sem barbearia', async () => {
    let n = 0;
    responder = () => ({ corpo: { id: `chk_duplo_${++n}`, link: `https://x/chk_duplo_${n}` } });
    await pedir(CARTAO, { barberId: 40, role: 'admin', tenantId: 4 });
    await pedir(CARTAO, { barberId: 40, role: 'admin', tenantId: 4 });
    expect((await linha(4)).asaas_checkout_ids).toEqual(['chk_novo', 'chk_duplo_1', 'chk_duplo_2']);
    // Cliente novo na Asaas: só o Checkout diz de quem é o pagamento.
    await enviar({ id: 'evt_duplo', event: 'CHECKOUT_PAID', checkout: { id: 'chk_duplo_1', customer: 'cus_recem_criado' } });
    expect(await desfecho('evt_duplo')).toMatchObject({ tenant_id: 4, outcome: 'em dia: o cartão foi cadastrado' });
    expect((await linha(4)).status).toBe('active');
  });

  it(`guarda os últimos ${CHECKOUTS_GUARDADOS} Checkouts, não todos`, async () => {
    let n = 0;
    responder = () => ({ corpo: { id: `chk_muitos_${++n}`, link: 'https://x/chk' } });
    for (let i = 0; i < CHECKOUTS_GUARDADOS + 2; i++) await pedir(CARTAO, { barberId: 60, role: 'admin', tenantId: 6 });
    const ids = (await linha(6)).asaas_checkout_ids as string[];
    expect(ids).toHaveLength(CHECKOUTS_GUARDADOS);
    expect(ids[0]).toBe('chk_muitos_3');
    expect(ids.at(-1)).toBe(`chk_muitos_${CHECKOUTS_GUARDADOS + 2}`);
  });

  it('o site esperando a aprovação: 409, sem abrir Checkout — o teste começa na aprovação, e a cobrança depois dele', async () => {
    // Antes de 06/11/2026, o cartão cadastrado aqui punha a barbearia em dia: a aprovação não
    // estendia mais o teste, e a primeira cobrança saía no fim do teste contado do CADASTRO.
    const r = await pedir(CARTAO, { barberId: 140, role: 'admin', tenantId: 14 });
    expect(r.status).toBe(409);
    expect(String(r.corpo.error)).toMatch(/depois que o seu site abrir/);
    expect(chamadas).toHaveLength(0);
    expect((await linha(14)).asaas_checkout_ids).toEqual([]);
    // Controle: aprovado, o mesmo dono vai ao Checkout — a recusa era a espera, não outra coisa.
    await conn`UPDATE tenants SET site_aprovado_em = now() WHERE id = 14`;
    await carregarTenants(true);
    responder = () => ({ corpo: { id: 'chk_aprovado', link: 'https://x/chk_aprovado' } });
    expect((await pedir(CARTAO, { barberId: 140, role: 'admin', tenantId: 14 })).status).toBe(200);
    expect(chamadas).toHaveLength(1);
  });

  it('em dia: 409, sem abrir Checkout', async () => {
    const r = await pedir(CARTAO, { barberId: 70, role: 'admin', tenantId: 7 });
    expect(r.status).toBe(409);
    expect(chamadas).toHaveLength(0);
  });

  it('a Asaas recusou: 502 com uma frase para o dono — sem o motivo técnico e sem a chave', async () => {
    const erro = vi.spyOn(console, 'error').mockImplementation(() => {});
    responder = () => ({ status: 400, corpo: { errors: [{ code: 'invalid', description: 'O campo nextDueDate é inválido.' }] } });
    const r = await pedir(CARTAO, { barberId: 50, role: 'admin', tenantId: 5 });
    expect(r.status).toBe(502);
    expect(JSON.stringify(r.corpo)).not.toMatch(/nextDueDate|chave-de-teste/);
    // O motivo técnico vai para o log, que é onde se conserta — a chave, nem lá.
    expect(erro).toHaveBeenCalledWith(expect.any(String), expect.stringMatching(/O campo nextDueDate é inválido/));
    expect(JSON.stringify(erro.mock.calls)).not.toMatch(/chave-de-teste/);
    erro.mockRestore();
  });
});

describe.skipIf(!TEM_BANCO)('o cancelar', () => {
  beforeEach(async () => { await carregarTenants(true); });

  it('a Asaas para de cobrar, e o site fica no ar até o fim do período pago', async () => {
    const dia = diaNoFuso(new Date(Date.now() + 12 * DIA));
    // A cobrança de daqui a 12 dias já foi gerada e está pendente; o `nextDueDate` já é o
    // do mês seguinte — como a Asaas faz, gerando 40 dias antes. O fim é o da pendente.
    const mesSeguinte = diaNoFuso(new Date(Date.now() + 42 * DIA));
    responder = (c) => (c.metodo !== 'GET'
      ? { corpo: { deleted: true, id: 'sub_emdia' } }
      : c.caminho.includes('/payments')
        ? { corpo: { data: [{ id: 'pay_futuro', status: 'PENDING', dueDate: mesSeguinte }, { id: 'pay_pendente', status: 'PENDING', dueDate: dia }] } }
        : { corpo: { id: 'sub_emdia', status: 'ACTIVE', nextDueDate: mesSeguinte, deleted: false } });
    const r = await pedir(CANCELAR, { barberId: 70, role: 'admin', tenantId: 7 });
    expect(r.status).toBe(200);
    expect(chamadas.map((c) => `${c.metodo} ${c.caminho}`)).toEqual([
      'GET /subscriptions/sub_emdia', 'GET /subscriptions/sub_emdia/payments?status=OVERDUE',
      'GET /subscriptions/sub_emdia/payments?status=PENDING', 'DELETE /subscriptions/sub_emdia',
    ]);
    expect((await linha(7)).subscription_ends_at.toISOString()).toBe(meiaNoite(dia).toISOString());
    expect(r.corpo.noArAte).toBe(formatInTimeZone(new Date(meiaNoite(dia).getTime() - 1), TZ, 'dd/MM'));

    // O aviso da remoção chega depois, pelo webhook — e não mexe na data já gravada.
    const outroDia = diaNoFuso(new Date(Date.now() + 40 * DIA));
    await enviar({ id: 'evt_del_emdia', event: 'SUBSCRIPTION_DELETED', subscription: { id: 'sub_emdia', customer: 'cus_emdia', nextDueDate: outroDia } });
    expect((await desfecho('evt_del_emdia')).outcome).toMatch(/já estava marcada/);
    expect((await linha(7)).subscription_ends_at.toISOString()).toBe(meiaNoite(dia).toISOString());
  });

  it('sem cobrança pendente, o fim é o próximo vencimento da assinatura, como antes', async () => {
    await conn`INSERT INTO tenants (id, slug, business_name, status, asaas_customer_id, asaas_subscription_id) VALUES
                 (22, 'sem-pendente', 'Sem Pendente', 'active', 'cus_sp', 'sub_sp')`;
    await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone) VALUES
                 (22, 220, 'Dono SP', 'dono', 'admin', 'x', true, '84990000220')`;
    await carregarTenants(true);
    const dia = diaNoFuso(new Date(Date.now() + 9 * DIA));
    responder = (c) => (c.metodo !== 'GET' ? { corpo: { deleted: true } }
      : c.caminho.includes('/payments') ? { corpo: { data: [] } }
      : { corpo: { id: 'sub_sp', status: 'ACTIVE', nextDueDate: dia, deleted: false } });
    expect((await pedir(CANCELAR, { barberId: 220, role: 'admin', tenantId: 22 })).status).toBe(200);
    expect((await linha(22)).subscription_ends_at.toISOString()).toBe(meiaNoite(dia).toISOString());
  });

  it('cada barbearia é independente, mesmo com o mesmo dono: sem assinatura ligada, só remove a que é dela', async () => {
    // As duas do mesmo dono, com o mesmo cliente na Asaas. A 20 ficou sem a assinatura
    // ligada (o aviso ambíguo); a 21 tem a dela, que NÃO pode ir junto.
    await conn`INSERT INTO tenants (id, slug, business_name, status, asaas_customer_id, asaas_subscription_id, asaas_checkout_ids) VALUES
                 (20, 'irma-a', 'Irmã A', 'active', 'cus_irmas', NULL, '{chk_irma_a}'),
                 (21, 'irma-b', 'Irmã B', 'active', 'cus_irmas', 'sub_irma_b', '{chk_irma_b}')`;
    await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone) VALUES
                 (20, 200, 'Dono A', 'dono', 'admin', 'x', true, '84990000200'),
                 (21, 210, 'Dono B', 'dono', 'admin', 'x', true, '84990000210')`;
    await carregarTenants(true);
    const dia = diaNoFuso(new Date(Date.now() + 15 * DIA));
    const daA = { id: 'sub_irma_a', status: 'ACTIVE', nextDueDate: dia, checkoutSession: 'chk_irma_a' };
    const daB = { id: 'sub_irma_b', status: 'ACTIVE', nextDueDate: dia, externalReference: 'barbearia:21' };
    responder = (c) => (c.metodo !== 'GET' ? { corpo: { deleted: true } }
      : c.caminho.startsWith('/subscriptions?customer=') ? { corpo: { data: [daB, daA] } }
      : { corpo: { data: [] } });
    expect((await pedir(CANCELAR, { barberId: 200, role: 'admin', tenantId: 20 })).status).toBe(200);
    expect(chamadas.filter((c) => c.metodo === 'DELETE').map((c) => c.caminho)).toEqual(['/subscriptions/sub_irma_a']);
  });

  it('e se nenhuma do cliente é comprovadamente dela, não remove nada — e diz para falar com o suporte', async () => {
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    await conn`UPDATE tenants SET subscription_ends_at = NULL, asaas_checkout_ids = '{chk_outro}' WHERE id = 20`;
    await carregarTenants(true);
    const alheia = { id: 'sub_irma_b', status: 'ACTIVE', externalReference: 'barbearia:21' };
    responder = (c) => (c.metodo !== 'GET' ? { corpo: { deleted: true } } : { corpo: { data: [alheia] } });
    const r = await pedir(CANCELAR, { barberId: 200, role: 'admin', tenantId: 20 });
    expect(r.status).toBe(409);
    expect(String(r.corpo.error)).toMatch(/suporte.*nada foi cancelado/);
    expect(chamadas.filter((c) => c.metodo === 'DELETE')).toEqual([]);
    expect((await linha(20)).subscription_ends_at).toBeNull();
    aviso.mockRestore();
  });

  it('cancelar de novo não chama a Asaas outra vez', async () => {
    const r = await pedir(CANCELAR, { barberId: 70, role: 'admin', tenantId: 7 });
    expect(r.status).toBe(200);
    expect(chamadas).toHaveLength(0);
  });

  it('depois do fim do período pago, o site sai do ar como o de quem não pagou — e reativar volta', async () => {
    await conn`UPDATE tenants SET subscription_ends_at = now() - interval '1 minute' WHERE id = 7`;
    await carregarTenants(true);
    const host = 'emdia.fadeline.com.br';
    expect(tenantDoHost(new Request(`https://${host}/`, { headers: { host } }))).toBeNull();
    expect(tenantSuspensoDoHost(host)?.id).toBe(7);

    // Assinou de novo pelo Checkout: em dia, e a data de saída some.
    await conn`UPDATE tenants SET asaas_checkout_ids = asaas_checkout_ids || 'chk_volta'::text WHERE id = 7`;
    await enviar({ id: 'evt_volta', event: 'CHECKOUT_PAID', checkout: { id: 'chk_volta', customer: 'cus_emdia' } });
    expect(await linha(7)).toMatchObject({ status: 'active', subscription_ends_at: null });
  });

  it('com a cobrança atrasada, cancela também — a Asaas para de tentar o cartão, e o site fica só o que restava da carência', async () => {
    // A assinatura atrasada continua viva na Asaas, com o próximo vencimento lá na
    // frente: ele NÃO é o fim do período pago — o mês que falhou não foi pago.
    const longe = diaNoFuso(new Date(Date.now() + 25 * DIA));
    responder = (c) => (c.metodo === 'GET'
      ? { corpo: { id: 'sub_atr', status: 'ACTIVE', nextDueDate: longe, deleted: false } }
      : { corpo: { deleted: true, id: 'sub_atr' } });
    const [{ past_due_since }] = await conn`SELECT past_due_since FROM tenants WHERE id = 8`;
    const r = await pedir(CANCELAR, { barberId: 80, role: 'admin', tenantId: 8 });
    expect(r.status).toBe(200);
    // Atrasada, o fim é o da carência: a Asaas nem é perguntada pelas cobranças pendentes.
    expect(chamadas.map((c) => `${c.metodo} ${c.caminho}`)).toEqual(['GET /subscriptions/sub_atr', 'DELETE /subscriptions/sub_atr']);
    const depois = await linha(8);
    expect(depois).toMatchObject({ status: 'active', past_due_since: null });
    expect(depois.subscription_ends_at.toISOString()).toBe(fimDaCarencia(past_due_since, TZ).toISOString());
    // E a tela diz que foi cancelada, com o site no ar até o fim da carência.
    expect(situacaoDe({ status: 'active', encerraEm: depois.subscription_ends_at, fuso: TZ })).toEqual({ fase: 'ativa', encerraEm: depois.subscription_ends_at });
  });

  it('com a carência ESTENDIDA pelo operador: o site fica até o fim dela — o que restava é o prazo que ele deu', async () => {
    responder = (c) => (c.metodo === 'GET'
      ? { corpo: { id: 'sub_pc', status: 'ACTIVE', nextDueDate: diaNoFuso(new Date(Date.now() + 25 * DIA)), deleted: false } }
      : { corpo: { deleted: true, id: 'sub_pc' } });
    const [{ carencia_ate }] = await conn`SELECT carencia_ate FROM tenants WHERE id = 13`;
    const r = await pedir(CANCELAR, { barberId: 130, role: 'admin', tenantId: 13 });
    expect(r.status).toBe(200);
    const depois = await linha(13);
    expect(depois).toMatchObject({ status: 'active', past_due_since: null });
    expect(depois.subscription_ends_at.toISOString()).toBe(carencia_ate.toISOString());
    expect(situacaoDe({ status: 'active', encerraEm: depois.subscription_ends_at, fuso: TZ })).toMatchObject({ fase: 'ativa' });
  });

  it('cancelou DEVENDO e assina de novo: a primeira cobrança é hoje, não no fim da carência — senão o ciclo se repetia sem nunca pagar (19/11/2026)', async () => {
    await conn`INSERT INTO tenants (id, slug, business_name, status, asaas_customer_id, asaas_subscription_id) VALUES
                 (31, 'devendo', 'Devendo', 'active', 'cus_dev', 'sub_dev')`;
    await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone) VALUES
                 (31, 310, 'Dono Devendo', 'dono', 'admin', 'x', true, '84990000310')`;
    await carregarTenants(true);
    // A cobrança falha: atrasada, pelo webhook.
    await enviar({ id: 'evt_dev_1', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_dev', customer: 'cus_dev', subscription: 'sub_dev' } });
    expect((await linha(31)).status).toBe('past_due');
    // Cancela: fica no ar até o fim da carência, como antes.
    responder = (c) => (c.metodo === 'GET'
      ? { corpo: { id: 'sub_dev', status: 'ACTIVE', nextDueDate: diaNoFuso(new Date(Date.now() + 25 * DIA)), deleted: false } }
      : { corpo: { deleted: true, id: 'sub_dev' } });
    expect((await pedir(CANCELAR, { barberId: 310, role: 'admin', tenantId: 31 })).status).toBe(200);
    const cancelada = await linha(31);
    expect(cancelada.subscription_ends_at.getTime()).toBeGreaterThan(Date.now());
    await carregarTenants(true);

    // O que a tela de assinatura promete antes do botão: hoje, como o Checkout. A conta sem a
    // dívida — a que a tela fazia até 23/11/2026 — dava o fim da carência, com "até lá, nada é cobrado".
    const naTela = situacaoDe({ status: 'active', encerraEm: cancelada.subscription_ends_at, fuso: TZ });
    const fimDaCarenciaDela = formatInTimeZone(cancelada.subscription_ends_at, TZ, 'yyyy-MM-dd');
    expect(dataDaPrimeiraCobranca(naTela, TZ)).toBe(fimDaCarenciaDela);
    expect(await primeiraCobrancaDaBarbearia(31, naTela, TZ)).toBe(diaNoFuso(new Date()));

    // Assina de novo na hora: a primeira cobrança é HOJE.
    chamadas.length = 0;
    responder = () => ({ corpo: { id: 'chk_dev', link: 'https://x/chk_dev' } });
    expect((await pedir(CARTAO, { barberId: 310, role: 'admin', tenantId: 31 })).status).toBe(200);
    expect((chamadas[0].corpo as { subscription: { nextDueDate: string } }).subscription.nextDueDate).toBe(diaNoFuso(new Date()));

    // Controle: a que cancelou EM DIA continua do fim do período pago — a 22, do caso de cima.
    chamadas.length = 0;
    responder = () => ({ corpo: { id: 'chk_sp', link: 'https://x/chk_sp' } });
    expect((await pedir(CARTAO, { barberId: 220, role: 'admin', tenantId: 22 })).status).toBe(200);
    expect((chamadas[0].corpo as { subscription: { nextDueDate: string } }).subscription.nextDueDate)
      .toBe(diaNoFuso(new Date(Date.now() + 9 * DIA)));

    // E a cobrança que falhou, paga depois, tira a dívida: volta a valer o fim do período.
    await enviar({ id: 'evt_dev_2', event: 'PAYMENT_RECEIVED', payment: { id: 'pay_dev', customer: 'cus_dev', subscription: 'sub_dev' } });
    chamadas.length = 0;
    responder = () => ({ corpo: { id: 'chk_dev2', link: 'https://x/chk_dev2' } });
    expect((await pedir(CARTAO, { barberId: 310, role: 'admin', tenantId: 31 })).status).toBe(200);
    expect((chamadas[0].corpo as { subscription: { nextDueDate: string } }).subscription.nextDueDate)
      .toBe(formatInTimeZone(cancelada.subscription_ends_at, TZ, 'yyyy-MM-dd'));
    // E a tela volta a prometer o fim do período, junto.
    expect(await primeiraCobrancaDaBarbearia(31, naTela, TZ)).toBe(fimDaCarenciaDela);
  });

  it('em dia pelo app, com uma cobrança VENCIDA que o webhook não trouxe (a fila parada): é cancelar devendo — fica só a carência, e o aviso que chega depois cobra no dia quem voltar (23/11/2026)', async () => {
    // Até 23/11/2026 o cancelar perguntava à Asaas só pelas PENDENTES: o fim era a do mês seguinte,
    // um mês no ar sem pagar o que falhou; e o aviso atrasado da falha virava "nada muda".
    await conn`INSERT INTO tenants (id, slug, business_name, status, asaas_customer_id, asaas_subscription_id) VALUES
                 (23, 'venceu-calada', 'Venceu Calada', 'active', 'cus_vc', 'sub_vc')`;
    await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone) VALUES
                 (23, 230, 'Dono VC', 'dono', 'admin', 'x', true, '84990000230')`;
    await carregarTenants(true);
    const ontem = diaNoFuso(new Date(Date.now() - DIA));
    const mesQueVem = diaNoFuso(new Date(Date.now() + 30 * DIA));
    responder = (c) => (c.metodo !== 'GET' ? { corpo: { deleted: true, id: 'sub_vc' } }
      : c.caminho.endsWith('status=OVERDUE') ? { corpo: { data: [{ id: 'pay_vc', status: 'OVERDUE', dueDate: ontem }] } }
      : c.caminho.includes('/payments') ? { corpo: { data: [{ id: 'pay_vc_2', status: 'PENDING', dueDate: mesQueVem }] } }
      : { corpo: { id: 'sub_vc', status: 'ACTIVE', nextDueDate: mesQueVem, deleted: false } });
    expect((await pedir(CANCELAR, { barberId: 230, role: 'admin', tenantId: 23 })).status).toBe(200);
    expect(chamadas.map((c) => `${c.metodo} ${c.caminho}`)).toEqual([
      'GET /subscriptions/sub_vc', 'GET /subscriptions/sub_vc/payments?status=OVERDUE', 'DELETE /subscriptions/sub_vc',
    ]);
    // A carência conta do dia em que a cobrança virou vencida — hoje —, como se o aviso tivesse chegado.
    const fimDaCarenciaDela = fimDaCarencia(meiaNoite(diaNoFuso(new Date())), TZ);
    const cancelada = await linha(23);
    expect(cancelada.subscription_ends_at.toISOString()).toBe(fimDaCarenciaDela.toISOString());

    // O aviso da falha chega quando a fila volta: é dívida — quem assinar de novo paga no dia.
    const naTela = situacaoDe({ status: 'active', encerraEm: cancelada.subscription_ends_at, fuso: TZ });
    expect(await primeiraCobrancaDaBarbearia(23, naTela, TZ)).toBe(diaNoFuso(fimDaCarenciaDela)); // antes do aviso
    await enviar({ id: 'evt_vc_1', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_vc', customer: 'cus_vc', subscription: 'sub_vc', dueDate: ontem } });
    expect((await desfecho('evt_vc_1')).outcome).toMatch(/^atrasada, já cancelada: /);
    expect((await linha(23)).subscription_ends_at.toISOString()).toBe(fimDaCarenciaDela.toISOString());
    expect(await primeiraCobrancaDaBarbearia(23, naTela, TZ)).toBe(diaNoFuso(new Date()));
  });

  it('o aviso atrasado da falha, depois de um cancelar que não a viu: encurta a saída até a carência — nunca alonga — e o repetido não conta duas vezes', async () => {
    // A 24 cancelou EM DIA, com a saída daqui a 25 dias; a cobrança de hoje falhou, e o aviso só
    // chegou depois do cancelar. A 25 cancelou com a saída daqui a uma hora: a carência não a alonga.
    const longe = new Date(Date.now() + 25 * DIA);
    const logo = new Date(Date.now() + 60 * 60 * 1000);
    await conn`INSERT INTO tenants (id, slug, business_name, status, asaas_customer_id, asaas_subscription_id, subscription_ends_at) VALUES
                 (24, 'falhou-depois', 'Falhou Depois', 'active', 'cus_fd', 'sub_fd', ${longe}),
                 (25, 'sai-logo', 'Sai Logo', 'active', 'cus_sl', 'sub_sl', ${logo})`;
    const hoje = diaNoFuso(new Date());
    await enviar({ id: 'evt_fd_1', event: 'PAYMENT_CREDIT_CARD_CAPTURE_REFUSED', payment: { id: 'pay_fd', customer: 'cus_fd', subscription: 'sub_fd', dueDate: hoje } });
    expect((await desfecho('evt_fd_1')).outcome).toMatch(/^atrasada, já cancelada: /);
    const amanha = diaNoFuso(new Date(Date.now() + DIA));
    const encurtada = (await linha(24)).subscription_ends_at;
    expect(encurtada.toISOString()).toBe(fimDaCarencia(meiaNoite(amanha), TZ).toISOString());
    // O PAYMENT_OVERDUE da MESMA cobrança, depois: já sabida — nada muda.
    await enviar({ id: 'evt_fd_2', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_fd', customer: 'cus_fd', subscription: 'sub_fd', dueDate: hoje } });
    expect((await desfecho('evt_fd_2')).outcome).toBe('nada muda: a barbearia está active');
    expect((await linha(24)).subscription_ends_at.toISOString()).toBe(encurtada.toISOString());

    await enviar({ id: 'evt_sl_1', event: 'PAYMENT_CREDIT_CARD_CAPTURE_REFUSED', payment: { id: 'pay_sl', customer: 'cus_sl', subscription: 'sub_sl', dueDate: hoje } });
    expect((await desfecho('evt_sl_1')).outcome).toMatch(/^atrasada, já cancelada: /);
    expect((await linha(25)).subscription_ends_at.toISOString()).toBe(logo.toISOString());
  });

  it('fora do ar pela cobrança: cancela pela sessão de fora do ar — e o site continua fora, agora como cancelado', async () => {
    responder = (c) => (c.metodo === 'GET'
      ? { corpo: { id: 'sub_fora', status: 'ACTIVE', nextDueDate: diaNoFuso(new Date(Date.now() + 20 * DIA)), deleted: false } }
      : { corpo: { deleted: true, id: 'sub_fora' } });
    expect(tenantSuspensoDoHost('fora.fadeline.com.br')?.id).toBe(11);
    const antes = Date.now();
    const r = await pedir(CANCELAR, { barberId: 110, role: 'admin', tenantId: 11 });
    expect(r.status).toBe(200);
    expect(chamadas.map((c) => `${c.metodo} ${c.caminho}`)).toEqual(['GET /subscriptions/sub_fora', 'DELETE /subscriptions/sub_fora']);
    const depois = await linha(11);
    expect(depois).toMatchObject({ status: 'active', past_due_since: null });
    expect(depois.subscription_ends_at.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(depois.subscription_ends_at.getTime()).toBeLessThanOrEqual(Date.now());
    await carregarTenants(true);
    expect(tenantSuspensoDoHost('fora.fadeline.com.br')?.id).toBe(11);
    expect(situacaoDe({ status: 'active', encerraEm: depois.subscription_ends_at, fuso: TZ })).toMatchObject({ fase: 'suspensa', motivo: 'cancelada' });
  });

  it('no teste, e tirada do ar à mão: não cancela por aqui — 409, e a Asaas não é chamada', async () => {
    const noTeste = await pedir(CANCELAR, { barberId: 60, role: 'admin', tenantId: 6 });
    expect(noTeste.status).toBe(409);
    expect(String(noTeste.corpo.error)).toMatch(/teste grátis/);
    const aMao = await pedir(CANCELAR, { barberId: 30, role: 'admin', tenantId: 3 });
    expect(aMao.status).toBe(409);
    expect(String(aMao.corpo.error)).toMatch(/suporte/);
    expect(chamadas).toHaveLength(0);
  });

  it('o barbeiro que não é o dono não cancela', async () => {
    expect((await pedir(CANCELAR, { barberId: 41, role: 'barber', tenantId: 4 })).status).toBe(403);
  });
});

// ── A volta do Checkout que o webhook não confirmou (migration 0023, 25/11/2026) ──
//
// No sandbox, em 23/11/2026, a fila do webhook parou com 2 falhas, e a confirmação do cartão atrasou
// horas. Só a URL da volta (`?cartao=ok`) sabia que o dono tinha cadastrado: saindo da tela, o painel
// pedia o cartão de novo — e o segundo Checkout criava uma SEGUNDA assinatura, que também cobraria.

describe.skipIf(!TEM_BANCO)('a volta do Checkout que o webhook não confirmou', () => {
  let registrarVoltaDoCartao: typeof import('../src/lib/cobranca').registrarVoltaDoCartao;
  let seloDaVolta: typeof import('../src/lib/cobranca').seloDaVolta;
  let seloConfere: typeof import('../src/lib/cobranca').seloConfere;
  let tenantPorIdMesmoForaDoAr: typeof import('../src/lib/tenant').tenantPorIdMesmoForaDoAr;
  const HORA = 60 * 60 * 1000;
  const voltou = async (id: number) =>
    ((await conn`SELECT cartao_voltou_em FROM tenants WHERE id = ${id}`)[0].cartao_voltou_em as Date | null);
  /** O selo que a ida desta barbearia mandaria à Asaas, emitido em `quando`. */
  const selo = (id: number, quando: Date = new Date()) => seloDaVolta(id, quando.getTime());

  beforeAll(async () => {
    ({ registrarVoltaDoCartao, seloDaVolta, seloConfere } = await import('../src/lib/cobranca'));
    ({ tenantPorIdMesmoForaDoAr } = await import('../src/lib/tenant'));
    const daqui7 = new Date(Date.now() + 7 * DIA);
    const daqui10 = new Date(Date.now() + 10 * DIA);
    await conn`INSERT INTO tenants (id, slug, business_name, status, trial_ends_at, past_due_since, subscription_ends_at, asaas_customer_id, asaas_subscription_id, asaas_checkout_ids) VALUES
      (40, 'volta',       'Voltou do Checkout', 'trial',     ${daqui7}, NULL,          NULL,      NULL,      NULL,      '{chk_v40}'),
      (41, 'sem-ida',     'Nunca Abriu',        'trial',     ${daqui7}, NULL,          NULL,      NULL,      NULL,      '{}'),
      (42, 'volta-emdia', 'Já Em Dia',          'active',    NULL,      NULL,          NULL,      'cus_v42', 'sub_v42', '{chk_v42}'),
      (43, 'volta-mao',   'Tirada à Mão',       'suspended', NULL,      NULL,          NULL,      'cus_v43', 'sub_v43', '{chk_v43}'),
      (44, 'volta-prep',  'Em Preparação',      'trial',     ${daqui7}, NULL,          NULL,      NULL,      NULL,      '{chk_v44}'),
      (45, 'volta-corre', 'Corrida',            'trial',     ${daqui7}, NULL,          NULL,      NULL,      NULL,      '{chk_v45}'),
      (46, 'volta-atr',   'Atrasada Volta',     'past_due',  NULL,      ${new Date()}, NULL,      'cus_v46', 'sub_v46', '{chk_v46}'),
      (47, 'volta-reat',  'Reativando',         'active',    NULL,      NULL,          ${daqui10}, 'cus_v47', 'sub_v47', '{chk_v47}'),
      (48, 'volta-selo',  'Selo Conferido',     'trial',     ${daqui7}, NULL,          NULL,      NULL,      NULL,      '{chk_v48}')`;
    await conn`UPDATE tenants SET site_aprovado_em = NULL WHERE id = 44`;
    await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone, email) VALUES
      (40, 400, 'Dono Volta', 'dono', 'admin', 'x', true, '84990000400', NULL),
      (46, 460, 'Dono Atr',   'dono', 'admin', 'x', true, '84990000460', NULL)`;
    await carregarTenants(true);
  });

  it('a volta fica gravada — e recarregar a tela não empurra a espera', async () => {
    const agora = new Date();
    expect(await registrarVoltaDoCartao(40, selo(40, agora), agora)).toEqual(agora);
    expect(await voltou(40)).toEqual(agora);
    // A tela confere de novo sozinha a cada 4 s, e o dono pode recarregar: a espera conta da PRIMEIRA volta.
    expect(await registrarVoltaDoCartao(40, selo(40, agora), new Date(agora.getTime() + HORA))).toEqual(agora);
    expect(await voltou(40)).toEqual(agora);
    // O painel lê do cache: gravar a volta o descarta, e a faixa da tela seguinte já sabe.
    await carregarTenants();
    expect(tenantPorIdMesmoForaDoAr(40)?.cartaoVoltouEm).toEqual(agora);
  });

  it('sem o selo desta ida, nada é gravado: o link mandado por alguém, o do histórico, o de outra barbearia', async () => {
    // Um GET grava a volta, e o cookie da sessão vai em todo link aberto de fora (SameSite=Lax): sem o
    // selo, qualquer `?cartao=ok` trancava o cartão do dono por 48 horas (revisão de 25/11/2026).
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const agora = new Date();
    expect(await registrarVoltaDoCartao(48, null, agora)).toBeNull();
    expect(await registrarVoltaDoCartao(48, selo(40, agora), agora)).toBeNull();                 // de outra barbearia
    expect(await registrarVoltaDoCartao(48, selo(48, new Date(agora.getTime() - 3 * HORA)), agora)).toBeNull(); // velho
    const [quando, assinatura] = selo(48, agora).split('.');
    expect(await registrarVoltaDoCartao(48, `${quando}.${assinatura.slice(0, -2)}xx`, agora)).toBeNull(); // adulterado
    expect(await registrarVoltaDoCartao(48, `${Number(quando) + 1}.${assinatura}`, agora)).toBeNull();     // hora trocada
    expect(await voltou(48)).toBeNull();
    expect(aviso).toHaveBeenCalledTimes(5);
    aviso.mockRestore();
    // Controle: o selo desta ida, de 1h50 atrás — o Checkout vale 60 minutos —, grava.
    expect(seloConfere(48, selo(48, new Date(agora.getTime() - 110 * 60 * 1000)), agora)).toBe(true);
    expect(await registrarVoltaDoCartao(48, selo(48, agora), agora)).toEqual(agora);
  });

  it('sem Checkout aberto, já em dia, tirada do ar à mão ou esperando a aprovação: nada é gravado', async () => {
    const agora = new Date();
    for (const id of [41, 42, 43, 44]) {
      expect(await registrarVoltaDoCartao(id, selo(id, agora), agora), String(id)).toBeNull();
      expect(await voltou(id), String(id)).toBeNull();
    }
  });

  it('atrasada e reativando também esperam — e o Checkout da atrasada recusa', async () => {
    const agora = new Date();
    expect(await registrarVoltaDoCartao(46, selo(46, agora), agora)).toEqual(agora);
    expect(await registrarVoltaDoCartao(47, selo(47, agora), agora)).toEqual(agora);
    await carregarTenants(true);
    const r = await pedir(CARTAO, { barberId: 460, role: 'admin', tenantId: 46 });
    expect(r.status).toBe(409);
    expect(String(r.corpo.error)).toMatch(/não precisa cadastrar de novo/);
    expect(chamadas).toHaveLength(0);
  });

  it('o CHECKOUT_PAID que chega no meio vence: a condição está no próprio UPDATE', async () => {
    // A tela leu a barbearia ainda no teste; antes do UPDATE dela, o webhook a pôs em dia. Sem a
    // condição no UPDATE, a volta ficava gravada numa barbearia em dia — e voltava a trancar o cartão
    // no dia em que ela atrasasse.
    const outra = postgres(process.env.DATABASE_URL!, { max: 1, onnotice: () => {} });
    let soltar!: () => void;
    const segurando = new Promise<void>((r) => { soltar = r; });
    let travou!: () => void;
    const travada = new Promise<void>((r) => { travou = r; });
    const webhook = outra.begin(async (tx) => {
      await tx`UPDATE tenants SET status = 'active', subscription_ends_at = NULL WHERE id = 45`;
      travou();
      await segurando;
    });
    try {
      await travada;
      const registro = registrarVoltaDoCartao(45, selo(45), new Date());
      // Espera o UPDATE da volta ficar preso na trava da linha, NESTE banco — só então o webhook termina.
      let preso = false;
      for (let i = 0; i < 200 && !preso; i++) {
        const [{ n }] = await conn`SELECT count(*)::int AS n FROM pg_stat_activity
          WHERE datname = current_database() AND wait_event_type = 'Lock' AND query LIKE '%cartao_voltou_em = %'`;
        preso = n > 0;
        if (!preso) await new Promise((r) => setTimeout(r, 20));
      }
      expect(preso).toBe(true);
      soltar();
      await webhook;
      expect(await registro).toBeNull();
      expect(await voltou(45)).toBeNull();
    } finally {
      soltar();
      await webhook.catch(() => {});
      await outra.end({ timeout: 5 });
    }
  });

  it('esperando, o Checkout não abre — a Asaas nem é chamada', async () => {
    await conn`UPDATE tenants SET cartao_voltou_em = ${new Date(Date.now() - 47 * HORA)} WHERE id = 40`;
    await carregarTenants(true);
    const r = await pedir(CARTAO, { barberId: 400, role: 'admin', tenantId: 40 });
    expect(r.status).toBe(409);
    expect(String(r.corpo.error)).toMatch(/não precisa cadastrar de novo/);
    expect(String(r.corpo.error)).toMatch(/fale com o suporte/);
    expect(chamadas).toHaveLength(0);
    expect((await linha(40)).asaas_checkout_ids).toEqual(['chk_v40']);
  });

  it('passadas as 48 horas, o Checkout abre com o selo da ida — e a volta antiga sai, para a deste ser gravada', async () => {
    await conn`UPDATE tenants SET cartao_voltou_em = ${new Date(Date.now() - 49 * HORA)} WHERE id = 40`;
    await carregarTenants(true);
    responder = () => ({ corpo: { id: 'chk_v40b', link: 'https://x/chk_v40b' } });
    const r = await pedir(CARTAO, { barberId: 400, role: 'admin', tenantId: 40 });
    expect(r.status).toBe(200);
    expect(await voltou(40)).toBeNull();
    const volta = new URL((chamadas[0].corpo as { callback: { successUrl: string } }).callback.successUrl);
    expect(volta.searchParams.get('cartao')).toBe('ok');
    expect(seloConfere(40, volta.searchParams.get('volta'))).toBe(true);
    // Sem apagar a antiga, a volta deste Checkout não se gravaria (só grava sobre nulo), e a tela
    // diria "a confirmação não chegou" a quem acabou de cadastrar.
    const agora = new Date();
    expect(await registrarVoltaDoCartao(40, volta.searchParams.get('volta'), agora)).toEqual(agora);
  });

  it('o Checkout novo apaga só a volta que leu: a gravada por outra aba enquanto a Asaas respondia fica', async () => {
    await conn`UPDATE tenants SET cartao_voltou_em = ${new Date(Date.now() - 49 * HORA)} WHERE id = 48`;
    await carregarTenants(true);
    const outraAba = new Date();
    vi.stubGlobal('fetch', vi.fn(async () => {
      // A outra aba voltou do Checkout anterior e gravou — entre a leitura e o UPDATE deste.
      await conn`UPDATE tenants SET cartao_voltou_em = ${outraAba} WHERE id = 48`;
      return new Response(JSON.stringify({ id: 'chk_v48b', link: 'https://x/chk_v48b' }), { status: 200, headers: { 'content-type': 'application/json' } });
    }));
    await conn`INSERT INTO barbers (tenant_id, id, name, slug, role, password_hash, active, phone, email)
               VALUES (48, 480, 'Dono Selo', 'dono', 'admin', 'x', true, '84990000480', NULL)`;
    expect((await pedir(CARTAO, { barberId: 480, role: 'admin', tenantId: 48 })).status).toBe(200);
    expect(await voltou(48)).toEqual(outraAba);
  });

  it('a confirmação apaga a volta: o CHECKOUT_PAID, e o pagamento que tira do atraso', async () => {
    await conn`UPDATE tenants SET cartao_voltou_em = now(), asaas_checkout_ids = '{chk_v40b}' WHERE id = 40`;
    await enviar({ id: 'evt_v40_pago', event: 'CHECKOUT_PAID', checkout: { id: 'chk_v40b', customer: null, externalReference: 'barbearia:40' } });
    expect(await desfecho('evt_v40_pago')).toMatchObject({ tenant_id: 40, outcome: 'em dia: o cartão foi cadastrado' });
    expect(await voltou(40)).toBeNull();

    // Atrasada, o dono trocou o cartão; antes de o CHECKOUT_PAID chegar, a Asaas cobrou de novo o
    // cartão antigo, e passou: em dia por outro caminho. A volta não pode sobrar para trancar o
    // cartão — nem dizer "a confirmação não chegou" — no próximo atraso.
    await conn`UPDATE tenants SET cartao_voltou_em = now() WHERE id = 46`;
    await enviar({ id: 'evt_v46_falhou', event: 'PAYMENT_OVERDUE', payment: { id: 'pay_v46', customer: 'cus_v46', subscription: 'sub_v46' } });
    await enviar({ id: 'evt_v46_pago', event: 'PAYMENT_CONFIRMED', payment: { id: 'pay_v46', customer: 'cus_v46', subscription: 'sub_v46' } });
    expect(await desfecho('evt_v46_pago')).toMatchObject({ tenant_id: 46, outcome: 'em dia: a cobrança foi paga' });
    expect(await voltou(46)).toBeNull();
  });

  it('o pagamento que NÃO põe em dia não apaga a volta: quem cancelou e reativa continua esperando', async () => {
    // Um pagamento antigo da assinatura cancelada — o PAYMENT_RECEIVED chega ~32 dias depois do
    // CONFIRMED — não reativa ninguém: a saída continua marcada, e a volta tem de continuar.
    await conn`UPDATE tenants SET cartao_voltou_em = now() WHERE id = 47`;
    await enviar({ id: 'evt_v47_recebido', event: 'PAYMENT_RECEIVED', payment: { id: 'pay_v47', customer: 'cus_v47', subscription: 'sub_v47' } });
    const [t] = await conn`SELECT subscription_ends_at, cartao_voltou_em FROM tenants WHERE id = 47`;
    expect(t.subscription_ends_at).not.toBeNull();
    expect(t.cartao_voltou_em).not.toBeNull();
  });
});

// ── O pagamento que chega antes da assinatura (prova em produção, 07/12/2026) ──
//
// Com a fila do webhook religada, o PAYMENT_CONFIRMED da primeira mensalidade (cobrada no dia, na
// carência) chegou ANTES do SUBSCRIPTION_CREATED e do CHECKOUT_PAID. A barbearia ainda não conhecia a
// assinatura nem o cliente, e a referência vem nula: só o `checkoutSession` do pagamento diz de quem é.

describe.skipIf(!TEM_BANCO)('o pagamento que chega antes da assinatura', () => {
  beforeAll(async () => {
    await conn`INSERT INTO tenants (id, slug, business_name, status, trial_ends_at, asaas_checkout_ids)
               VALUES (50, 'pago-antes', 'Pago Antes', 'trial', ${new Date(Date.now() - 60 * 60 * 1000)}, '{chk_pago_antes}')`;
  });

  it('é achado pelo Checkout do pagamento — e põe em dia', async () => {
    const r = await enviar({
      id: 'evt_pago_antes', event: 'PAYMENT_CONFIRMED',
      payment: {
        object: 'payment', id: 'pay_pago_antes', customer: 'cus_pago_antes', subscription: 'sub_pago_antes',
        checkoutSession: 'chk_pago_antes', externalReference: null, value: 100, billingType: 'CREDIT_CARD',
        status: 'CONFIRMED', dueDate: diaNoFuso(new Date()),
      },
    });
    expect(r).toEqual({ status: 200, corpo: { ok: true } });
    expect(await desfecho('evt_pago_antes')).toMatchObject({ tenant_id: 50, outcome: 'em dia: a cobrança foi paga' });
    expect(await linha(50)).toMatchObject({ status: 'active', asaas_subscription_id: 'sub_pago_antes' });
  });
});
