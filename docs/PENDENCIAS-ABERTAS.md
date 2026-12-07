# Pendências em aberto

> Registro vivo do que ainda **não** está definido. Atualizado: 2026-11-17.
> Companheiro de `PLANO-PRODUTIZACAO.md` (o que foi decidido no negócio) e
> `ARQUITETURA-PRODUTO-V1.md` (o que foi decidido na engenharia).
>
> Este documento existe porque aqueles dois registram **decisões tomadas**. Este
> registra **decisões que faltam**. Item resolvido sai daqui e vira parágrafo lá.

**Prioridade:** 🔴 trava a primeira venda · 🟠 trava operar com vários clientes · 🟡 pode esperar

**Natureza:** `[DECISÃO]` só você decide · `[TÉCNICO]` é trabalho · `[EXTERNO]` precisa de terceiro

---

## 0. Resolvido desde a primeira versão

| Quando | Decisão | Onde mora |
|---|---|---|
| 30/08 | Nome do produto: **Barbearia no Ar** | `src/config.ts` do site do produto |
| 30/08 | Gateway: **Asaas** — Pix a R$ 1,99 fixo bate a Stripe nesse ticket, e o Pix da Stripe é só por convite | `ARQUITETURA-COBRANCA-V1.md` |
| **01/09** | Preço: **R$ 100/mês**, anual R$ 1.000 à vista. **Meta: 10 clientes.** Substitui os R$ 180 decididos em 30/08 | `PRECIFICACAO.md` §2 |
| **01/09** | Domínio: **subdomínio nosso incluso, domínio próprio como opção paga pelo cliente** | `PRECIFICACAO.md` §6 |
| **01/09** | Concorrentes **só oferecem subdomínio deles** — o diferencial está confirmado | `PRECIFICACAO.md` §3 |
| **01/09** | VPS **já comprada**; premissa de que as 10 instâncias cabem, ainda não medida | `ARQUITETURA-PRODUCAO.md` §7 |
| **11/09** | **Construir primeiro.** Domínio (§0 abaixo), contrato (§1.2) e política de suporte (§1.4) ficam para depois de o produto estar usável. Não deixaram de travar a primeira venda — mudou a ordem do trabalho, não o prazo | `PLANO-PRODUTIZACAO.md` §12 |
| **17/11** | **Promoções em horários vazios**, pedido por você: o painel mostra os horários ociosos de cada combo com o desconto máximo que mantém o lucro, e você ativa — nada sozinho. Na branch `promocoes-horarios-ociosos`, sem push. ⚠️ Cinco escolhas da implementação esperam a sua confirmação, a começar por P ser o preço cheio | `PENDENCIAS-ABERTAS.md` §2.72 |
| **12/11** | **O CEP preenche o endereço**, pedido por você: no cadastro e em Configurações, a rua, a cidade e o estado vêm do CEP, e o CEP não fica guardado. A busca é do navegador, no ViaCEP e na BrasilAPI — ⚠️ falta conferir contra os serviços de verdade, no primeiro CEP digitado. **E o que o cadastro grava passou a caber em Configurações:** em seis campos ele aceitava mais, e quem passasse não salvava nada lá, com o aviso em inglês — o nome curto, o mais provável | `PENDENCIAS-ABERTAS.md` §2.71 |
| **11/11** | **O backup que não sobe para fora vira e-mail a você, um por dia, enquanto durar** — achado no deploy de 11/11: o envio era recusado desde a tarde de 10/11, e só o log sabia. E o diagnóstico da recusa, num comando só, para o Console do servidor, com a saída do IPv6 pronta (`S3_SO_IPV4`) | `PENDENCIAS-ABERTAS.md` §3.3 |
| **10/11, 23h** | **O botão da landing leva ao cadastro**, decidido por você: o cadastro abre ao público, com cada site esperando a sua aprovação — e sem a cobrança e sem o termo, aceitos como risco. ⚠️ **Falta aplicar:** conferido de fora às 23h, a landing no ar ainda leva ao WhatsApp, e o passo 4 ainda diz "No ar, agendando" — o site de vendas não recebeu o Implantar de 10/11 | `PENDENCIAS-ABERTAS.md` §2.31 e `JORNADA-DO-BARBEIRO.md` §2.1 |
| **10/11, noite** | **O que dava para adiantar enquanto você testava em produção**, pedido por você: o lembrete a você do site que espera há mais de 20 horas; o boot avisando do cadastro aberto sem `OPERADOR_EMAIL` e do painel do operador só com a senha; a tela de assinatura sem prometer aviso a e-mail não confirmado; o topo do cadastro e a página "em preparação" sem pressa; o agendamento manual já com o barbeiro; o envio do backup com o motivo inteiro no log e uma segunda tentativa; e **o aceite do termo de uso no cadastro, pronto e desligado** até o texto do advogado (migration 0021) | `PENDENCIAS-ABERTAS.md` §2.70, `PENDENCIAS-ABERTAS.md` §1.2 e `PENDENCIAS-ABERTAS.md` §3.3 |
| **10/11** | **A aprovação do site continua, com prazo e com aviso a você** — decidido por você, depois da explicação do porquê: o site novo abre **em até 1 dia útil** do cadastro, prometido nas cinco telas e e-mails que o dono vê e na landing; e cada cadastro novo manda um e-mail a você (`OPERADOR_EMAIL`), só com o endereço escolhido e o link da ficha. **E confirmadas as duas decisões da implementação de 05/11:** o teste conta da aprovação, e quem espera não recebe os avisos do teste. O passo 4 da landing deixou de dizer que o site vai ao ar na hora | `PENDENCIAS-ABERTAS.md` §2.70 |
| **06/11** | **O cartão também espera a aprovação** — achado ao escrever o rascunho do termo de uso: com o site esperando, o dono podia cadastrar o cartão, e a primeira cobrança seguia o teste contado do cadastro, não o da aprovação, às vezes com o site ainda em preparação. Agora a rota recusa e a tela diz quando o teste começa. E o rascunho do termo e dos dois avisos de privacidade existe, com 16 perguntas para o advogado | `PENDENCIAS-ABERTAS.md` §2.70 e `PENDENCIAS-ABERTAS.md` §1.2 |
| **05/11** | **O site novo espera a sua aprovação**, decidido por você para os primeiros meses: do cadastro pela web até você aprovar na ficha, o endereço diz "em preparação", sem nada que a pessoa escreveu, e o painel funciona inteiro — com uma prévia que só abre por um link do painel. **E o operador troca o e-mail do dono**, depois de conferir pelo WhatsApp do login: a saída de quem esqueceu a senha com o e-mail errado ou sem confirmar. ⚠️ Decidido na implementação — falta você confirmar: o teste de 7 dias conta da aprovação (✏️ *confirmado em 10/11*). Migration 0020 | `PENDENCIAS-ABERTAS.md` §2.70 |
| **05/11** | **O que a revisão de 05/11 deixou e não pedia mais decisão:** o `www` indo para a raiz, os tetos de cada barbearia (15 na equipe, 100 serviços, 200 produtos, 50 combos — os números seus), só 7 cópias das fotos no disco, e, com a cobrança desligada, o painel e os e-mails mandando ao WhatsApp do suporte em vez de cadastrar o cartão. E o ensaio de restauração em script | `PENDENCIAS-ABERTAS.md` §2.69 e `PENDENCIAS-ABERTAS.md` §3.3 |
| **05/11** | **A tela de Sistema diz se o backup saiu do servidor, e quanto do disco está ocupado** — antes dizia só se as variáveis existiam, e o disco não aparecia em tela nenhuma | `PENDENCIAS-ABERTAS.md` §2.68 |
| **05/11** | **O e-mail de boas-vindas sem o endereço do site, e o "esqueci" dizendo que o e-mail tem de estar confirmado** — os dois que a revisão geral achou e não pediam decisão | `PENDENCIAS-ABERTAS.md` §2.67 |
| **05/11** | **O dia de e-mail de todas as barbearias, gasto por qualquer um — consertado:** remarcar pelo link do cliente não tinha limite, e cada remarcação mandava dois e-mails; criar barbeiro mandava uma confirmação por barbeiro, sem limite. Agora o link remarca 3 vezes por horário em 24 horas e 10 por aparelho por hora, e o envio tem um orçamento do dia, com uma parte guardada para a senha nova e a confirmação | `PENDENCIAS-ABERTAS.md` §2.66 |
| **03/11** | **O e-mail ligado em produção mostrou três falhas, consertadas:** o boot dizia "SMTP configurado" com o `SMTP_URL` quebrado, o envio que falhava ficava no banco ("o link acabou de sair") e a tela dizia "mandamos" sem ter mandado | `PENDENCIAS-ABERTAS.md` §2.65 |
| **30/10** | **Nada sai para e-mail não confirmado**, menos o próprio link de confirmação, sem texto digitado: a senha nova, os avisos de agendamento, do teste, da cobrança e o de e-mail trocado esperam a pessoa abrir o link e tocar em "Confirmar". Era o que faltava antes do `CADASTRO_ABERTO` | `PENDENCIAS-ABERTAS.md` §2.64 |
| **30/10** | **A revisão depois do deploy, consertada:** o cookie de aparelho amarrado ao barbeiro e à senha, o backup de antes só reaproveitado se inteiro e de minutos atrás, o "esqueci" sem e-mail dizendo isso sempre, o gráfico vazio do Início, os bloqueios fora da ordem, o "Próximo" desatualizado e o aviso de não salvo ao contrário. **O roteiro de testes em produção ficou para depois**, por decisão sua | `PENDENCIAS-ABERTAS.md` §2.63 |
| **28–29/10** | **No ar:** o primeiro deploy da `monorepo` (PR #2), o app sem superusuário, o domínio `fadeline.com.br` com o site de vendas na raiz, e o primeiro cadastro de teste pela web. **Decidido por você:** o Bayron não vai ser migrado — o banco dele é fictício; se ele fechar, entra do zero | `PENDENCIAS-ABERTAS.md` §3.2, `PENDENCIAS-ABERTAS.md` §0.1 e `PENDENCIAS-ABERTAS.md` §2.62 |
| **28/10** | **O resto dos erros da revisão de 27/10**, a seu pedido: o boot em ciclo enchendo o disco de backups, o dono trancado fora do painel por quem soubesse o WhatsApp dele, o nome do cliente no e-mail de agendamento, desligar barbeiro com cliente marcado, o Início dizendo "tudo certo" sem serviço agendável e a logo apagando o digitado | §2.61 |
| **27/10** | **Da revisão antes do primeiro deploy, os dois pequenos:** o servidor que não atendia o pedido de parar e a confirmação da falta que abria atrás do detalhe — consertados no mesmo dia | §2.60 |
| **26/10** | **Os dois últimos da varredura:** o telefone preso na barbearia fora do ar — o operador o libera agora, na ficha — e o backup interrompido que contava como bom — consertados no mesmo dia | §2.59 |
| **26/10** | **O concluído sem risco na agenda e o formulário antigo do site de vendas fora**, decididos por você | §2.58 |
| **26/10** | **O cadastro, antes de abrir:** o limite que contava tentativa errada, o e-mail de boas-vindas que servia de golpe, o `/cadastrar` no endereço de outra barbearia e o 404 com a barbearia 1 — consertados no mesmo dia | §2.57 |
| **26/10** | **A varredura: os três grupos escolhidos por você, consertados no mesmo dia** — o app que congelava com o pool cheio, os erros do painel (o serviço novo fora do site, a comanda em dobro, a falta no futuro, o barbeiro mexendo no cliente dos colegas, o portal em loop) e os documentos. **Decidido por você no mesmo dia:** concluir em qualquer hora do mesmo dia, sempre no horário marcado, sem liberar a vaga | §2.56 |
| **18/10** | **Cada barbearia é independente, mesmo com o mesmo dono** — o cancelar só remove a assinatura comprovadamente dela. **O telefone de login fica preso só enquanto o barbeiro está ativo**, e se edita. **O link do cliente trava no início do horário.** **A sessão do cliente vale só na barbearia dela.** E o mês grátis do cancelar consertado sem esperar o sandbox | `PENDENCIAS-ABERTAS.md` §2.55 |
| **24/09** | **Autoatendimento, com 7 dias grátis.** O dono se cadastra sozinho, recebe o painel na hora e escolhe entre três layouts de site. Substitui a montagem assistida (§4.8). Adiantou para o primeiro cadastro o prazo do contrato (§1.2), do domínio e da política de suporte (§1.4) | `PLANO-PRODUTIZACAO.md` §13 |
| **24/09** | **Cartão no cadastro**, cobrado só depois dos 7 dias. **Três layouts** de site, com **as cores escolhidas pelo dono** (§1.3, §4.13) | `PLANO-PRODUTIZACAO.md` §13 |
| **24/09** | **Fotos no painel, logo depois do cadastro** — galeria do site (o carrossel, a partir de 3 fotos) e foto de produto por barbearia; não no formulário do cadastro. Feito em 25/09 (§2.7) | `PLANO-PRODUTIZACAO.md` §13 |
| **27/09** | **Layout e cores escolhidos no cadastro, antes do cartão** — o site já nasce com a cara que o dono escolheu. Rejeitado: escolher no painel, depois de entrar (§4.13) | `PLANO-PRODUTIZACAO.md` §13 e `JORNADA-DO-BARBEIRO.md` §2.4 |
| **08/10** | **Nome provisório: Fadeline** — escolhido pelo dono entre 103 nomes conferidos no registro.br. Provisório tem prazo: vale até o cadastro abrir. Trocado no código no mesmo dia | `PENDENCIAS-ABERTAS.md` §0.1 |
| **09/10** | **O hover do par padrão escurece:** `#0b5f58`, o tom que o código já tinha como padrão — com os sete consertos do primeiro minuto do cliente, que você pediu. **E o combo vale no dia do HORÁRIO marcado, não no dia em que se agenda** — ⚠️ esta, decidida na implementação: falta você confirmar | `PENDENCIAS-ABERTAS.md` §4.12 e `PENDENCIAS-ABERTAS.md` §2.16 |
| **08/10** | **O desenho do cadastro e da cobrança:** um layout com a cor do dono; o cartão no fim do teste; a cobrança como módulo do app; e-mail para a senha e os avisos; 3 dias de carência; só mensal. **Feitos no mesmo dia:** o cadastro (§4.13, §4.16 e §4.17) e o teste de 7 dias, com a carência e o site fora do ar (§1.3, §3.5 e §4.14). **Em 09/10:** o e-mail — a senha nova, os avisos do teste e da cobrança e a troca de senha derrubando as sessões (§4.17 e §2.13) | `PLANO-PRODUTIZACAO.md` §13 |
| **10/10** | **A cobrança no código** — o cartão pelo Checkout da Asaas, o webhook e o cancelar —, **sem a prova no sandbox**. E três regras decididas na implementação e **confirmadas por você no mesmo dia**: quem cancela em dia fica no ar até o fim do período pago, sem carência; quem cancela com a cobrança atrasada fica só o que restava da carência, e a mensalidade que falhou deixa de existir; e quem sai do ar pela cobrança sem cancelar continua com a assinatura viva — a Asaas tenta o cartão de novo, e o pagamento que passar traz o site de volta. Rejeitado: remover a assinatura depois de 30 dias fora do ar | `PENDENCIAS-ABERTAS.md` §4.14 |
| **11/10** | **As quatro decisões do roteiro do dono:** o e-mail ao barbeiro do horário e ao dono quando o cliente agenda, desmarca ou remarca pelo site — cada um desligável na Equipe —; a data de nascimento continua sendo a senha da área do cliente, e o termo tem de dizer; o dono confere o ponto do mapa no Início; e o e-mail que não se troca fora do ar fica como está. O e-mail e o mapa foram feitos no mesmo dia | `PENDENCIAS-ABERTAS.md` §2.33 |
| **11/10** | **A exportação dos dados do dono — também fora do ar, com a data de nascimento e aviso na tela**, decidida por você. E, sem decisão nova, o que estava na fila dos próximos passos: o limite por telefone na área do cliente, a saúde para o monitor externo, a imagem sem as dependências de desenvolvimento e a troca do superusuário do banco, pronta para rodar. No caminho, dois defeitos que ninguém via: o backup restaurado voltava sem as permissões do app, e o provisionador nunca rodou no container | `PENDENCIAS-ABERTAS.md` §3.6, `PENDENCIAS-ABERTAS.md` §3.10, `PENDENCIAS-ABERTAS.md` §3.11 e `PENDENCIAS-ABERTAS.md` §3.12 |
| **11/10** | **O painel do operador:** a lista das barbearias, com a fase de cada uma, e três ações — estender o teste, tirar do ar, reativar —, cada uma registrada. **Entra só com senha, sem segundo fator: o risco foi dito e aceito por você.** Feito no mesmo dia. E o aviso sobre autorização de quem aparece nas fotos da galeria: não precisa — a responsabilidade vai para o termo | `PENDENCIAS-ABERTAS.md` §3.9 e `PENDENCIAS-ABERTAS.md` §1.2 |
| **12/10** | **O fuso de cada barbearia: nasce do estado escolhido no cadastro, e o dono troca em Configurações** — escolhido por você em 11/10, feito em 12/10. Rejeitados na implementação: o fuso em `settings`, que sob o RLS o cache das outras barbearias não enxergaria, e o campo livre, onde um nome errado derrubaria toda data. **E o cliente que pede para ser apagado tem os agendamentos anonimizados**, também decidido em 11/10 — não feito | `PENDENCIAS-ABERTAS.md` §2.1 e `PENDENCIAS-ABERTAS.md` §1.2 |
| **12/10** | **Os três próximos passos, escolhidos por você:** o backup saindo da VPS em partes, sem o arquivo inteiro na memória; o banco recusando dois agendamentos do mesmo barbeiro no mesmo horário; e a limpeza — as entregas antigas fora do repositório, o teste que mantém a cobrança longe das telas da barbearia e a grade de "Mover horário" só com os horários livres. Feitos no mesmo dia. Decidido na implementação — ⚠️ falta você confirmar: num banco que já tinha horário sobreposto, a trava vale a partir do fim do último par, em vez de o boot parar | `PENDENCIAS-ABERTAS.md` §3.3, `PENDENCIAS-ABERTAS.md` §2.37, `PENDENCIAS-ABERTAS.md` §4.6 e `PENDENCIAS-ABERTAS.md` §2.27 |
| **12/10** | **O painel do operador em telas, como o do barbeiro** — o Início com os números, a ficha de cada barbearia, a Cobrança, o Registro e o Sistema —, **e as anotações na ficha**, escolhidos por você; feitos no mesmo dia. Decididos na implementação — ⚠️ falta você confirmar: a anotação não se edita nem se apaga, e o "pede atenção" do Início mostra o teste a 3 dias do fim e quem cancelou a 15 dias de sair. No caminho, consertado: o JSON que ia ao banco como texto (§2.36) | `PENDENCIAS-ABERTAS.md` §3.9 e `PENDENCIAS-ABERTAS.md` §2.36 |
| **12/10** | **Depois da vasculhada geral, três escolhidos por você:** o conferidor de tipos zerado e no CI; estender a carência pelo painel do operador; e o rascunho da landing do autoatendimento, com o `/acessar` levando ao painel central — feitos no mesmo dia. Decididos na implementação: a carência estendida grava o fim novo e vale para um atraso só — o banco a apaga quando o atraso muda —; e o plano anual fora do rascunho. **O botão de apagar o cliente a pedido saiu da lista, por decisão sua — *"ninguém pede isso"*** | `PENDENCIAS-ABERTAS.md` §2.29, `PENDENCIAS-ABERTAS.md` §3.9, `PENDENCIAS-ABERTAS.md` §4.15 e `PENDENCIAS-ABERTAS.md` §1.2 |
| **13/10** | **Depois da explicação detalhada, seis escolhidos por você:** as quatro travas pequenas — o dia da semana sem o fuso do servidor, o `.env.example` completo, a sobra das 08:00–19:00 na agenda do dia e a nota "0,0" —; o aviso ao e-mail antigo quando o e-mail muda; o conferidor de tipos no site de vendas; as cores sugeridas da logo; o código de 6 dígitos no painel do operador, que você tinha deixado de fora em 11/10; e o ensaio da migração do Bayron com as 17 migrations — feitos no mesmo dia. O teste de carga ficou de fora, por escolha sua. **Decididos na implementação — ⚠️ falta você confirmar:** a nota do Google passa a aparecer no site de toda barbearia que preencher a nota e a quantidade, e não só no do Bayron, e sem JSON-LD de nota; e, com o segundo fator, a tela não diz se errou a senha ou o código. **Achado no caminho, consertado:** o encaixe manual da agenda do dia e a comanda pediam os serviços e as vagas à rota do site — no painel central, 404 em toda barbearia | `PENDENCIAS-ABERTAS.md` §2.1, `PENDENCIAS-ABERTAS.md` §2.27, `PENDENCIAS-ABERTAS.md` §2.38, `PENDENCIAS-ABERTAS.md` §4.11, `PENDENCIAS-ABERTAS.md` §4.17, `PENDENCIAS-ABERTAS.md` §2.29, `PENDENCIAS-ABERTAS.md` §4.2, `PENDENCIAS-ABERTAS.md` §3.9 e `ROTEIRO-MIGRACAO-PRODUCAO.md` §0.2 |
| **13/10** | **Uma área principal por tela**, pedido por você: treze telas do painel do dono tinham duas — uma dentro da outra, que o leitor de tela anuncia como duas —, e as quatro telas de entrar, nenhuma. Agora cada tela tem uma, e a aparência não mudou: o CSS e o JavaScript saíram idênticos, e as fotos de antes e depois batem pixel a pixel, fora o que é dado vivo | `PENDENCIAS-ABERTAS.md` §2.39 |
| **13/10** | **Todo conteúdo do site numa área da página**, pedido por você: o topo de cinco telas — o agendar, a área do cliente (a de entrar e a de dentro), o link do horário e o portal — e o botão do WhatsApp estavam fora de qualquer área, e quem navega de área em área com o leitor de tela passava por cima. Eram seis telas, não as três do §2.39. A aparência não mudou | `PENDENCIAS-ABERTAS.md` §2.40 |
| **13/10** | **O horário que o site diz ao Google é o que ele mostra**, pedido por você — ia fixo para toda barbearia, segunda a sexta até as 20h; na dúvida, nenhum horário, e a faixa de preço fixa saiu. **E o menu do celular e o carrossel dos depoimentos para quem usa teclado, leitor de tela ou pede menos movimento.** A aparência não mudou | `PENDENCIAS-ABERTAS.md` §2.41 |
| **15/10** | **O servidor de desenvolvimento diz quando o banco está atrás do código**, pedido por você: com migration nova chegando e o `npm run dev` ligado, toda página dava "Failed query". Agora a tela diz quais faltam e manda reiniciar. Só no desenvolvimento | `PENDENCIAS-ABERTAS.md` §2.42 |
| **15/10** | **O atendimento fechado com extras vale o serviço e os extras em toda tela**, achado por você testando: a linha da agenda, o detalhe e o "Receita prevista" do Início mostravam só o preço do serviço, e a receita da agenda somava os extras. Agora a linha, o detalhe, a comanda, a ficha do cliente e o Início fazem a mesma conta; e, pedido por você no mesmo dia, a área do cliente mostra o total de cada visita | `PENDENCIAS-ABERTAS.md` §2.43 |
| **15/10** | **Datas em português**, achadas no caminho: a área do cliente dizia "20 de Oct · Tue", e o Início, "16 de Oct" | `PENDENCIAS-ABERTAS.md` §2.44 |
| **15/10** | **Configurações em quatro abas**, escolhidas por você entre três formas — a tela era uma rolagem só, com nove blocos. Um Salvar só; os links do Início e do medidor levam ao bloco certo; a recusa do Salvar abre a aba do campo | `PENDENCIAS-ABERTAS.md` §2.45 |
| **15/10** | **A barra lateral presa na tela**, pedido por você: rolava junto com a página, e no fim de uma tela longa o menu tinha sumido. No computador, agora fica presa — o menu que não cabe rola por dentro, e o Sair fica sempre à vista; no celular, nada muda. A do painel do operador também | `PENDENCIAS-ABERTAS.md` §2.46 |
| **16/10** | **A revisão do projeto, conferida no GitHub e rodando a árvore do `881b969`**: o código verde (1156 de 1156, zero erro de tipo, o CI do GitHub verde), e a `main` — de onde a produção constrói — parada em 10/10, 61 commits atrás. **Decidido por você:** os commits deixam de levar as linhas `Co-Authored-By` e `Claude-Session` (os já publicados ficam), e a pasta `Design/` fica no repositório. **Consertados em 17/10, os achados dela:** o backup antes das migrations (§3.2), a fila do webhook parada visível no painel do operador (§3.13), o rodapé que não acendia o dia (§2.47) e a raiz do painel em 404 (§2.48) | `PENDENCIAS-ABERTAS.md` §3.2, `PENDENCIAS-ABERTAS.md` §3.13 e `CLAUDE.md` |

**Ainda pendente dentro dos itens acima:** ~~registrar `fadeline.com.br`~~ — ✅ **registrado pelo
dono** (vale até 14/10/2027) e em uso desde 29/10/2026, com o DNS na Hostinger; ⚠️ **não conferido**
se a Hostinger tem a API que o certificado curinga precisa — a Cloudflare tem (abaixo). Falta procurar o nome na busca de marcas do
INPI — classes 42, 35 e 44 — antes de gastar com logo. **E, descoberto em 09/10/2026:** para
os subdomínios terem certificado sem trabalho por cliente, o DNS do domínio tem que morar na
Cloudflare, não no registro.br — o certificado curinga só sai pelo desafio DNS-01, e o
registro.br não tem a API que o Traefik usa (`ARQUITETURA-COBRANCA-V1.md` §7.4). O mesmo DNS
recebe os registros do envio de e-mail (`PENDENCIAS-ABERTAS.md` §4.17). O código já usa o nome novo, desde 08/10: o
`NOME_PRODUTO` de `apps/vendas/src/config.ts` e o de `apps/barbearia/src/lib/produto.ts`,
que `tests/nome-do-produto.test.ts` mantém iguais; o `SITE_URL` é `https://fadeline.com.br`.
O domínio dos subdomínios não precisa de código: vem de `DOMINIO_BASE`. *(Até 08/10, este item era registrar `barbearianoar.com.br` e, para SEO,
`sitedabarbearia.com.br`.)*

⚠️ **Adiado por decisão de 11/09/2026** (`PLANO-PRODUTIZACAO.md` §12): o nome definitivo
ainda não está escolhido, e registrar antes de decidir é pagar por endereço que não vai
usar. **O gatilho deixou de ser uma data e passou a ser um evento:** antes de o nome
aparecer em qualquer lugar que o cliente veja — link, e-mail, nota, subdomínio. Trocar
depois de ter cliente é migração, não renomeação.

⚠️ **Esse evento ficou mais perto em 24/09/2026** (`PLANO-PRODUTIZACAO.md` §13): no
autoatendimento, o subdomínio aparece para o dono **no minuto do cadastro**. O domínio
tem que existir antes de o cadastro abrir.

**08/10/2026: nome provisório escolhido — Fadeline** (§0.1). "Provisório" tem o prazo do
evento acima: o nome definitivo precisa estar no código e no domínio antes de o cadastro
abrir.

### 0.1 O nome — a pesquisa de 08/10/2026

> Feita em 08/10/2026, a pedido do dono, porque "Barbearia no Ar" soa genérico.
> **Decisão: Fadeline, provisório.** Os domínios foram conferidos no registro.br no mesmo
> dia — disponibilidade muda de um dia para o outro. **Não conferido:** INPI, Instagram e
> se já existe empresa com o nome; a busca na web estava desligada na organização.

**Os critérios, na ordem do dono:** só barbearia — o nome pode usar o vocabulário do
barbeiro; não genérico; português ou inglês; curto, porque aparece no endereço de cada
cliente (`cortesdoze.<nome>.com.br`); e `.com.br` livre.

**Por que Fadeline.** Palavra inventada: entre os finalistas, a marca mais fácil de
proteger. "Fade" é o corte que todo barbeiro faz, e "line" o brasileiro conhece de
"online". Curto (8 letras) e natural como substantivo — "uso o Fadeline".

**O que ele custa, aceito na escolha:** não diz o que faz, e a landing explica; prende a
marca a um estilo de corte; ouvido num áudio, pode ser escrito "feidlain"; e o
`fadeline.com` está à venda por US$ 1.499 (Atom, conferido em 08/10) — qualquer um pode
comprar.

| Finalista | `.com.br` em 08/10 | Por que não ficou |
|---|---|---|
| Tudo na Régua | livre | Frase: diz o que faz, mas trava como substantivo ("uso o Tudo na Régua") |
| Agenda na Régua | livre | O mesmo, e deixa de fora o site, que é o diferencial |
| Tá na Régua | livre | O mesmo; e `naregua.com.br` já tem dono |
| Vez Marcada | livre | Descritivo: protege pouco como marca |
| Cortelo | livre | Inventado e sem significado: começa do zero |
| Book a Fade | livre | Inglês, e fala com o cliente da barbearia, não com quem paga |
| Toalha Quente | livre | Comprido; evoca só a barbearia clássica |
| Barbearia no Ar | livre | O nome anterior: genérico |

**Rejeitados pelo nome, não pelo domínio:** Pode Sentar ("sentar" tem duplo sentido no
funk); Corteiro (no áudio vira "carteiro"); Bem Aparado (`bemaparado` se lê "parado");
Arrumadinho (no Nordeste é o prato típico); Cortagenda (lido rápido, "corta agenda");
Barbook (lido "bar book", e o Facebook já processou nomes terminados em "-book");
Trinque (soa como Trinks, concorrente); e qualquer "Barber-alguma-coisa" — o AppBarber,
concorrente direto, já ocupa esse som.

**Já tinham dono em 08/10 — não adianta procurar de novo:** afiado, trato, acerto, gume,
aprumo, alinhado, topete, freguesia, caderneta, barbada, cortejo, navalhado, arremate,
fade, lineup, blend, nextcut, fadeflow, barbagenda, cadeiracheia, cadeiracativa,
horamarcada, agendacheia, suavez, minhavez, naregua, tratofeito, odesempre, figaro e
minhabarber, todos `.com.br`. Ao todo, 103 nomes conferidos, 31 livres.

---

## 1. Comercial

### 1.1 ✅ `[DECISÃO]` Estratégia de domínio — RESOLVIDA em 01/09/2026

*(era §1.3)* Duas opções, e a escolha muda o script de provisionamento e o SSL:

- **Subdomínio seu** (`barbeariax.barbearianoar.com.br`) — você controla, é instantâneo,
  wildcard SSL resolve tudo. Mas o cliente não se sente dono.
- **Domínio próprio do cliente** (`barbeariax.com.br`) — muito melhor de vender, reforça
  o posicionamento. Mas exige registrar, apontar DNS e renovar todo ano.

**A página de vendas já promete a segunda opção**, em dois lugares: no bloco "Um site
seu, no seu domínio" e na pergunta *"E se eu quiser sair?"* — que responde
*"o domínio é registrado no seu nome, então ele continua seu"*. Ou seja: comercialmente
a decisão está tomada, o que falta é o processo que a cumpre.

**Decidido: subdomínio nosso incluso, domínio próprio como opção paga pelo cliente.**

Isso resolve as duas sub-decisões que estavam abertas de uma vez: quem paga a renovação
é o cliente que optar, e se ele cancelar no mês 2 o domínio é dele e o problema não é
seu. A R$ 100 de mensalidade, incluir R$ 40/ano seria meio mês de margem por cliente.

A página de vendas foi corrigida nos **quatro** lugares que prometiam o domínio como
incluso — o card "Um site seu", o item do plano mensal e as duas perguntas do FAQ.
Ver `PRECIFICACAO.md` §6.

### 1.2 🔴 `[EXTERNO]` Contrato, dados e LGPD

Você vai guardar nome, telefone e **data de nascimento** dos clientes das barbearias.
Isso te coloca como operador de dados pessoais de terceiros.

Faltam: termos de uso, política de cancelamento, e resposta para a pergunta que o dono
**vai** fazer — *"se eu sair, levo minha lista de clientes?"*. A resposta certa
comercialmente é sim, com exportação em CSV; isso é feature (§3.6) e cláusula ao mesmo
tempo. *A feature existe desde 11/10/2026 — e abre até com o site fora do ar (§3.6). Falta a
cláusula.*

Não é área para improviso. Vale pagar um advogado uma vez e reusar o contrato em todos
os clientes.

⚠️ **Adiado por decisão de 11/09/2026** (`PLANO-PRODUTIZACAO.md` §12) — e é o único dos
três adiados que não tem folga de verdade. **O prazo não é "depois", é a primeira venda:**
no dia em que a primeira barbearia de terceiro paga, o banco passa a guardar nome,
telefone e data de nascimento dos clientes dela sob a sua operação, e a exposição começa
nesse dia. Sem contrato, a resposta para *"se eu sair, levo minha lista de clientes?"* é
improvisada na frente do cliente — e a improvisada vira o combinado.

⚠️ **O prazo adiantou em 24/09/2026** (`PLANO-PRODUTIZACAO.md` §13). Com 7 dias grátis, a
exposição começa **no primeiro cadastro**, não na primeira venda: o dado entra antes de
qualquer pagamento, e pode ficar sem pagamento nunca. E sem ninguém no caminho, não há
conversa onde apresentar o termo — ele tem que ser **aceito na tela de cadastro**, com a
versão aceita gravada junto da barbearia.

**E o cartão pede uma cláusula própria** (decisão de 24/09, §1.3): o termo tem que dizer,
sem letra miúda, **quando** o cartão vai ser cobrado e **como cancelar** antes disso.
Cobrança automática depois de teste grátis é exatamente o que vira reclamação quando não
está dito com clareza — é ponto para o advogado, não para improviso.

**10/10/2026 — as regras do cancelamento, para o termo** (confirmadas por você;
`PENDENCIAS-ABERTAS.md` §4.14): cancela-se pelo painel, a qualquer hora, inclusive com o site fora
do ar; em dia, o site fica até o fim do período pago; com a cobrança atrasada, só o que restava
da carência, e a mensalidade que falhou não é cobrada. E **sair do ar por falta de pagamento
não cancela a assinatura**: a Asaas tenta o cartão nos vencimentos seguintes, e o pagamento que
passar traz o site de volta. Esta é a que mais precisa estar escrita — é a que cobra quem achou
que tinha ido embora.

**11/10/2026 — a área do cliente, para o termo** (`PENDENCIAS-ABERTAS.md` §2.33): o cliente da
barbearia entra com o telefone e a data de nascimento, e vê os agendamentos dele, com o link
que desmarca e remarca. Mantido por você, com o risco: quem sabe os dois de alguém entra no
lugar dele. O termo do dono e o aviso de privacidade ao cliente têm de dizer.

**11/10/2026 — as fotos da galeria, para o termo.** O carrossel do site mostra as fotos que o
dono sobe em `/admin/galeria` — cortes de cliente, quase sempre com o rosto. Perguntado se a
tela da galeria devia lembrar o dono de que precisa da autorização de quem aparece: **não
precisa, decidido por você.** Sem o aviso na tela, sobra o termo: ele tem de dizer que a
autorização é do dono, que tira a foto e a publica — e o que acontece quando um cliente pede
para tirar a dele (o dono apaga na galeria; a foto sai do site na hora).

**12/10/2026 — o botão de apagar o cliente a pedido saiu da lista, por decisão sua:** *"ninguém
pede isso"*. Não vai ser construído. ⚠️ **O que fica:** o direito do cliente de pedir continua na
lei, com ou sem botão. Se um pedido chegar, o caminho é à mão — você, no banco de produção, nos
agendamentos e reservas daquele telefone, naquela barbearia —, e o termo ainda tem de dizer como o
cliente pede.

<details><summary>Como estava, até 12/10/2026</summary>

> **11/10/2026 — o cliente que pede para ser apagado, decidido por você:** os agendamentos dele
> são **anonimizados**, não apagados. **Não está feito** — nem a tela, nem a rota —, e o termo
> tem de dizer como o cliente pede. *12/10/2026: o desenho foi apresentado — um botão na tela
> Buscar cliente, só do dono; os agendamentos e as reservas daquele telefone, naquela barbearia,
> sem nome, telefone, nascimento e observações; o link de desmarcar deixando de valer; e, proposta
> minha ainda não decidida, o que estava marcado para frente desmarcado —, e ficou para depois,
> por escolha sua. Não alcança o backup já feito nem a planilha que o dono já exportou: o termo
> também tem de dizer isso.*

</details>

Pergunta nova, que o teste grátis cria: **o que acontece com os dados de quem testou e
não pagou?** Nome, telefone e data de nascimento de clientes de terceiro, guardados sem
contrato vigente. Guardar para sempre é exposição; apagar cedo demais perde quem só
esqueceu de pagar.

**06/11/2026 — o rascunho existe; falta o advogado.** O termo de uso, o aviso de privacidade para quem agenda,
o aviso para o dono e a equipe, e 16 perguntas que só o advogado responde, num documento do claude.ai — fora
deste repositório, que é público. Escrito a partir do código, sem consulta à lei: os artigos citados estão
marcados para conferir. Duas perguntas que não estavam aqui: o Marco Civil pede 6 meses de registro de acesso
(IP, data e hora), e o sistema guarda só o das ações do suporte; e a barbearia atende menores, e o formulário
pede a data de nascimento de quem é atendido. Escrevê-lo achou um defeito — o cartão antes da aprovação (§2.70).

**10/11/2026 — o aceite no cadastro está pronto, e desligado.** O que falta para pedir o aceite é o texto, não o
código (`apps/barbearia/src/lib/termos.ts`, migration 0021):

- **Desligado enquanto `VERSAO_DOS_TERMOS` for nula** — e ela é nula: o cadastro não mostra a caixa, nada é
  gravado, e as duas páginas, `/termos/uso` e `/termos/privacidade`, respondem 404 em produção. No
  desenvolvimento elas abrem com a faixa de rascunho. Os textos que estão em `apps/barbearia/src/termos/` só dizem
  que o texto final entra ali: o rascunho continua fora do repositório.
- **Publicar é um commit:** o texto final nos dois arquivos e a versão com a data dele, juntos —
  `apps/barbearia/tests/termos.test.ts` reprova a versão com o texto de espera no lugar. Daí em diante, o cadastro
  pede a caixa marcada, a rota recusa sem ela (400) ou com a versão de uma página aberta antes da troca (409), e a
  barbearia nasce com a versão e a hora gravadas (`tenants.termos_versao` e `termos_aceitos_em`, que o banco só
  aceita juntas). As páginas ficam no endereço do painel; no de uma barbearia, vão para ele.
- **O que ainda não existe:** pedir o aceite a quem já está dentro — as barbearias de antes, e as de uma versão
  anterior, quando o texto mudar —; a ficha do operador mostrar o aceite; e o aviso de privacidade a quem agenda,
  no site de cada barbearia, que é outro texto e outro endereço. Nenhum guarda o IP de quem aceitou: é uma das
  perguntas do advogado (o Marco Civil, acima).

**12/11/2026 — o CEP, para o aviso ao dono e à equipe.** O CEP digitado no cadastro e em Configurações vai do
navegador de quem digita ao ViaCEP e, se ele falhar, à BrasilAPI — com o IP da pessoa. Não passa pelo servidor
nem fica guardado (`PENDENCIAS-ABERTAS.md` §2.71). O aviso tem de dizer.

⚠️ **27/09/2026 — o rodapé fingia que os textos existiam.** O site de toda barbearia mostrava
"Termos de Uso" e "Políticas de Privacidade" apontando para `#`, num site que coleta nome e
telefone. Os dois links saíram (`PENDENCIAS-ABERTAS.md` §2.28) e voltam quando os textos
existirem, cada um com endereço próprio. Link que não leva a lugar nenhum é pior que link
nenhum: parece que a política existe.

### 1.3 ✅ `[DECISÃO]` O que acontece quando não paga — DECIDIDO E FEITO em 08/10/2026

> **Decidido em 08/10/2026** (`PLANO-PRODUTIZACAO.md` §13): cobrança que falha dá **3 dias de
> carência** — o painel avisa e o site segue no ar; depois, o site mostra "temporariamente
> indisponível", sem expor a dívida, e o painel só abre a tela de regularizar. Nada é
> apagado. E o cartão deixou de ser pedido no cadastro: vem no fim do teste. **Confirmado
> no mesmo dia:** o teste que acaba sem cartão segue a mesma regra. **E decidido junto:** o
> site fora do ar mostra o WhatsApp da barbearia; o painel fora do ar mostra também os
> próximos horários, para consulta; e o teste vai até o fim do 7º dia depois do cadastro.
> **Feito em 08/10/2026:** a regra roda no código (`apps/barbearia/src/lib/situacao.ts`); falta
> a cobrança que a dispara (§4.14). **Feito em 09/10/2026:** os avisos por e-mail — 2 dias
> antes do fim do teste, no começo da carência e quando o site sai do ar (§4.17). **Continua
> aberto:** quanto tempo a barbearia suspensa guarda os dados e segura o endereço (§1.2).
> **10/10/2026:** a cobrança que a dispara existe no código, sem a prova no sandbox (§4.14). E
> decidido: sair do ar pela cobrança **não cancela** a assinatura — a Asaas tenta o cartão nos
> vencimentos seguintes, e o pagamento que passar traz o site de volta; o termo tem de dizer
> (§1.2).

O gateway está escolhido, mas a política não. Hoje **não existe nada que suspenda uma
instância**. Se a regra for "site sai do ar após N dias", isso é feature a construir —
ver §3.5. Sem taxa de instalação, essa pendência ficou mais cara: um caloteiro que fica
3 meses sem pagar leva junto todo o trabalho de montagem, que agora não foi cobrado.

**Meio respondido em 24/09/2026:** todo cliente novo tem **7 dias grátis**
(`PLANO-PRODUTIZACAO.md` §13). O que ficou aberto — e agora vale para todo cliente, não só
para quem atrasa:

- **O que acontece no oitavo dia sem pagamento.** Site fora do ar com uma página
  dizendo o motivo, agenda desligada com o site de pé, ou alguns dias de carência com
  aviso. Parar de responder, dando 404 ou 502, está descartado
  (`ARQUITETURA-COBRANCA-V1.md` §7.3): parece defeito do produto, não inadimplência.
- ⚠️ **Cartão no cadastro: sim** — decidido em 24/09/2026, **revertido em 08/10/2026**: o
  cartão passou para o fim do teste (`PLANO-PRODUTIZACAO.md` §13). O dono cadastra o cartão para
  entrar, e a primeira cobrança só acontece depois dos 7 dias
  (`PLANO-PRODUTIZACAO.md` §13). Com isso, a pergunta de cima muda de forma: deixa de ser
  "e se ele não pagar" e passa a ser **"e se a cobrança no cartão falhar"** — recusado,
  sem limite, vencido, ou cancelado por ele.
- ~~**Aviso antes de acabar.** Quando, e por onde — o dono não abre e-mail; WhatsApp exige
  a Evolution API ou parecido, que hoje não existe no produto.~~ — ✅ por e-mail, decidido em
  08/10 e feito em 09/10/2026 (§4.17). O custo aceito continua: o dono pode não abrir o e-mail.

### 1.4 🔴 `[DECISÃO]` Política de suporte — virou pré-requisito do preço

⚠️ **O gatilho mudou em 24/09/2026** (`PLANO-PRODUTIZACAO.md` §13). Era "antes de combinar
o escopo com o primeiro cliente", e essa conversa não existe no autoatendimento. A
política tem que estar escrita onde o dono se cadastra.

⚠️ **Subiu de 🟠 para 🔴 em 01/09/2026, junto com a queda para R$ 100.** A R$ 180, 1,5h
de suporte por cliente/mês cabia. A R$ 100 ela come 60% da mensalidade e sobram R$ 29
de margem — e a R$ 110/h, o valor-hora honesto, vira **prejuízo de R$ 75 por cliente**.
O preço só fecha com o suporte em torno de meia hora. Ver `PRECIFICACAO.md` §5.1.

Canal, horário e prazo de resposta. Dono de barbearia manda WhatsApp às 21h de sábado.
Sem política escrita e combinada na venda, você vira plantão 24/7 de graça — e é isso
que mata negócio de um desenvolvedor só, não a tecnologia.

A página de vendas promete *"ajustes pequenos entram na mensalidade"*. Falta definir o
que é **pequeno**, antes que um cliente decida que refazer o site inteiro é pequeno.

⚠️ **Adiado por decisão de 11/09/2026** (`PLANO-PRODUTIZACAO.md` §12). Não trava o
lançamento — decide se existe margem. **Quem paga o atraso é você, em horas não
cobradas**, e a conta só aparece no terceiro ou quarto cliente, quando já é tarde para
mudar o combinado. Gatilho: antes de combinar escopo com o primeiro cliente.

Metade deste item foi construída: o medidor de completude do painel (§4.4, feito em
10/09) existe para o dono preencher sozinho e gerar menos pergunta.

---

### 1.5 ✅ `[DECISÃO]` Como o barbeiro entra no painel — RESOLVIDA em 09/09/2026

**Era o que travava o fim do passo 4.** Das 54 rotas e páginas que tocam o banco,
a última sem escopo era `apps/barbearia/src/pages/api/auth/login.ts` — e não por
falta de trabalho.

✅ **Resolvida: login por telefone**, implementado em 09/09/2026. São **54 de 54**
e a lista de pendentes do teste-guarda está vazia. Detalhes em
`ESTADO-ATUAL.md` §9.7.

O login busca o barbeiro por `slug`. Com a migration 0001 esse slug passou a ser único
**por barbearia** (`UNIQUE (tenant_id, slug)`) em vez de único no mundo. E o painel é
central — `painel.barbearianoar.com.br` — então não há endereço de onde deduzir de qual
barbearia é quem está entrando. Dois donos chamados "bayron" colidem.

**Recomendação registrada** em `ARQUITETURA-MULTI-TENANT-V1.md` §6: **login por
telefone**. Todo barbeiro tem, é único no mundo, e é o mesmo jeito que o cliente já entra
no portal dele.

**Rejeitado: pedir a barbearia junto com o login** (um campo "sua barbearia" na tela).
Funciona, mas põe no dono a tarefa de lembrar um identificador que ele nunca escolheu, e
some com a vantagem de o painel ser um endereço só.

⚠️ **Reaberto e reconfirmado em 14/09/2026.** A proposta voltou na forma "o barbeiro
digita o nome da barbearia e a senha". Recusada de novo, por três motivos que o registro
de 09/09 não tinha escrito:

1. **Nome de barbearia não diz quem é a pessoa.** Cada barbeiro tem login e papel
   próprios, e o painel filtra por isso — barbeiro comum vê a agenda dele, admin vê
   todas. Uma senha por barbearia apaga o filtro, apaga saber quem cancelou o quê, e
   obriga a trocar a senha de todos quando um barbeiro sai.
2. **Nome não é único no mundo.** "Barbearia do Zé" existe em toda cidade. Com o nome
   como chave, o segundo cliente homônimo não entra — ou tem o próprio nome recusado.
3. **O nome é editável no painel.** `business_name` e `short_name` o dono muda quando
   quiser; quem renomeia a barbearia se tranca do lado de fora. Telefone não muda por
   acidente.

**O que a proposta acertou, e virou mudança:** ninguém pensa "meu login é um telefone".
A tela passou a pedir **"Seu WhatsApp"** — o mesmo campo, a mesma chave, a palavra que o
barbeiro usa. As mensagens de erro acompanharam.

⚠️ **Recusado junto: mostrar o nome da barbearia enquanto ele digita o número.** O
servidor teria que responder "de quem é este telefone" a quem ainda não provou ser
ninguém — um oráculo para varrer números e descobrir quem é dono de qual barbearia. O
nome aparece no painel, um passo depois, sem custo nenhum.

⚠️ **O que sobrou:** cadastrar o telefone dos barbeiros que já existem. Enquanto
não fizerem isso, eles entram pelo caminho antigo (slug), que só vale enquanto
houver **uma barbearia só**. No dia do segundo cliente, quem estiver sem telefone
perde o acesso — e a rota recusa de propósito, em vez de escolher a barbearia errada.

## 2. Minas no código (verificadas)

### 2.1 ✅ `[TÉCNICO]` Timezone — centralizado em 10/09/2026; o fuso de cada barbearia, FEITO em 12/10/2026

**Era:** `America/Fortaleza` aparecia **24 vezes em 20 arquivos de `src/`** como
constante de código, não lida do ambiente. O `.env.example` tinha `TZ`, mas só
`scripts/backup-daemon.mjs` respeitava; o resto ignorava.

O risco continua o mesmo e vale relembrar: Fortaleza é UTC-3 sem horário de verão,
igual a São Paulo, Recife, Salvador e Rio — por isso nunca quebrou. **Manaus e Cuiabá
são UTC-4; o Acre é UTC-5.** Horário errado num sistema de agendamento não aparece em
log nem em teste: aparece no cliente que chega na hora errada e culpa a barbearia.

**Feito:** `src/lib/timezone.ts` é a fonte única. Exporta `TZ_PADRAO`
(`America/Fortaleza`) e `TZ`, que lê `TZ_BARBEARIA` do ambiente e cai no padrão, com
erro no log, se o valor não for uma zona IANA válida — porque um `RangeError` na
formatação deixaria o painel inteiro em branco. Os 20 arquivos importam. Inclui os dois
casos que não eram constante de código: o SQL de `api/admin/appointments/calendar.ts`
(agora o fuso vai como parâmetro do bind) e `admin/dia/[date].astro` (o navegador
recebe o valor por `define:vars`, em vez de ter a própria cópia).

`tests/timezone-unico.test.ts` é o guarda-corpo: lê o código-fonte e falha se qualquer
arquivo de `src/` cravar uma zona IANA de novo, ou usar `timeZone:` / `AT TIME ZONE`
sem importar do módulo. Foi testado recravando o fuso em `slots.ts` de propósito — o
teste pegou. Sem isso, o problema volta na primeira linha copiada de outro arquivo.
Desde 27/09/2026 ele reprova também a **conta** de offset — `h + 3`, `-180`, três horas em
milissegundos —, que passava livre (§2.11).

~~⚠️ **O que sobrou — e por isso o item não está fechado:**~~ ✅ feito em 12/10/2026, logo
abaixo. O texto de 10/09, de registro: variável de ambiente vale para **o processo inteiro**.
Enquanto cada barbearia tem a própria instância, está certo. No passo 6 de
`ARQUITETURA-MULTI-TENANT-V1.md` §9 — um processo servindo vários domínios — uma barbearia
em Manaus e outra em Mossoró não cabem numa variável só.

A correção definitiva é uma coluna `timezone` em `settings`, com o fuso vindo do tenant
como a cor de destaque já vem, e o `TZ` do módulo deixando de ser constante para virar
argumento das funções que formatam data. Centralizar agora é o que torna essa mudança
**um arquivo, e não vinte** — e o que faz o teste acima falhar se alguém espalhar de
novo enquanto ela não chega. *(12/10/2026: foram 51 arquivos. Centralizar deixou o fuso num
lugar só, mas cada data teve de passar a dizer de qual barbearia é.)*

Fora de `src/`, dois lugares ainda cravam o fuso e ficaram de fora de propósito:
`scripts/backup-daemon.mjs` (usa `process.env.TZ` — é o relógio do **container**,
decidindo a hora do backup, não o horário da barbearia) e
`scripts/seed-relatorio-demo.mjs` (gerador de dados de demonstração, com o offset
UTC-3 fixo). Nenhum dos dois afeta agendamento; entram junto com a coluna por tenant.

**Feito em 12/10/2026 — o fuso é da barbearia.** A decisão foi sua, em 11/10: o fuso **nasce
do estado** escolhido no cadastro, e o dono **troca em Configurações**.

- **Onde mora:** a coluna `tenants.timezone` (migration 0013), e não `settings`, como o
  parágrafo acima previa. Toda conta de data precisa do fuso — inclusive fora de requisição,
  como a tarefa dos avisos —, e a linha de `tenants` já fica em memória
  (`apps/barbearia/src/lib/tenant.ts`), lida sem `await` por `fusoDe(barbearia)`
  (`apps/barbearia/src/lib/timezone.ts`). Rejeitado: `settings` — sob o RLS, cada requisição
  só enxerga a linha da própria barbearia, e o cache das outras ficaria com o padrão, errado e
  calado.
- **A lista é fechada:** os 16 fusos do Brasil da base da IANA (`FUSOS_DO_BRASIL`), e o banco
  recusa qualquer outro (o `CHECK` da 0013). Rejeitado: o campo livre — *"America/Manus"*
  derrubaria toda data da barbearia com um `RangeError`. Dez dos 16 dão hoje a mesma hora
  (UTC−3), e cada estado fica com o seu mesmo assim: se o horário de verão voltar só no Sul e
  no Sudeste, muda o `America/Sao_Paulo` e não o `America/Fortaleza`, sem migration.
- **Os 27 estados** têm cada um o fuso da capital (`ESTADOS`). Os três com mais de um fuso — o
  Amazonas, o Pará e Pernambuco, com Noronha — ficam com o da capital, e o dono troca.
- **O cadastro pela web pede o estado**, num select obrigatório ao lado da cidade; sem ele, nem
  envia. A cidade é guardada como *"Cidade/UF"*, o formato que Configurações pede. O script
  (`scripts/provisionar.mts`) aceita `--estado`, a sigla no fim da cidade, como sempre, e
  `--fuso`, para a ponta de estado com outro fuso; sem nenhum dos três, recusa.
- **Configurações → Endereço → "Fuso horário"**: os 16, com o deslocamento de hoje (*"UTC−4"*)
  e *"Nesse fuso, agora são 22:41."* para o dono conferir antes de salvar. Grava só na
  barbearia da sessão, pela conexão do dono do banco — o papel do app só lê `tenants` —, num
  arquivo que faz só isso (`apps/barbearia/src/lib/fusoDaBarbearia.ts`, na lista fechada de
  `tests/rls.test.ts`), e descarta o cache: o site muda na hora.
- **O painel do operador** mostra o fuso de cada barbearia, e as datas de cada uma — o fim do
  teste, o teste estendido — saem no calendário dela; a hora dos eventos e das ações, no
  relógio do operador.
- **`TZ_BARBEARIA` não é mais lida.** O boot avisa se ela continua no servidor — e avisa alto
  se ela tinha outro fuso que não Fortaleza, porque a 0013 pôs as barbearias que já existiam no
  padrão da coluna, `America/Fortaleza`, o fuso que o processo usava (`scripts/startup.mjs`).
- **O `TZ` do módulo deixou de existir**, de propósito: sem ele, os 32 arquivos que o
  importavam pararam de compilar, e cada um — com os que chamavam as contas de prazo, 51 em
  `src/` — teve de dizer de qual barbearia é a data. Sobrou `TZ_PADRAO`, que só vale onde não
  há barbearia: a barbearia única sem requisição, o padrão da coluna e o relógio do operador.

**Achados no caminho, consertados:** na agenda do dia, a ficha do cliente mostrava a hora no
fuso da barbearia e a **data** no do navegador — um corte às 23:30 saía com a data do dia
seguinte —; o *"Hoje"* do calendário da agenda era o do navegador, e o botão levava a ele; e o
rodapé do site destacava o dia de hoje pelo relógio de quem abre o site, como o combo fazia
até 09/10 (§2.16).

**As guardas:** `tests/timezone-unico.test.ts` reprova, em `src/`, o nome de um fuso cravado,
o `TZ` exportado ou importado, o `TZ_PADRAO` fora da lista fechada, o fuso tirado do ambiente
ou do relógio de quem roda (`TZ_BARBEARIA`, `process.env.TZ`, `resolvedOptions().timeZone`) e a
data mostrada no navegador sem `timeZone`. `tests/fuso-por-barbearia.test.ts` põe Mossoró e
Manaus no mesmo processo: os horários livres, o agendamento, a agenda e o calendário do mês, a
remarcação pelo link, o e-mail do agendamento, o fim do teste e da carência, o painel do
operador, o cadastro, Configurações, o `CHECK` e a 0013 sobre um banco parado na 0012.

**Fora de `src/`:** o `scripts/backup-daemon.mjs` continua no `TZ` do container, de propósito —
é a hora do backup, não de barbearia nenhuma. E o `scripts/seed-relatorio-demo.mjs`, com o
offset fixo, é da era SQLite: importa o `better-sqlite3`, que não é mais dependência do app, e
não roda contra o banco de hoje. *Apagado em 12/10/2026 (§3.12).*

✅ **13/10/2026 — o dia da semana também saía do relógio de quem roda**, escolhido por você
entre as travas pequenas. Cinco lugares — o cálculo de vagas, o agendamento, os dois
reagendamentos e o título da agenda do dia — faziam `new Date(Date.UTC(y, m - 1, d, 12)).getDay()`:
o meio-dia UTC lido no fuso do PROCESSO. Certo com o servidor no Brasil ou em UTC; num servidor
com fuso de +12 horas ou mais (Fiji, Nova Zelândia), segunda virava terça — e o expediente que
decide as vagas era o de terça. **Visto rodando:** a suíte do commit anterior, com o processo em
`Pacific/Kiritimati` (+14), reprovava 9 testes do agendamento; depois da troca, as 1064 passam
assim. Os cinco usam `diaDaSemana` (`apps/barbearia/src/lib/calendario.ts`), que lê com
`getUTCDay`; o relatório e a grade de horários, que tinham cópias dela, também; e o
mini-calendário da agenda, no navegador — a regra não tem exceção para lembrar. A guarda:
`tests/timezone-unico.test.ts` reprova `getDay()` em `src/`, com um controle que põe o processo em
Kiritimati e mostra o erro de verdade.

### 2.2 ✅ `[TÉCNICO]` Wizard obriga escolher barbeiro mesmo havendo um só — RESOLVIDO em 09/10/2026

Era: "Escolha o barbeiro" sempre como passo 2 de 4, sem lógica de pular quando havia um
barbeiro só. No autoatendimento, todo cadastro nasce exatamente nesse caso: o `/cadastrar`
cria a barbearia com o dono e mais ninguém. O cliente dele passava por uma tela com um botão
só, e o contador anunciava quatro passos quando eram três.

**Feito:** com um barbeiro só no serviço escolhido — ou no serviço do combo —, ele é escolhido
sozinho e o cliente vai direto ao horário (`pages/agendar.astro:415-419`). O contador e os
pontos saem de `passosDoAgendamento()` (`lib/agendamento.ts:26`): "Passo 1 de 3" na barbearia
de um barbeiro só, "de 4" quando há escolha. A regra é por serviço — numa barbearia com dois
barbeiros, o serviço que só um deles faz também pula a tela. O cartão do serviço mostra a
duração no lugar de "1 barbeiro" (`pages/agendar.astro:281-284`): era a tela do barbeiro que a
mostrava. Na tela do horário, o "Voltar" vira "Alterar serviço", e o do topo volta ao serviço.

De carona, um defeito do mesmo "Voltar", que não estava registrado: no combo, o do topo apagava
o serviço do combo, e a tela respondia *"Este combo não está mais disponível"* — visto no build
anterior. Um lugar só limpa o serviço agora, e não no combo (`pages/agendar.astro:141`).

Guarda: `tests/agendar-primeiro-minuto.test.ts` — a regra dos passos como função, e o fonte da
página usando a regra em vez de reescrevê-la (o script da página não roda no vitest). Na tela,
conferido num navegador contra o build (`ESTADO-ATUAL.md` §8, 09/10).

### 2.3 ✅ `[TÉCNICO]` Site do produto sem controle de versão — RESOLVIDO em 06/09/2026

Era: `C:\DEV\produto` tinha `.gitignore` mas **não era repositório git**, e a página de
vendas, o onboarding, a caixa de envios e a autenticação estavam sem histórico.

Resolvido pela unificação: o site do produto virou `apps/vendas/` dentro do monorepo, que
é versionado. Ver `MONOREPO.md`.

⚠️ **`C:\DEV\produto` ainda existe como rede** e deve ser renomeado para
`_produto-ANTIGO` assim que `ESTADO-ATUAL.md` §9.1 passar. O risco não é perder
arquivo — é abrir a pasta velha por hábito e trabalhar uma hora no lugar errado. Já
aconteceu em 06/09.

### 2.4 ✅ `[TÉCNICO]` Restos do porte para Postgres — RESOLVIDOS em 10/09/2026

Achados enquanto eu procurava o que mais tinha ficado amarrado ao SQLite depois do
fuso. **Nenhum chegou a produção** — a versão Postgres ainda não subiu. Todos tinham a
mesma assinatura: passam na suíte inteira, sobem no container sem erro, e só aparecem
depois do deploy.

**A pasta das fotos.** `src/lib/uploads.ts` derivava a raiz de
`dirname(DATABASE_PATH)`. Com SQLite dava `/data/uploads`, dentro do volume — certo por
acidente. O porte trocou a variável por `DATABASE_URL`, e sem ela a raiz virava
`data/uploads`, **relativa**: no container, `/app/data/uploads`, dentro da camada da
imagem. O logo, a capa e as fotos de produto parariam de ser servidos (404 em imagem
não derruba página, só deixa o site feio) e cada foto nova sumiria no deploy seguinte.
A raiz agora não depende de variável de banco nenhuma, e o padrão de produção aponta
para onde os arquivos do Bayron já estão — nada precisa ser movido.

**O backup.** `pg_dump` **não vem** na imagem `node:22-alpine`, e `scripts/backup.mjs` é
um wrapper dele. O app subiria normalmente e todo backup falharia: container rodando,
barbearia atendendo, e a primeira notícia de que não existe backup chegando no dia em
que alguém precisa restaurar. O `Dockerfile` passa a instalar `postgresql16-client`, e o
boot confere e avisa em banner se o binário não estiver lá — sem derrubar o boot, porque
barbearia fora do ar é pior que barbearia sem o backup de hoje.

**Os comandos.** `npm run db:seed` apontava para `scripts/seed.mjs`, apagado no porte.
`db:migrate` rodava `drizzle-kit migrate`, que depende do journal que este projeto
apagou. E `db:push` continuava lá: ele compara o `schema.ts` com o banco e **aplica o
`ALTER` na hora**, sem migration, sem revisão e sem registro — num banco de cliente, uma
mudança de schema que ninguém escreveu e ninguém pode reler depois. Agora `db:migrate`
roda o migrador de verdade, entraram `db:provisionar` e `db:seed-bayron`, e `db:push` /
`db:generate` recusam com explicação. Comando que continua no `package.json` vai ser
rodado um dia, nem que seja por autocompletar.

`tests/uploads.test.ts` e `tests/deploy.test.ts` (11 casos) leem o código, o `Dockerfile`
e o `package.json` e travam tudo isso. Verificado que falham com cada defeito de volta.

⚠️ **O que este item deixou aberto:** ver §3.7 — o backup cobre o banco e **não cobre as
fotos**.

### 2.5 ✅ `[TÉCNICO]` A carga do Bayron não tinha ferramenta nem ensaio — FEITA em 11/09/2026

A ordem obrigatória (`--ate=0000` → carga → resto) estava escrita em três documentos
e o passo do meio era **só uma frase**. Não existia script que carregasse os dados: a
operação de maior risco do projeto — e a única sem volta — era a que não tinha nem
código nem ensaio.

**`scripts/carregar-sqlite.mjs`.** Copia as 12 tabelas na ordem das chaves estrangeiras,
numa transação só, **preservando os ids** (o link de gerenciar agendamento aponta para
uma linha por id e já está no WhatsApp dos clientes — renumerar faria cada link antigo
abrir o agendamento de outra pessoa), converte `active` de 0/1 para boolean e adianta as
sequences. Sem esse último passo a barbearia migra bem e quebra no primeiro cliente que
tenta marcar horário, porque o `INSERT` tenta o id 1.

Usa `node:sqlite`, embutido no Node 22, em vez de trazer o `better-sqlite3` de volta:
módulo nativo para compilar no Windows e na imagem, por uma ferramenta que roda uma vez
na vida de cada barbearia.

**Quatro recusas**, porque quem roda isto está com o sistema parado e o dono esperando:
tabelas ausentes, destino não vazio (carga repetida duplica o histórico), `tenant_id` já
existente (ordem trocada) e vazio na origem onde o destino exige valor — esta última
lista tabela, coluna e quantidade **de uma vez**, em vez de deixar descobrir uma por
tentativa.

**O ensaio, com os 820 registros reais.** Auditoria antes: zero chave estrangeira órfã,
`integrity_check` ok, nenhum NULL nas 93 colunas que o Postgres exige preenchidas, e
todas as colunas do SQLite com destino no schema novo. Depois: 617 agendamentos, 88
itens, 60 vínculos, 24 horários, 20 serviços e 3 barbeiros, contagem conferindo nas 12
tabelas; a `0001` encontrou os dados e distribuiu o `tenant_id` (**zero** linha sem
tenant); o próximo agendamento recebeu o id 618; o app subiu contra o banco carregado
servindo o site e as três APIs; e o backup do banco já migrado restaurou com 13 de 13
tabelas idênticas.

`tests/carga-sqlite.test.ts` (8 casos) roda a carga de verdade contra um Postgres de
verdade, com o SQLite montado na hora a partir do catálogo — coluna nova numa migration
entra na fixture sozinha, em vez de envelhecer numa lista escrita à mão.

⚠️ **O ensaio foi com a cópia local, não com o banco de produção.** É o mesmo schema e
o mesmo volume de dados, mas o banco do VPS tem os agendamentos das últimas semanas e
pode ter linha que a cópia não tem. A carga de verdade continua sendo uma operação de
uma vez só — o que mudou é que agora ela tem ferramenta, recusas e um ensaio que passou.

⚠️ **Dois achados de DADOS, que a carga não corrige** — ver §2.6.

### 2.6 ✅ `[TÉCNICO]` O telefone de contato da barbearia é um número falso — SEM OBJETO no produto desde 28/10/2026

> ✏️ **05/11/2026 (revisão de 05/11):** este 🔴 dizia que travava a primeira venda. Não trava mais: o número
> mora no banco do **Bayron**, que não vai ser migrado — decisão sua em 28/10, o banco dele é fictício (§0). O
> produto não tem o número: toda barbearia nova grava o WhatsApp que o dono digita no cadastro, com o 55
> (§2.25). Se ele vale em algum lugar, é no site antigo do Bayron, no outro repositório. O texto abaixo é o
> registro de antes.

⚠️ **Correção de 11/09/2026: a primeira versão desta seção dizia "encontrado em
11/09". Estava errado, e o erro importa.** Este número já estava registrado em
`PLANO-PRODUTIZACAO.md` §9 desde **27/08/2026**, como primeiro item da lista
"pendências que bloqueiam a primeira venda". Ele não é novo — ele **mudou de esconderijo**:
era constante de código, e o trabalho de multi-tenant o copiou para dentro do banco.

`settings.whatsapp_number` é **`15551547238`**, exibido como `+1 (555) 154-7238`. É um
número de área fictícia norte-americana — o `555` é o prefixo que Hollywood usa
justamente para não existir. **O número real está no README — e estava no comentário do
`src/config.ts`, até a constante sair em 09/10/2026. O número fica fora deste documento, que é público.**

O valor morava em dois lugares, e só um deles importa:

| Onde | Estado |
|---|---|
| `settings.whatsapp_number`, no banco | **É o que o site usa** — `Layout.astro` e `lib/settings.ts` leem daí |
| ~~`src/config.ts`, `WHATSAPP_NUMBER`~~ | Sobra morta, que ninguém importava — removida em 09/10/2026 (`PENDENCIAS-ABERTAS.md` §4.7) |

Corrigir o `config.ts` **não consertava nada** — é a linha do banco que aparece no site. E
essa linha, em produção, ainda não foi conferida.

Duas consequências, se o banco de produção tiver o mesmo valor:

1. **O botão de WhatsApp do site não leva a lugar nenhum.** Todo cliente que clica em
   "fale conosco" abre uma conversa com um número inexistente. No site de uma barbearia,
   esse botão é metade do funil.
2. **O número sai publicado no `schema.org`** (`Layout.astro:73`, `"telephone"`), que é
   o que o Google lê para montar o cartão do negócio na busca.

Não é defeito de código: é o conteúdo do campo. Ou a produção tem o mesmo valor e está
perdendo contato há meses, ou só a cópia local está assim — e aí a cópia local não serve
como fonte fiel para ensaiar migração.

**Conferir no banco de produção antes de qualquer outra coisa.** É o item mais barato de
verificar e o mais caro de descobrir tarde.

⚠️ Junto com ele: os **três barbeiros estão sem telefone** (`barbers.phone` vazio nos
três), o que já estava registrado em §1.5 e o ensaio confirmou. No dia do segundo
cliente eles perdem o acesso ao painel.

### 2.7 ✅ `[TÉCNICO]` As fotos de produto de todas as barbearias na mesma pasta — RESOLVIDO em 24/09/2026

**A pasta:** `pastaDeProduto(tenant)` (`lib/uploads.ts`), com a mesma regra de
`pastaDeMidia()`: a barbearia 1 continua em `UPLOAD_ROOT/products`, onde as fotos dela já
estão e para onde o banco dela aponta; as outras gravam em `UPLOAD_ROOT/<slug>/products`.
Gravar, apagar e servir passam pela mesma função — a remoção que estava duplicada em
`api/admin/products/[id].ts` e `api/admin/combos/[id].ts` virou `apagarFotoProduto()`.

**A rota:** `api/products/image/[name].ts` serve da pasta da barbearia que o middleware
resolveu (`tenantResolvido()`), nunca de um nome solto numa pasta comum. Sem barbearia, 404.

**Junto, o mesmo defeito na mídia da marca:** `api/media/[...path].ts` olhava só o endereço
(`tenantDoHost`), e o painel mora num endereço central, que não é de barbearia nenhuma — a
prévia da logo e da capa em `/admin/configuracoes` dava 404 para todo mundo. Passou a usar
`tenantResolvido()`: a sessão no painel, o endereço no site.

Coberto por `tests/fotos-por-barbearia.test.ts` (7 casos, 5 mutações verificadas).

⚠️ **Foto de produto de barbearia que não é a 1, enviada antes disto, ficou na pasta comum**
e passa a dar 404. Só em desenvolvimento — em produção existe só o Bayron. Reenvie pelo
painel.

<details><summary>O defeito, como estava</summary>

Encontrado em 11/09/2026, conferindo rota por rota no passo 6.

A mídia da marca (logo, capa, favicon, galeria) já é separada por barbearia:
`pastaDeMidia()` monta `UPLOAD_ROOT/<slug>/<tipo>`. **As fotos de produto não.**
`PRODUCT_UPLOAD_DIR` é `UPLOAD_ROOT/products`, uma pasta só, e os três lugares que
mexem nela — `saveProductImage()`, a remoção em `api/admin/products/[id].ts` e
`api/admin/combos/[id].ts`, e a rota `api/products/image/[name].ts` — usam essa pasta
direto, sem tenant.

**Não é vazamento hoje, e é por acidente:** o nome do arquivo é aleatório, e o que liga
um produto à sua foto é a linha do banco, que já está escopada por tenant e sob RLS.
Ninguém adivinha o nome do arquivo do vizinho.

O que incomoda é a rota `api/products/image/[name].ts`: ela serve **qualquer nome** da
pasta compartilhada, sem perguntar de quem é o endereço. É a única rota pública que ficou
fora da guarda do passo 6, e está na lista de exceções de `tests/host-tenant.test.ts` com
esta seção como motivo.

Correção: `PRODUCT_UPLOAD_DIR` vira função de tenant, como `pastaDeMidia()`, e a rota
passa a servir da pasta do host. ⚠️ **As fotos que já existem estão na pasta antiga** —
mudar exige mover os arquivos do Bayron ou manter a queda para o caminho legado, do mesmo
jeito que `pastaDeMidia()` faz.

</details>

### 2.8 ✅ `[TÉCNICO]` O backup entregava o banco inteiro — RESOLVIDO em 22/09/2026

Encontrado na auditoria de 15/09/2026, consertado na onda 0.

**O que mudou:** a trava deixou de perguntar QUEM pede e passou a perguntar o que o arquivo
contém — `SELECT COUNT(*) FROM tenants`, e 501 quando não é exatamente uma. A condição é
consultada no banco, e não no cache de tenants, porque um cache velho em outro processo
diria "uma" depois de a segunda já existir. O nome do arquivo também passou a usar a data no
fuso da barbearia. Guarda em `tests/backup-rota.test.ts`, que verifica o 501 usando o cookie
da **barbearia 1** — exatamente a que a trava antiga deixava passar.

⚠️ **A parte grande continua aberta:** enquanto o download existir, ele é `pg_dump` do banco
todo. A versão multi-tenant precisa exportar só as linhas do tenant (COPY com WHERE). Até
lá, o dono perde o botão no dia em que a segunda barbearia nascer — de propósito.

<details><summary>O defeito, como estava</summary>

`api/admin/backup.ts:92` recusa a rota para quem não é `TENANT_UNICO`:

```ts
if (tenant.id !== TENANT_UNICO.id) return json({ ... }, 501);
```

`TENANT_UNICO.id` é **1**, e 1 é a barbearia de backfill — o Bayron, o único cliente em
produção. **Quem não cai no 501 é justamente ele.** O que passa chama `pg_dump` com a
credencial de dono das tabelas, que **ignora o RLS**, sem `--table` e sem `WHERE`.

⚠️ No dia em que a segunda barbearia entrar, o dono do Bayron clica em "baixar backup" e
recebe nome, telefone e data de nascimento dos clientes de **todas** as barbearias, mais o
hash de senha dos donos delas.

O comentário no próprio arquivo chama isso de "a pior falha de isolamento possível no
produto" e descreve a guarda como se ela fechasse o caso. Ela fecha o caso que não acontece.

**Correção imediata:** 501 para todos enquanto o banco for compartilhado. **Depois:**
exportar só as linhas do tenant, sem `pg_dump`.

</details>

### 2.9 ✅ `[TÉCNICO]` A mídia da marca gravava sem saber de qual barbearia era — RESOLVIDO em 22/09/2026

**O que mudou:** `salvarMidiaMarca()` passou a receber o tenant e a montar o caminho com
`pastaDeMidia()` e o endereço com `urlDeMidia()` — as mesmas funções que a leitura já usava.
A rota de upload passa o tenant que ela já tinha resolvido.

**A regra que fica:** um caminho de arquivo tem **uma** função que o monta, usada pela
escrita e pela leitura. Havendo duas, elas divergem — é questão de quando, não de se.

Guarda em `tests/uploads.test.ts` — e ela **não nasceu junto com o conserto**, como a regra
da casa manda. Foi escrita em 24/09, quando a verificação por mutação mostrou que, com o
caminho legado de volta, a suíte inteira continuava verde. Confere as duas metades: a pasta
no disco e o endereço devolvido, para barbearia nova e para a de id 1, que fica no legado.

⚠️ **Continua aberto o §2.7** (foto de produto), que é a mesma classe de defeito no mesmo
arquivo. Não entrou junto de propósito: a leitura de imagem de produto não passa por
`/api/media/`, então mexer na escrita sem entender o outro caminho quebraria as imagens que
já existem.

<details><summary>O defeito, como estava</summary>

`lib/uploads.ts:139` — `salvarMidiaMarca(file, tipo)` **não recebe tenant**. Grava em
`join(UPLOAD_ROOT, tipo)` (`:149`) e devolve `/api/media/${tipo}/...` (`:169`), o formato
legado sem slug. A leitura usa `pastaDeMidia(tipo, tenant)`, que para `tenant.id !== 1` é
`UPLOAD_ROOT/<slug>/<tipo>`.

**As duas metades do mesmo caminho discordam.** Consequências:

- Logo, capa, og e favicon de **toda barbearia nova dão 404 no site dela**. O site nasce sem
  imagem e o dono não tem como consertar pelo painel.
- Os arquivos ficam na pasta da barbearia 1 — a fronteira de armazenamento entre clientes
  não existe. Conteúdo público, então o dano é baixo; a ausência de fronteira não.

</details>

### 2.10 ✅ `[TÉCNICO]` A última hora do expediente era sempre recusada — RESOLVIDO em 22/09/2026

**O que mudou:** `const dateStr = formatInTimeZone(startsAt, TZ, 'yyyy-MM-dd')`. Uma linha,
como estava previsto.

Duas guardas, porque a suspeita de que isto volte é alta: `tests/bookAppointment.test.ts`
ganhou um expediente noturno (18:00–22:00) e agenda às 21:00 — o caso falha com o código
anterior; e `tests/data-do-fuso.test.ts` reprova qualquer ocorrência nova de
`toISOString().slice(0, 10)` fora de uma lista de dois usos conferidos.

⚠️ A lista existe porque o padrão nem sempre está errado: sobre um instante, está; sobre um
`Date.UTC(y, m, d, 12)` montado a partir de data já local, é aritmética de calendário e está
certo. Expressão regular nenhuma separa os dois — por isso a decisão é de quem lê.

<details><summary>O defeito, como estava</summary>

`lib/bookAppointment.ts:156`:

```ts
const dateStr = startsAt.toISOString().slice(0, 10);   // data em UTC, não local
```

`startsAt` é instante UTC, então `toISOString()` devolve a data **em UTC**. Reproduzido:

| Cidade | Cliente escolhe | Código lê o dia |
|---|---|---|
| Fortaleza/Mossoró (UTC-3) | terça, 21:00 | quarta — errado |
| Manaus (UTC-4) | terça, 20:00 | quarta — errado |
| Rio Branco (UTC-5) | terça, 19:00 | quarta — errado |

Com o dia errado ele busca o expediente do dia errado e monta a janela no dia errado; o
horário fica sempre antes da abertura.

⚠️ **O `/api/slots` OFERECE esse horário** — ele faz a conversão certa com `fromZonedTime`.
Só a criação erra. O cliente escolhe o último horário do dia, preenche tudo, clica em
confirmar e recebe **"Horário fora do expediente"**, sem log. Ele conclui que o site quebrou.

Os dois caminhos de **reagendamento** fazem certo (`formatInTimeZone`), o que mostra que
é descuido e não decisão. **Uma linha conserta.**

</details>

### 2.11 ✅ `[TÉCNICO]` Três horas somadas à mão — RESOLVIDO em 27/09/2026

Eram seis lugares, cinco deles no navegador — todos certos em Fortaleza por coincidência, e
errados em qualquer barbearia fora do UTC−3. Os três da agenda do dia saíram primeiro (o
bloco recolhido abaixo); os outros três, no mesmo dia, à noite:

| Onde | A conta | O que fazia em Manaus (UTC−4) | Agora |
|---|---|---|---|
| Bloqueio de horário (`admin/bloqueios.astro:211`, na época) | `Date.UTC(y, mo - 1, d, h + 3, min)` | o almoço das 12:00–13:00 gravava 11:00–12:00, e o site vendia o meio-dia com o barbeiro almoçando | `fromZonedTime` com o fuso da barbearia (`admin/bloqueios.astro:226-228`), que desce pelos dados da página (`admin/bloqueios.astro:71` e `admin/bloqueios.astro:205`) |
| Ocupação por faixa (`lib/occupancy.ts:63`, na época) | `utcOffsetMin ?? -180` — e nenhum chamador informava | a manhã (09:00–13:00) era medida uma hora antes: a ocupação do mês no relatório e a faixa ociosa que a agenda sugere para promoção saíam de outro horário | recebe a zona, não o offset, e converte cada horário por `fromZonedTime` (`lib/occupancy.ts:59` e `lib/occupancy.ts:73-87`) |
| O calendário do cliente, no agendamento (`agendar.astro:329`, na época) | `Date.now() - 3 * 60 * 60 * 1000` | das 23:00 à meia-noite, o calendário começava no dia seguinte — com o rótulo "Hoje" | a data de hoje no fuso da barbearia, pelo `Intl` do navegador (`agendar.astro:340-346`), com o fuso no `data-tz` do wizard (`agendar.astro:62`) |

O do bloqueio não era trocar uma linha: o script daquela tela era `define:vars`, que o Astro
entrega sem empacotar — sem `import`, sem `lib/timezone.ts`. Virou script processado, como o
da agenda do dia.

**A guarda passou a pegar a conta.** `tests/timezone-unico.test.ts:156` reprova, em todo `.ts`
e `.astro` de `src/` — scripts de página inclusive, comentários não —, a hora mais ou menos 3,
o `Date.UTC` com ± 3, o `utcOffsetMin` e o `-180`, as três horas em milissegundos e o
`getTimezoneOffset()`. O controle: rodada sobre a árvore de 27/09 de manhã, ela aponta os
seis lugares, cada um na linha certa; e não confunde a classe `h-3.5` do Tailwind nem o
`rotate-180`.

**Visto rodando**, com o servidor em `America/Manaus`: antes do conserto, o bloqueio das
12:00 às 13:00 foi gravado como 15:00–16:00 UTC — 11:00–12:00 lá — e o calendário, às 23:30
de uma segunda, abriu em *"Ter 29 · Hoje"*. Depois: 16:00–17:00 UTC, e *"Seg 28 · Hoje"*.

⚠️ **O que a guarda ainda não pega:** a classe 3 da skill `barbearia-fuso` — o dia lido no
fuso do processo com `getDay()`. O caso dela era o `PENDENCIAS-ABERTAS.md` §2.22, fechado em
09/10/2026, e o rodapé do site, em 12/10/2026 (§2.1); a classe continua sem guarda geral —
`tests/semana-do-painel.test.ts` olha o painel, e `tests/agendar-primeiro-minuto.test.ts`, o
combo e o rodapé. A data
lida em UTC com `toISOString().slice(0, 10)` tem a guarda dela (`tests/data-do-fuso.test.ts`).
E o fuso continuou um só por processo até 12/10/2026, quando passou a ser de cada barbearia (§2.1).

<details><summary>Como estava de 25/09 até a tarde de 27/09/2026</summary>

**O que sobra:** `admin/bloqueios.astro:211` (conferido em 27/09/2026):

```js
return new Date(Date.UTC(y, mo - 1, d, h + 3, min)).toISOString();
```

Fortaleza cravada no código que roda no celular do dono. Em Manaus, bloquear o almoço das
**12:00–13:00** grava **11:00–12:00** local.

⚠️ O horário das 12:00 continua sendo vendido no site. **O cliente agenda, chega, e o
barbeiro está almoçando** — o pior modo de falha de uma agenda, porque ninguém percebe até
alguém estar parado na porta.

**Não é trocar uma linha.** O script dessa tela usa `define:vars`, e o Astro entrega script
assim do jeito que está, sem empacotar: `import` não funciona dentro dele, e o
`lib/timezone.ts` não chega lá. O conserto é a conversão ir para o servidor — que já recebe a
data e a hora — ou o script sair do `define:vars`.

⚠️ **O mesmo erro fora do navegador**, achado em 27/09/2026: `lib/occupancy.ts:63` assume
`-180` quando ninguém informa o fuso, e nenhum dos dois chamadores informa
(`admin/dia/[date].astro:352` e `admin/relatorios.astro:251`). Fora do UTC−3, a ocupação sai
deslocada: a faixa ociosa que a agenda sugere para promoção (`admin/dia/[date].astro:353`) e a
ocupação do mês no relatório.

⚠️ **`tests/timezone-unico.test.ts` não pega nenhum dos dois.** Ele procura a string
`'America/...'`; a conta `h + 3` e o número `-180` passam livres. A guarda existente dá falsa
sensação de que o fuso foi centralizado — ela cobre a constante, não a conta.

**O que saiu em 27/09/2026:** os dois da agenda do dia — `admin/dia/[date].astro:1385` e
`:2018`, na época — e um quarto lugar que não estava nesta lista: o rótulo da grade de mover,
que desfazia a conta com `(h - 3 + 24) % 24` (`:2481`, na época). A conversão passou a ser
`fromZonedTime` com o fuso da barbearia (`admin/dia/[date].astro:1420-1421`), usada pela grade
de mover (`:2041`), pelo encaixe (`:2163`) e pela criação manual (`:2610-2611`); o rótulo, por
`formatInTimeZone` (`:2504`). Fora do UTC−3, o de mover era o pior: deslocava o horário em uma
hora e a API aceitava em silêncio, porque o horário deslocado também era expediente válido.
Guarda nova: `tests/grade-de-horarios.test.ts:85` reprova `h + 3` e `h - 3 + 24` — **naquele
arquivo só**.

</details>

### 2.12 ✅ `[TÉCNICO]` XSS armazenado pelo nome da barbearia — RESOLVIDO em 22/09/2026

**O que mudou:** os três lugares passaram a usar `jsonLdSeguro()` (`src/lib/jsonLd.ts`), que
escapa `<` como `\u003c` — escape válido de JSON, então quem lê recebe o texto original de
volta e o navegador nunca vê a sequência que fecharia a tag.

**Escapar na saída, e não proibir caractere na entrada**, de propósito: lista de proibidos
resolve o campo conhecido e deixa inseguro o próximo campo que alguém adicionar. E nome de
barbearia com `&` ou `<3` é legítimo.

Guarda em `tests/json-ld.test.ts`: reprova `set:html={JSON.stringify(...)}` em qualquer
`.astro` **dos dois aplicativos**, e confere que o escape volta idêntico no `JSON.parse`.

✅ Conferido de passagem: o `set:html` do CSS da cor de destaque (`Layout.astro:102`) está
seguro — `cssDoAccent()` passa cada valor por `isHex()` e cai num padrão quando não é.

<details><summary>O defeito, como estava</summary>

`layouts/Layout.astro:66`, `components/FAQ.astro:38`, `components/Testimonials.astro:48`:

```astro
<script type="application/ld+json" set:html={JSON.stringify({ "name": s.businessName, ... })} />
```

`JSON.stringify` **não escapa** `<` nem `/` — conferido rodando. Um `businessName` contendo
`</script><script>...</script>` fecha o bloco e executa. O schema de escrita
(`api/admin/settings.ts`) limita só o tamanho, não os caracteres.

Roda no navegador de **todo cliente que abrir a página**, num endereço com o seu domínio.
Com `CADASTRO_ABERTO=1` (§4.8), qualquer um de fora planta isso.

</details>

### 2.13 ✅ `[TÉCNICO]` Dois buracos de permissão dentro da mesma barbearia — RESOLVIDOS em 22/09/2026

**A busca:** barbeiro comum passou a achar só os próprios agendamentos — a mesma regra de
`calendar.ts`, de propósito, porque as duas telas mostram a mesma agenda por caminhos
diferentes. O `manage_token` continua na resposta: ele é o link que o atendente manda para o
cliente, e agora só vem junto de agendamento que o barbeiro pode ver.

Guarda em `tests/busca-permissao.test.ts`, escrita **dois dias depois** do conserto pelo
mesmo motivo do §2.9: com o filtro de papel removido, a suíte seguia 269 de 269. Ela roda a
rota fora de `comTenant`, na conexão de dono, para testar a parede da aplicação e não a do
banco — e confere que o barbeiro não recebe o link de cancelamento do colega.

**A sessão:** `getSession()` passou a reconsultar a linha do barbeiro a cada requisição, e o
`role` do banco vence o do cookie. Demitir corta o acesso na requisição seguinte; rebaixar
tem efeito sem derrubar a sessão. É uma consulta por chave primária — preferida a um cache
com TTL, porque o atraso de um cache aqui é exatamente o que estava sendo consertado.

A consulta filtra por `tenant_id` além do `id`: este caminho roda **antes** de `comTenant`,
na conexão de dono, que enxerga todas as barbearias — sem o filtro, um cookie com
`barberId` de uma barbearia e `tenantId` de outra passaria.

Quatro casos novos em `tests/sessao-tenant.test.ts`, todos vermelhos com a versão anterior.

✅ **Trocar a senha derruba as sessões abertas — desde 09/10/2026.** O cookie passou a levar
quando foi emitido, e a troca grava `barbers.senha_trocada_em` (migration 0008): a sessão
emitida antes da troca deixa de valer na requisição seguinte
(`apps/barbearia/src/lib/session.ts`). Vale pelos três caminhos — o link do e-mail, a tela da
equipe e o `scripts/set-admin-password.mjs`. Quem troca a própria senha pela tela da equipe
recebe uma sessão nova na mesma resposta, e os outros aparelhos caem. Cookie de antes desta
versão vale até a primeira troca. *Como estava:* a reconsulta cobria demissão e
rebaixamento, não revogação por senha.

<details><summary>Os defeitos, como estavam</summary>

**A busca não confere papel.** `api/admin/appointments/search.ts:59` tem só
`if (!session)`. Todas as outras rotas de agendamento fazem
`if (session.role !== 'admin' && appt.barberId !== session.barberId) return 403`. E ela
devolve o `manage_token` de cada agendamento (`:84`).

Um barbeiro comum digita duas letras em `/admin/buscar` e recebe nome, telefone e o link
`/a/<token>` dos clientes dos colegas — e com esse link cancela horário alheio, com o
registro gravado como `cancelledBy: 'customer'`, **como se o próprio cliente tivesse
desmarcado**.

**A sessão nunca reconsulta o barbeiro.** `lib/session.ts:52` revalida o *tenant*, mas o
`role` e o `active` viajam lacrados no cookie com TTL de **30 dias**. Desmarcar "ativo" de
um demitido, ou rebaixar um admin, **não faz efeito**. Trocar a senha também não derruba
sessão nenhuma.

</details>

### 2.14 ✅ `[TÉCNICO]` Duas transações sem `await` — RESOLVIDO em 22/09/2026

**O que mudou:** `await` nas duas. A variante que devolve a promessa (`return db.transaction`,
em `lib/reagendar.ts`) foi conferida e está certa — quem chama espera.

Guarda em `tests/transacoes-awaited.test.ts`: lê o código-fonte e reprova qualquer
`.transaction(` que não seja `await`ada nem devolvida. Não precisa de banco, então roda no
`npm test` de qualquer máquina — que é onde um guarda-corpo tem que rodar.

<details><summary>O defeito, como estava</summary>

`api/admin/appointments/[id]/complete.ts:63` e `api/admin/reservations/[id].ts:45` chamam
`db.transaction(...)` **sem `await`** e respondem 200 em seguida.

É pior que promessa solta comum: o `src/middleware.ts` lê o corpo da resposta e, no
`finally` de `comTenant`, roda `RESET ROLE` e devolve a conexão ao pool — **a mesma conexão
em que a transação ainda está aberta**.

O barbeiro aperta **Concluir** com os extras da comanda, vê sucesso, e o atendimento
continua confirmado — ou fica concluído sem os extras. Na reserva: produto marcado como
retirado e **não faturado**. As outras rotas do mesmo diretório usam `await`; são só estas
duas.

</details>

### 2.15 ✅ `[TÉCNICO]` Editar o nome de um serviço apaga os centavos do preço — RESOLVIDO em 27/09/2026

**O que mudou:** preço passou a ter uma função só para aparecer e uma só para ser lido do
campo, as duas em `lib/dinheiro.ts`.

- `reais(centavos)` (`lib/dinheiro.ts:16`) mostra **R$ 39,90** quando há centavos e **R$ 40**
  quando não há, como o site sempre mostrou. Passam por ela o site
  (`components/Services.astro`), o agendamento (`agendar.astro`), a confirmação
  (`a/[token].astro:73-75`), a área do cliente (`cliente/index.astro:104`) e o painel — início,
  reservas, agenda do dia, relatórios e a lista de agendamentos
  (`api/admin/appointments/index.ts:82`).
- `centavosDoCampo(valor)` (`lib/dinheiro.ts:33`) aceita *"39,90"*, *"39.90"* e *"40"*; o que
  não é número vira `NaN`, e quem chama decide a mensagem. A tela de serviços mostra `39.90` no
  campo (`admin/servicos.astro:52`), com passo de centavo no de criar e no de editar (`:98`,
  `:232`), e salvar e criar passam por ela (`:386`, `:429`).

Guarda: `tests/dinheiro.test.ts` — os casos das duas funções e uma varredura que reprova, em
todo `.astro` e `.ts` do app, os quatro jeitos de arredondar que existiam (`toFixed(0)`,
`Math.round(c / 100)`, `maximumFractionDigits: 0` e `parseInt(…) * 100`), com um caso de
controle provando que os quatro pegam as linhas antigas. Fica de fora `lib/combo.ts`, que
calcula o desconto em centavos — é conta, não exibição.

**Visto ao vivo em 27/09/2026**, na máquina do dono: o "Corte + barba" de R$ 39,90 aparecia
**R$ 40** no site, no agendamento, na confirmação e na agenda do dia — o arredondamento não era
só do site, como esta seção dizia. Depois do conserto, conferido com o build de produção num
navegador: R$ 39,90 nas quatro telas, renomear o serviço manteve os 3990 centavos, e um serviço
novo de 29,90 gravou 2990.

<details><summary>O defeito, como estava</summary>

`admin/servicos.astro:50`, `:231`, `:383` (linhas conferidas em 25/09/2026):

```ts
priceNum: Math.floor(r.priceCents / 100),                    // 3990 -> 39
<input type="number" step="1" value={svc.priceNum} />
priceCents: parseInt(priceEl.value, 10) * 100                // 39 -> 3900
```

Serviço de **R$ 39,90** aparece como `39`. O dono entra para corrigir só o nome, salva, e o
preço vira **R$ 39,00** — sem aviso. E é impossível cadastrar centavos por essa tela.

Os produtos fazem certo (`api/admin/products/index.ts:53-57`, com `parseFloat` e
`Math.round`), o que mostra que aqui foi descuido.

**E o site arredonda por conta própria** (conferido em 25/09/2026):
`components/Services.astro:32` mostra `R$ ${Math.round(c / 100)}` — o serviço de R$ 39,90
aparece como **R$ 40**. O site anuncia um preço que não é o cobrado.

</details>

### 2.16 ✅ `[TÉCNICO]` O desconto do combo vale em qualquer dia da semana — RESOLVIDO em 09/10/2026

Era: `api/appointments/index.ts` resolvia o combo conferindo o `id`, o `active` e a barbearia,
e não o bitmask `weekdays` (`db/schema.ts`) — justamente o que define em que dias o combo existe.
O "Combo de segunda, 20% OFF" valia numa sexta para quem tivesse o link, sobre o serviço e o
produto, e entrava no relatório como receita normal.

**A decisão que a correção exigia — qual dia conta:** o do **horário marcado**, na barbearia.
"Combo de segunda" é desconto para encher a segunda: quem abre o link numa sexta pode marcar
para segunda, e não para sexta. *Rejeitado: o dia em que o cliente agenda* — deixaria quem abre
o link na segunda marcar com desconto para a sexta cheia. ⚠️ **Tomada na implementação, em
09/10/2026, sem você.** Se a intenção é a outra, a troca está numa linha: a data que
`api/appointments/index.ts:118` confere passa a ser a de hoje, e não a do horário.

**Feito, nas três pontas, com uma regra só** — `comboValeNaData()` (`lib/combo.ts:34`):

- **O servidor recusa** o horário fora dos dias do combo (`api/appointments/index.ts:118`),
  com o dia lido no fuso da barbearia: segunda 21h30 em Fortaleza já é terça em UTC, e vale.
  Combo sem dia nenhum marcado não vale em dia nenhum.
- **O calendário do `/agendar`** só abre os dias do combo (`pages/agendar.astro:477-479`), e o
  resumo diz quais são — *"Dias do combo: segunda"*. Quando nenhum dia dos próximos 30 abre —
  combo de domingo numa barbearia que não abre no domingo —, a tela diz isso, em vez de pedir
  que se escolha um dia (`pages/agendar.astro:498`).
- **A seção do combo na página inicial** acha o dia de hoje no fuso da barbearia
  (`components/ComboBoris.astro:31-36`). Era `new Date().getDay()`, o relógio de quem abre o
  site: com o navegador num fuso em que já era sábado, o combo da sexta sumia — visto no build
  anterior.

Guarda: `tests/combo-do-dia.test.ts`, contra o banco — terça recusada sem gravar nada, segunda
aceita com o desconto no serviço e no produto, os dois lados da virada do dia em UTC e o combo
sem dia. E `tests/agendar-primeiro-minuto.test.ts`, para a regra e para as duas telas.

### 2.17 ✅ `[TÉCNICO]` O guarda de escopo por tenant era cego para metade das rotas — RESOLVIDO em 22/09/2026

**O guarda:** `\bSELECT\s` no lugar de `SELECT ` (e o mesmo para INSERT/UPDATE/DELETE), e o
glob passou a varrer `src/lib/**` e `src/db/**` além de `src/pages/**`.

**E as quatro que ele não via foram escopadas de verdade**, que é o trabalho que o guarda
escondia: `appointments/search.ts`, `appointments/calendar.ts`, `lib/slots.ts` (cinco
consultas) e `lib/reagendar.ts` (três, incluindo os dois UPDATE).

O número passou de "54 de 54" para **64 de 64**, e o piso do teste subiu junto. O 54 nunca
foi falso — era o do recorte, não o do sistema.

**A lição registrada no próprio teste:** guarda que varre um recorte mede o recorte, e **não
fica vermelho quando o recorte encolhe**. Todo guarda por texto precisa de um caso de
controle — um arquivo que ele tem que pegar.

<details><summary>O defeito, como estava</summary>

`tests/escopo-rotas.test.ts:56` detecta consulta com o padrão `SELECT ` — **com espaço**.
Rota cujo SQL quebra a linha depois do `SELECT` não casa, `tocaBanco` dá `false` e ela fica
invisível. Conferido: `api/admin/appointments/search.ts` e `.../calendar.ts` são invisíveis
ao teste.

E o glob varre só `src/pages/**` — nunca `src/lib/`, onde estão `slots.ts` e `reagendar.ts`,
ambos sem uma única menção a tenant.

⚠️ **Não é vazamento hoje** — o middleware embrulha tudo em `comTenant()` e o RLS filtra. Mas
a camada de aplicação sumiu nesses pontos e o guarda-corpo não avisa: **o produto tem uma
parede onde os documentos afirmam ter duas**, e a afirmação de "54 de 54 rotas escopadas"
mede menos do que diz.

</details>

### 2.18 ✅ `[TÉCNICO]` O guarda de escopo olhava o arquivo, não a consulta — RESOLVIDO em 25/09/2026

**O guarda novo:** `tests/escopo-rotas.test.ts` passou a olhar **cada consulta** do Drizzle
(`.from()`, `.update()`, `.delete()`) a tabela com `tenant_id` — e não mais só se o arquivo
menciona `tenant.id` em algum lugar. As duas exceções, o login achando o barbeiro pelo
telefone como dono, estão escritas no próprio teste, com o motivo.

**E as doze consultas que ele achou foram escopadas:** as listas de produtos, combos,
reservas e barbeiros nas telas do painel; o mapa de nomes da agenda do dia; o barbeiro
logado em `/admin/configuracoes`; a próxima posição de produto e de combo; e o ramo do dono
em serviços e bloqueios, na tela e na API. Nesses quatro últimos, o filtro da barbearia saiu
de dentro do ramo por papel — `and(eq(x.tenantId, tenant.id), papel === 'admin' ? undefined : …)` —
para nenhum ramo conseguir esquecê-lo.

**Uma delas era defeito de verdade, não só parede faltando.** `api/admin/barbers/index.ts`
conferia o telefone "em todas as barbearias, de propósito" — só que, sob o RLS, a consulta
enxergava apenas a própria. Telefone já usado em outra barbearia passava pela conferência,
batia no índice único e voltava como 500, "Erro ao criar barbeiro", sem o motivo. Agora quem
responde é o índice, com 409 e a mensagem certa (`tests/telefone-unico.test.ts`).

⚠️ **Nenhuma das doze vazava** — o RLS segurava todas. Mas "66 arquivos tocam o banco, 66
filtram" era verdade e enganava: quase toda tela menciona `tenant.id` na primeira consulta,
a que confere o barbeiro logado, e a segunda — a que lista o conteúdo da tela — podia não
filtrar nada. O limite do guarda novo está escrito nele: pega **omissão**, não filtro errado.

### 2.19 ✅ `[TÉCNICO]` Toda transação dentro de uma requisição estourava — inclusive o agendamento — RESOLVIDO em 25/09/2026

`comTenant()` (`src/db/index.ts`) reserva uma conexão do pool para a requisição e a entrega
ao Drizzle. A conexão reservada do postgres.js **não tem `begin()`**, e a transação do
Drizzle é, por dentro, `client.begin(...)`. Toda transação dentro de uma requisição com
barbearia estourava `this.client.begin is not a function`. São seis: **o agendamento pelo
site**, o reagendamento, concluir atendimento, retirar reserva, salvar expediente e criar
barbeiro.

**Depois da migração para Postgres, o site do Bayron deixaria de aceitar agendamento.** O
roteiro pegaria no §5 — "um agendamento novo, feito pelo site" — com o site já no ar
(`ROTEIRO-MIGRACAO-PRODUCAO.md` §0.1).

Por que a suíte não via: os testes chamavam as rotas **fora** de `comTenant`, onde `db` é o
pool do dono, que tem `begin()`. Achado por acaso, rodando uma rota como em produção.

**O conserto:** `ensinarTransacao()` dá à conexão reservada um `begin()` que abre a
transação nela mesma — onde estão o papel restrito e a barbearia. Abrir em outra conexão do
pool seria rodar como dono, sem RLS. Transação dentro de transação vira `SAVEPOINT`; duas ao
mesmo tempo na mesma requisição são recusadas com o motivo, em vez de se intercalarem.

Coberto por `tests/transacao-na-requisicao.test.ts` (7 casos, todos dentro de `comTenant`)
e por um caso novo em `tests/bookAppointment.test.ts`, que agenda do jeito que roda em
produção. Conferido ao vivo em 25/09/2026 com o build de produção: agendamento pelo site de
uma barbearia recém-cadastrada, resposta 201.

### 2.20 ✅ `[TÉCNICO]` A agenda do dia não respondia a clique nenhum — RESOLVIDO em 25/09/2026

`admin/dia/[date].astro` recebia o fuso por `<script define:vars={{ TZ }}>`. **`define:vars`
implica `is:inline`**: o Astro para de processar o bloco — e esse bloco tinha `import` e era
TypeScript. O navegador recusava o bloco **inteiro** ("Cannot use import statement outside a
module"): calendário, WhatsApp, comanda, venda de produto, concluir atendimento — nada
respondia, na tela que o barbeiro mais abre.

Conferido na branch `monorepo`; a `main` não foi olhada. Achado abrindo a tela no navegador,
em 25/09; nenhum teste abria. O fuso passou a descer pelos dados da página
(`clientData.tz`), e `tests/scripts-inline.test.ts` reprova `import` e sintaxe de TypeScript
em qualquer script inline.

⚠️ A regra 2 da skill `barbearia-fuso` mandava exatamente isto: *"o fuso desce por
`define:vars`"*. Serve para script sem `import` e escrito em JavaScript puro — e só.

### 2.21 ✅ `[TÉCNICO]` Foto de celular saía deitada e com o GPS de quem tirou — RESOLVIDO em 25/09/2026

Duas coisas que o arquivo do celular traz, achadas desenhando a galeria:

1. **A rotação em etiqueta.** Celular em pé grava os pixels deitados e uma etiqueta EXIF
   dizendo "gire 90°". O navegador obedece a etiqueta no arquivo original, mas as variantes
   WebP saíam do sharp sem ela — e é a variante que o srcset serve. Toda foto tirada em pé
   aparecia **de lado**. Reproduzido com sharp 0.34.5: 1600×1200 com orientação 6 virava um
   WebP de 640×480.
2. **O GPS.** O original era gravado byte a byte e servido em endereço público (o `src` da
   imagem): qualquer visitante lia onde a foto foi tirada. Foto tirada em casa entrega o
   endereço do barbeiro.

`normalizarFoto()` (`lib/uploads.ts`) grava tudo girado, **sem EXIF** e com no máximo 2560 px
(produto: 1600). Arquivo que não é imagem de verdade passou a ser recusado, em vez de gravado
e servido como `image/jpeg`. O limite de envio de produto subiu de 5 para 12 MB, o mesmo da
marca. Coberto em `tests/uploads.test.ts`, com 4 mutações verificadas.

O custo aceito: a foto é recomprimida (qualidade 88) e o "original" guardado deixa de ser o
byte a byte do celular. ⚠️ **O que já está no volume não mudou:** fotos enviadas antes
(logo, capa, produtos) continuam como estavam.

### 2.22 ✅ `[TÉCNICO]` O gráfico da semana no painel depende do fuso do processo — RESOLVIDO em 09/10/2026

Era: `admin/index.astro` achava a segunda-feira com `getDay()` e `setDate()` — que usam o fuso
do **processo** — e formatava o resultado com o da barbearia. Visto ao vivo em 25/09/2026, com o
processo em UTC às 21h29 de Fortaleza: o gráfico mostrou **"SEG 20"** — 20/09/2026 foi domingo
—, e o card "Esta semana" e o gráfico erravam de semana das 21h à meia-noite. Só não aparecia em
produção com `TZ=America/Fortaleza` no container, e com uma barbearia fora de UTC−3 (§2.1) não
haveria `TZ` que servisse às duas.

**Feito:** a segunda-feira sai de `todayStr`, a data na barbearia, por conta de calendário em
que o relógio do processo não entra (`admin/index.astro:49`, `lib/calendario.ts:42`).

**Conferido ao vivo em 09/10/2026**, os dois builds lado a lado contra o mesmo banco, o processo
em UTC: às 21h01 de sexta, 09/10, em Fortaleza — já 00h01 de sábado em UTC —, o build anterior
mostrou a semana **04/10 — 10/10, com "SEG 4" num domingo**, o mesmo sintoma de 25/09; o novo,
05/10 — 11/10. Antes, às 20h28, com a barbearia em Tóquio, onde já era sábado: o anterior
mostrou "SEG 6" numa terça; o novo, a semana certa.

Guarda: `tests/semana-do-painel.test.ts` — a conta, o caso de 25/09 reproduzido (a conta antiga
dá o domingo 20/09; a nova, a segunda 21/09) e o painel sem conta de dia no relógio do processo.

### 2.23 ✅ `[TÉCNICO]` O login do painel aceita corpo que não é JSON — RESOLVIDO em 09/10/2026

Era: `api/auth/login.ts` lia `request.json()` sem conferir o tipo do corpo, e abria sessão. Com
o `checkOrigin` do Astro desligado (`astro.config.mjs`), um formulário de outro site manda
`text/plain` com o corpo em forma de JSON, sem pré-voo de CORS, e o navegador guarda o cookie
que volta: o visitante ficaria logado numa conta do atacante ("login CSRF"), e o que digitasse
depois iria para lá.

**Feito:** o login do painel recusa com 415 o que não é `application/json`, antes de ler o
corpo (`api/auth/login.ts:60`). O **login do cliente**, no portal de cada barbearia, tinha o
mesmo buraco e não estava registrado — recusa igual (`api/customer/login.ts:54`). O
`/api/cadastrar` já recusava desde 25/09.

Guarda: `tests/login-so-json.test.ts` — as duas rotas contra o banco (`text/plain` e formulário
recusados, sem cookie; a mesma credencial em JSON entra) e uma varredura: toda rota que abre
sessão pela credencial do corpo recusa antes de ler, com controle de que a varredura acha as
três. Conferido no código e nesses casos — não com um site de fora de verdade.

⚠️ **Isto não fechava o CSRF do painel**: era outro caminho, e mais grave — fechado no mesmo
dia (`PENDENCIAS-ABERTAS.md` §2.30).

### 2.24 ✅ `[TÉCNICO]` O resumo do combo diz "Combo Boris" e põe o nome do produto no HTML sem escape — RESOLVIDO em 09/10/2026

Era: o `/agendar` escrevia **"Combo Boris"** — o combo do Bayron — no resumo de toda barbearia
com combo, e montava o `innerHTML` com o nome do produto cru.

**Era pior que o registrado:** não só o produto — o nome do serviço, o do barbeiro e o do combo
também entravam sem escape no `innerHTML` do wizard inteiro. **Confirmado num navegador em
09/10/2026, contra o build anterior:** um produto chamado `Pomada <img src=x onerror=…>`
**executou o script** no `/agendar?combo=` da própria barbearia. Quem cadastra o produto é o
dono dela — e, no autoatendimento, qualquer pessoa é dono de uma. É o caminho que tirava do
papel o `PENDENCIAS-ABERTAS.md` §2.30.

**Feito:** todo nome que vai para o `innerHTML` do wizard passa por `escaparHtml()`
(`lib/html.ts:15`), e a linha do combo usa o nome do combo que o cliente abriu
(`pages/agendar.astro:589`).

Guarda: `tests/agendar-primeiro-minuto.test.ts` — o fonte do script sem nenhum nome fora de
`esc(`, com controle de que o guarda pega o nome cru, e nenhum "Boris" no código.

### 2.25 ✅ `[TÉCNICO]` O WhatsApp de toda barbearia nova chamava um número do Vietnã — RESOLVIDO em 27/09/2026

**Achado ao vivo** em 27/09/2026, no primeiro teste de ponta a ponta na máquina do dono: o
botão do site abriu *"Conversar com +84 99 665 89 51"*.

O `/cadastrar` gravava o número da loja com 10 ou 11 dígitos, **sem o 55**, e o `waUrl()`
(`lib/settings.ts`) punha o número cru no `wa.me/` — sem o código do país, o wa.me lê o DDD
como país, e 84 é o Vietnã. Toda barbearia criada pelo cadastro nascia assim, e todo botão de
WhatsApp do site usava esse número: o rodapé, a localização, a barra flutuante, a página do
agendamento (`a/[token].astro`) e o link que a API devolve
(`api/appointments/by-token/[token].ts`). O `schema.org` publicava `+84996658951` para o
Google. **E o teste travava o defeito:** `tests/cadastro.test.ts` esperava `'84999990000'`. O
próprio painel pede o número com o 55 (`admin/configuracoes.astro:60`, *"Ex: 5584999999999"* — um número de exemplo desde 26/10/2026; até então era um número real)
— o cadastro não seguia a regra do painel.

**O que mudou, dos dois lados:**

- **Gravar:** o cadastro grava o número da loja com o 55 (`provisionarBarbearia`,
  `:384`). O telefone de login continua sem ele — é outra regra (`PENDENCIAS-ABERTAS.md` §1.5).
- **Ler:** `numeroDaLojaInternacional()` (`lib/settings.ts:221`) completa o 55 de quem está
  gravado sem ele, e é por ela que passam o `waUrl()` (`lib/settings.ts:200-205`) e o
  `schema.org` (`layouts/Layout.astro:85`). **Isso conserta as barbearias que já existem, sem
  migration de dado.** Número que não passa na regra brasileira fica como está — o botão não
  some.
- **Mostrar:** o telefone escrito no rodapé sai formatado, *"(84) 99665-8951"*, por
  `formatarTelefone()` (`lib/phone.ts:30`) — antes saía como digitado, *"84996658951"*.

⚠️ **Barbearia criada antes de 27/09 continua com o telefone do rodapé como foi digitado**,
até o dono editar o campo em Configurações: a formatação acontece no cadastro, não na
leitura. Os botões já saem certos.

Guarda: `tests/whatsapp-da-loja.test.ts` (12 casos, com controle de que o bloco do
`schema.org` existe) e `tests/cadastro.test.ts`, que passou a esperar `'5584999990000'` e
`'(84) 99999-0000'`. Não confundir com o `PENDENCIAS-ABERTAS.md` §2.6, que é o **conteúdo** do
campo no banco do Bayron.

### 2.26 ✅ `[TÉCNICO]` O nome, o endereço e a foto do Bayron em toda barbearia — RESOLVIDO em 27/09/2026

**Achado ao vivo** no mesmo teste: numa barbearia chamada "Barbearia Teste", o lembrete da
agenda saiu *"Olá joao, aqui da Barbearia Bayron — lembrando do seu horário dia 28/09 às
09:00"*, com a prévia na tela, pronta para mandar. O teste mostrou também o slogan fixo no
rodapé; procurando a mesma família no código, apareceram mais cinco lugares. Nenhum estava no
`PENDENCIAS-ABERTAS.md` §4.7 — lá estão as comparações com `"Bayron"`; aqui o nome e o
endereço estavam **escritos**, sem comparação nenhuma:

| Onde | O que saía em toda barbearia | Agora |
|---|---|---|
| Lembrete do WhatsApp na agenda do dia | *"aqui da Barbearia Bayron"* (`lib/whatsapp.ts:60`, na época) | assinado com o nome da barbearia da agenda (`lib/whatsapp.ts:57-65`, chamado em `admin/dia/[date].astro:1622`) |
| Endereço canônico, `og:url`, e o `@id` e o `url` do `schema.org` | `https://bayron.alexandrefdev.tech`, a constante `SITE_URL` de `config.ts` | o endereço da barbearia servida (`lib/tenant.ts:304-308`): domínio próprio, subdomínio do produto ou, em desenvolvimento, o da requisição. Usado em `layouts/Layout.astro:27-28` e `components/Testimonials.astro:16` |
| Prévia do link (`og:image`) | a foto do Bayron (`/og.jpg`), no link de quem não subiu imagem | a imagem de compartilhamento da barbearia, senão a capa dela; sem nenhuma das duas, sem imagem. O `/og.jpg` só no site do Bayron (`layouts/Layout.astro:37-40`) |
| Convite de calendário | link e identificador em `bayron.alexandrefdev.tech`, arquivo `bayron-….ics` | o endereço da barbearia (`api/appointments/by-token/[token]/ics.ts:70-71`), arquivo `agendamento-….ics` (`api/appointments/by-token/[token]/ics.ts:77`) |
| `/portal`, `/cliente/entrar` e `/cliente` | *"Barbearia Bayron"* no título da aba, na descrição e no topo | o nome da barbearia (`portal.astro:23`, `cliente/entrar.astro:27`, `cliente/index.astro:27`) |
| Relatório impresso | *"Barbearia Bayron — Relatório"*, com a logo dele | o nome e a logo da barbearia; a logo empacotada, só no Bayron (`admin/relatorios.astro:29-31`, `admin/relatorios.astro:336-338`) |
| Rodapé do site | o slogan *"Respeito e precisão em cada detalhe."* | só no site do Bayron (`components/Footer.astro:215-220`) |

⚠️ **O custo aceito:** para o Bayron continuar com a foto de prévia e a logo do relatório,
entraram duas comparações novas com `"Bayron"` — `layouts/Layout.astro:37` e
`admin/relatorios.astro:31`. É o padrão que o `PENDENCIAS-ABERTAS.md` §4.7 quer eliminar, e
ele passou de oito para dez lugares. Quando o §4.7 for feito, estas duas entram na mesma
função. ✅ *Entraram em 09/10/2026, com as outras oito (`PENDENCIAS-ABERTAS.md` §4.7).*

Guarda: `tests/endereco-do-site.test.ts` — o endereço de cada caso (domínio próprio,
subdomínio, desenvolvimento, sem barbearia) e varreduras que reprovam importar uma constante de
endereço, o domínio do Bayron escrito em qualquer arquivo, *"Barbearia Bayron"* no código de
qualquer tela e o `/og.jpg` fora da comparação, com controle de que a varredura encontra os
arquivos. ⚠️ *A varredura procurava só a frase "Barbearia Bayron", e o "Portal Bayron" e o
"Equipe Bayron" do mesmo `/portal` passaram por ela até 11/10/2026 (`PENDENCIAS-ABERTAS.md`
§2.34). Desde então ela reprova a palavra "Bayron" sozinha.* E `tests/whatsapp.test.ts`: as mensagens assinam com o nome que recebem, sem nome não
inventam um, e a agenda passa o dela.

### 2.27 ✅ `[TÉCNICO]` A agenda do dia vivia num expediente fixo de 08:00 às 19:00 — RESOLVIDO em 27/09/2026

**Achado ao vivo** no mesmo teste: a barbearia abre às 09:00, a grade de "Mover horário"
ofereceu 08:00, e a API recusou — *"Horário fora do expediente do barbeiro"*
(`api/admin/appointments/[id]/reschedule.ts:97`). O dono escolhe um horário que a própria tela
ofereceu e recebe erro. A grade era fixa: `START_HOUR = 8` e *"entre 08:00 e 19:00"*
(`admin/dia/[date].astro:18` e `:2008-2009`, na época). O contrário também valia: barbearia
que fecha às 21:00 não conseguia mover para depois das 19:00 pelo painel. E o cabeçalho
*"08:00 → 19:00"* da agenda vinha da mesma constante.

**O que mudou:** `lib/gradeDeHorarios.ts` monta a grade a partir do expediente **do barbeiro**
no dia da semana escolhido — de 15 em 15 minutos, dentro de cada janela, com o atendimento
inteiro cabendo antes do fechamento e o almoço de fora no turno partido. A página lê o
expediente da barbearia (`admin/dia/[date].astro:399-407`) e a grade sai dele (`:2032`); dia
sem expediente diz *"O barbeiro não trabalha neste dia."* (`:2034`). O cabeçalho e o "Dia
livre" mostram o expediente real, ou *"Sem expediente neste dia"* (`:614`, `:626-628`). E a
conversão do horário escolhido deixou de somar três horas à mão
(`PENDENCIAS-ABERTAS.md` §2.11).

**E um quarto efeito da mesma constante**, achado escrevendo este registro: **bloqueio fora de
08:00–19:00 sumia da agenda do dia.** A lista descartava o bloqueio sem altura na linha do
tempo fixa — linha do tempo que nem existe mais na tela. Visto rodando: o bloqueio das 19:30 às
20:30 era gravado e não aparecia na lista. Num dia sem agendamento, a tela ainda diria
*"Nenhum agendamento para este dia · Dia livre"* com a noite bloqueada — isso lido no código,
não visto. Agora a lista mostra todo bloqueio que toca o dia
(`admin/dia/[date].astro:269-270`).

Conferido depois, com o build de produção num navegador: grade de 09:00 a 18:00 num
expediente de 09:00 às 19:00, para um serviço de 60 minutos; mover para 09:15 gravou 12:15
UTC; e o bloqueio das 19:30 aparece.

~~⚠️ **O que não mudou:** a grade não conhece os outros agendamentos nem os bloqueios — nunca
conheceu. Horário ocupado aparece como livre, e o servidor recusa ao confirmar. O próximo
passo natural é a grade sair do mesmo cálculo de vagas do site.~~

✅ **Feito em 12/10/2026, escolhido por você:** a grade mostra só os horários livres — sem outro
atendimento confirmado ou concluído do barbeiro, nem bloqueio dele ou da casa, no caminho. A
agenda do dia escolhido vem do servidor — pode ser outro dia que não o da tela —, e a conta é a da
conferência do reagendamento, num lugar só (`horariosLivres` e `ocupacaoDoBarbeiro`, em
`apps/barbearia/src/lib/gradeDeHorarios.ts`). Mover 15 minutos por cima do próprio horário pode; o
horário em que ele já está aparece apagado. O servidor continua conferindo ao confirmar — e, desde
o mesmo dia, o banco (§2.37). Rejeitado: o cálculo de vagas do site (`/api/slots`), que responde
pelo endereço da barbearia, não pelo do painel, e conta a duração do serviço de hoje, não a do
atendimento. Visto num navegador, contra o build: no dia do atendimento, o horário de outro cliente
e o bloqueio do barbeiro saem da grade; noutro dia, saem os de lá — o cliente e o bloqueio da casa
toda — e os do dia da tela voltam; e o horário escolhido grava. Guarda: os casos novos de
`tests/grade-de-horarios.test.ts`, com 4 defeitos reintroduzidos que eles pegaram.

✅ **O gráfico por hora do relatório, da mesma família, saiu no mesmo dia, à noite.** Contava só os
atendimentos que começavam entre 09:00 e 19:59 — o das 08:00 ou o das 20:00 sumia, sem
aviso. Agora conta as 24 horas (`admin/relatorios.astro:118`) e mostra do começo do primeiro
expediente ao fim do último, mais qualquer hora com atendimento fora dele
(`lib/gradeDeHorarios.ts:77`, usado em `admin/relatorios.astro:301`). Visto rodando: num
expediente de 09:00 às 19:00, as barras vão de 9 a 18 — antes, de 9 a 19, fixo.

~~⚠️ **Sobra:** a constante continua no topo da agenda (`admin/dia/[date].astro:21-23`),
alimentando cálculos que a tela não usa mais — a linha do "agora" e as linhas de hora da
linha do tempo antiga.~~ ✅ **Tirada em 13/10/2026**, entre as travas pequenas, escolhidas por
você: a janela fixa, a conta da posição de cada atendimento, a linha do "agora", as linhas de
hora, a altura da hora no CSS e o clique num espaço vazio — com o menu que ele abria
("encaixar cliente", "bloquear 30 min", "bloquear 1 hora"), inalcançável desde antes de 06/09: o
elemento que ele escutava não existia mais. Agendar e bloquear continuam pelos botões de baixo
da agenda; o atalho está no histórico do git, se um dia quiser de volta. Visto no navegador,
contra o build: o título e o calendário do mês, o encaixe e o "Mover horário" — e foi conferindo
o encaixe que apareceu o §2.38. Guarda: `tests/grade-de-horarios.test.ts` reprova a volta de
qualquer um deles.

Guarda: `tests/grade-de-horarios.test.ts` — a grade começa na abertura, termina a tempo,
alcança a noite, respeita o turno partido e o dia de folga; a página usa o expediente, não
volta a cravar 08:00 → 19:00 nem a descartar o bloqueio pela linha do tempo (`:78`); e o
relatório não volta ao 09 → 19.

### 2.28 ✅ `[TÉCNICO]` Três textos que diziam o que não é — RESOLVIDO em 27/09/2026

Achados no mesmo teste. Nenhum quebra nada; os três fazem o dono ou o cliente acreditar numa
coisa falsa.

1. **Configurações dizia que a frase do topo era ignorada.** *"Frase de efeito — Guardada para
   uso futuro — o topo do site ainda não lê daqui"* e *"Texto abaixo do título — Idem"*
   (`admin/configuracoes.astro:39-40`, na época). Mas o topo usa os dois — a frase
   **substitui** o título grande e o texto vira o subtítulo (`components/Hero.astro:27-28`) —,
   e o medidor do próprio painel diz o contrário: *"É a primeira coisa que o cliente lê"*
   (`lib/completude.ts:129`). Quem acredita no aviso deixa o topo genérico. Agora: *"Frase do
   topo"* e *"Texto abaixo da frase"*, com o aviso verdadeiro
   (`admin/configuracoes.astro:52-53`) — o mesmo nome que o medidor cobra. E o exemplo do nome
   curto deixou de ser *"Bayron"* (`admin/configuracoes.astro:47`).
2. **O rodapé tinha "Termos de Uso" e "Políticas de Privacidade" apontando para `#`**, num
   site que coleta nome e telefone. Saíram até os textos existirem
   (`PENDENCIAS-ABERTAS.md` §1.2); o comentário no lugar diz por quê
   (`components/Footer.astro:208-213`).
3. **"1 agendamento considerados"** na agenda do dia — agora concorda
   (`admin/dia/[date].astro:576`, `:1528`).

Guarda: `tests/textos-do-painel.test.ts`, com controle de que o topo do site lê os dois campos
— sem ele, o caso do aviso passaria mesmo se o topo parasse de ler.

### 2.29 ✅ `[TÉCNICO]` Dependências com falha de segurança conhecida — RESOLVIDO na `monorepo` em 09/10/2026 e na `main` no mesmo dia; o site do Bayron no ar continua com elas

O `npm audit` de 09/10/2026 apontava, nos dois apps, falhas críticas e altas no que vai para
produção: o Astro 6 (XSS, SSRF pelo cabeçalho `Host`, desvio de autorização, execução remota
pela otimização de imagem AVIF), o adaptador Node 10 (um `Host` malformado derruba o servidor,
segundo o aviso — não reproduzido aqui) e o sharp 0.34 (libvips, libheif, librsvg). As
correções do Astro só existem na versão 7.

**Feito:** Astro 7.3.5, `@astrojs/node` 11.1.6 e sharp 0.35.5 nos dois apps; no da barbearia,
também o Vitest 4 — para o Astro, o Tailwind e os testes usarem um Vite só, o 8 — e o
`@types/node`, que faltava. O `npm audit` dá zero nos dois, no que vai para produção. Versões
publicadas há ao menos duas semanas, menos o sharp 0.35.5, a única com a correção.

O que o compilador novo mudou, e como foi conferido:

- **Recusa o que o antigo consertava sozinho.** O `<script>` do `/agendar` nunca tinha sido
  fechado, e o `Hero.astro` tinha um comentário HTML e uma `<div>` lado a lado num ramo do
  `? :`. Os dois pararam o build; estão consertados. `tests/astro-7.test.ts` compila todo
  `.astro` dos dois apps a cada rodada da suíte — o `npm run dev` só descobriria ao abrir a tela.
- **Espaço em branco.** O padrão novo (`compressHTML: 'jsx'`) apaga espaço entre elementos de
  linha. Os dois `astro.config.mjs` fixam `true`, a regra do Astro 6.
- **O HTML renderizado foi comparado** com o do Astro 6 — as mesmas páginas, contra o mesmo
  banco: 25 telas do app e 8 do site de vendas, iguais nó por nó, fora espaço entre blocos, que
  não aparece, a minificação dos scripts e o `charset` em minúsculas na página 404 do site de
  vendas. Nenhuma tela com erro de JavaScript ao abrir.

⚠️ **O npm 10 quebra ao mexer nessas dependências** (*"Cannot read properties of null (reading
'edgesOut')"*, um defeito dele com dependências pares). Os `package-lock.json` foram gerados com
o npm 11 e regravados com o npm 10 — o 11 grava um lock que o `npm ci` do 10 recusa, e o
`npm ci` do Docker é o 10. Os dois instalam com os dois.

⚠️ **A produção não tem nada disso.** O site do Bayron roda a `main`, que trava as mesmas
versões com falha — o `package-lock.json` da `main`, conferido em 09/10/2026: Astro 6.3.7,
`@astrojs/node` 10.1.1, sharp 0.34.5. Fecha com a migração (`ROTEIRO-MIGRACAO-PRODUCAO.md`) ou
com a mesma atualização na `main`, antes dela.

**`astro check`:** com o `@types/node`, de 674 erros para 356, quase todos em dois arquivos — os
scripts de `admin/dia/[date].astro` (264) e de `cadastrar.astro` (78). Erro novo em qualquer
outro arquivo agora aparece.

✅ **12/10/2026: zero**, escolhido por você. Os 356 saíram só com tipo — `as`, `!`, parâmetro
anotado e `apps/barbearia/src/lib/agendaDoDia.ts`, o formato que a agenda do dia manda para o
navegador, conferido nos dois lados. O site construído ficou **idêntico ao de antes, arquivo
por arquivo** (fora a chave aleatória que o Astro gera a cada build); a mesma comparação acusa
um ponto de exclamação a mais num aviso. E a conferência entrou no CI, antes da suíte: erro
novo reprova, e o deploy espera (`.github/workflows/testes.yml`; `apps/barbearia/tests/ci.test.ts`
reprova se ela sair). Rode com `npm run check`. ~~O site de vendas não tem o conferidor instalado.~~

✅ **13/10/2026, no site de vendas também**, escolhido por você. Eram 24 erros, todos do mesmo
tipo: faltava a descrição das funções do Node (`@types/node`) e a do `better-sqlite3` — nenhum
era defeito. Com as duas, zero; e o job do site de vendas no CI confere antes do build
(`apps/barbearia/tests/ci.test.ts` reprova se sair). Os quatro pacotes novos são só de
desenvolvimento; o lock foi gerado com o npm 11 e regravado com o 10, e o `npm ci` dos dois passa.

⚠️ **10/10/2026:** a `main` recebeu a correção com o merge do PR #1, em 09/10, e o app novo no
ar roda dela. **O site do Bayron, não** — e nunca rodou da `main` deste repositório, ao
contrário do que este item supunha: o serviço dele constrói do `Alexandfdes/Barbearia-Bayron`,
parado em 10/07 com o Astro 6.3.7 (visto no EasyPanel em 10/10; `ROTEIRO-MIGRACAO-PRODUCAO.md`
§0.2). Fecha com a migração, ou com a mesma atualização naquele repositório.

✅ **26/10/2026, de novo no que vai para produção**, pedido por você: o `npm audit --omit=dev` de
25/10 apontava três pacotes com falha publicada depois de 09/10 — o `nodemailer` (o leitor de
endereços entrega a destinatário que o cabeçalho não nomeia; moderada), o `undici` (estouro de
memória e falha de integridade; alta, vem do Astro) e o `zod` (estouro de memória ao validar
coleção grande; alta). No site de vendas, os dois últimos e o `vite` 8.2.2. **Feito:**
`nodemailer` 10.0.10 → **10.1.7**, `undici` 8.11.2 → **8.12.3**, `zod` 4.6.5 → **4.6.7** (no site
de vendas, de 4.5.4) e, só no site de vendas, `vite` 8.2.2 → **8.3.5**. Escolhida a versão com a
correção que já tinha uma semana publicada — o `nodemailer` soltou quatro versões em 18/10, e a
10.2, de 22/10, ficou de fora. Do jeito do ⚠️ acima: lock gerado com o npm 11 e regravado com o
npm 10, e o `npm ci` passando nos dois.

**Conferido:** o `npm audit --omit=dev` dá **zero** nos dois apps; o `astro check`, zero erro nos
dois; a suíte, **1239 de 1239** contra PostgreSQL 16; e o build dos dois. ⚠️ **O que sobra no
`npm audit` sem `--omit=dev`** — `@vitest/mocker`, `esbuild`, `fast-uri` e outros — é só de
desenvolvimento e teste: não entra na imagem (§3.12). Corrigir pede o Vitest de outra versão
maior; fica para quando houver outro motivo para mexer nele.

### 2.30 ✅ `[TÉCNICO]` Um script no site de uma barbearia age no painel de outra — o CSRF entre subdomínios — RESOLVIDO em 09/10/2026

Era: a sessão do painel é `SameSite=Lax` (`lib/session.ts:173`), e o `checkOrigin` do Astro
está desligado porque, atrás do proxy do EasyPanel, a conta dele não batia. O `SameSite` segura
o pedido de outro **site** — mas, para o navegador, `painel.fadeline.com.br` e
`qualquer.fadeline.com.br` são o mesmo site, e os sites das barbearias são esses subdomínios.
**Reproduzido em 09/10/2026, contra o build:** logado no painel da Barbearia Solo, o mesmo
navegador abriu o site de outra barbearia, e um `fetch` simples rodando ali cancelou um
agendamento da Solo. As 15 rotas `POST` do painel estavam no mesmo caminho — trocar a senha de um
barbeiro, criar e reagendar horário, mexer em serviço, produto e combo. Faltava só rodar script
num subdomínio, e o XSS do `/agendar` (§2.24) fazia isso.

**Feito:** o `src/middleware.ts`, antes de qualquer rota — antes do desvio das tarefas e de
decidir a barbearia —, recusa com 403 toda requisição que muda dado (tudo que não é GET, HEAD ou
OPTIONS) que não veio do próprio endereço (`lib/origem.ts`):

- com `Origin`, que todo navegador manda num `POST`, o nome dela tem que ser o do `Host` — só o
  nome: o esquema e a porta mudam atrás do proxy;
- sem `Origin`, o `Sec-Fetch-Site` tem que ser `same-origin` (ou `none`);
- sem nenhum dos dois não é navegador — o daemon dos avisos, um webhook — e passa: só o navegador
  da vítima tem o cookie dela.

A recusa sai no log com o motivo — *"[origem] recusado POST /api/admin/appointments/1/cancel: veio
de vinho.fadeline.test, endereço painel.fadeline.test"* —, e quem chamou recebe só que a
requisição não veio deste endereço.

**Conferido contra o build, em 09/10/2026:** o mesmo ataque, agora recusado, com o agendamento
intacto — no build anterior, cancelado. O próprio painel cancelando continua passando, o envio de
foto pelo painel (multipart) também, e os roteiros de ponta a ponta do e-mail (47 conferências) e
do primeiro minuto (28) passam inteiros, sem nenhuma recusa no log.

*Rejeitado:* religar o `checkOrigin` do Astro — ele monta a origem esperada com o esquema que o
servidor enxerga, que atrás do proxy não é o do navegador, o motivo de ter sido desligado. E
conferir rota a rota — quinze lugares para esquecer, e as quatro rotas sem corpo não teriam o que
conferir.

O site de vendas foi olhado também: a única escrita com sessão nele é um `PATCH`, que o navegador
não manda de outro endereço sem o pré-voo de CORS. Ficou como está.

⚠️ **O que continua valendo:** um XSS no site de uma barbearia ainda age naquele mesmo site — é
o endereço dele. E o painel num subdomínio do mesmo domínio dos clientes continua pedindo
cuidado: a defesa estrutural seria o painel num domínio só dele, o que mexe em DNS e certificado
— fica registrado, não feito.

Guarda: `tests/origem.test.ts` — o que passa e o que não passa, com o caso reproduzido, o
`Origin: null`, o domínio de cima e o nome que só começa igual; e o lugar da conferência no
middleware, antes do desvio e da barbearia.

### 2.31 🔴 `[DECISÃO]` O cadastro aberto ao público — ABERTO por você em 10/11/2026, sem a cobrança e sem o termo

> ✏️ **10/11/2026, 23h — a decisão mudou: o cadastro abre, e a landing leva a ele** (pedido seu: "o
> direcionamento do cadastro na landing, em vez do WhatsApp"). O texto de 10/10, abaixo, recomendava o contrário;
> fica como registro do porquê. A lista de 10/10, como está agora:
>
> | Item de 10/10 | Agora |
> |---|---|
> | O site sem cadeado | ⚠️ sem o curinga — mas nenhum site novo abre sem você: aprovar é também adicionar o endereço nos Domínios, com o certificado (§2.70) |
> | Ninguém consegue pagar | ❌ continua: sem a cobrança, o painel e os e-mails mandam ao WhatsApp do suporte (§2.69). O teste conta da aprovação; depois de 7 dias de teste e 3 de carência o site sai do ar, a menos que você estenda o teste na ficha |
> | O e-mail não sai | ✅ desde 03/11 (§2.65) |
> | O backup não sai da VPS | ✅ desde 04/11; falta restaurar o arquivo de lá uma vez (§3.3) |
> | O domínio | ✅ desde 29/10 |
> | Os termos e o CNPJ | ❌ o termo existe só como rascunho, à espera do advogado; o aceite no cadastro está pronto e desligado (§1.2) |
>
> E dois que a lista de 10/10 não tinha: o **painel do operador entra só com a senha** — é ele que aprova o site de
> qualquer pessoa —, e os **repositórios continuam públicos**.
>
> **Como se liga:** `CADASTRO_ABERTO=1` nos dois serviços. No app, já está, desde os testes de 10/11. No site de
> vendas, falta — e o Implantar dele, que também leva a landing ao texto de 10/11 (o passo 4 com o prazo). Conferido
> contra o build: com a variável, os quatro botões da página inicial e o da demonstração dizem "Testar 7 dias grátis"
> e levam ao `/cadastrar`; o WhatsApp fica só em "Chame no WhatsApp", para quem tem dúvida. ⚠️ São dois lugares para
> fechar também: fechado só no app, o botão da landing cai em "Not found".
>
> **O que se perde:** a conversa. O §6 planejava as 5 conversas com o cadastro fechado, para saber se R$ 100/mês
> vende; quem se cadastra sozinho não fala com ninguém — a menos que você o chame, pelo WhatsApp que fica na ficha.

> ✏️ **05/11/2026 (revisão de 05/11):** dos quatro de código, dois estão feitos — **o e-mail sai** desde
> 03/11 (§2.65) e **o backup sai da VPS** desde 04/11 (§3.3; falta restaurar o arquivo de lá, e o ensaio
> agora é um script). **Continuam:** o certificado dos subdomínios — o caminho está pesquisado, e com o site
> novo esperando a sua aprovação o clique por barbearia no EasyPanel passa a caber no mesmo momento (§2.70) —
> e a cobrança, sem a prova no sandbox; enquanto ela não liga, o painel e os e-mails mandam ao WhatsApp do
> suporte, em vez de cadastrar o cartão (§2.69). E, fora do código, os termos. O texto abaixo é o de 10/10,
> com os riscos de cada item.

Desde 10/10 o app está no ar no EasyPanel, com o cadastro fechado: sem `CADASTRO_ABERTO`, o
`/cadastrar` responde 404, como deve. Uma sessão de 10/10 registrou a intenção de abri-lo mesmo
com o §2.30 em aberto — mas o §2.30 já está fechado no ar: a `main` que o EasyPanel constrói
contém o conserto (conferido no GitHub nesta data). O que impede de abrir é outra coisa, e
cada item abaixo foi conferido no código ou nos documentos:

1. **O site que nasce no cadastro não abre com cadeado.** O certificado sai por endereço,
   quando alguém o adiciona ao serviço no EasyPanel — foi assim com o do painel. O subdomínio
   que o cadastro cria ninguém adiciona. O DNS curinga já existe; falta o **certificado
   curinga**, que só sai pelo desafio DNS-01 (`ARQUITETURA-COBRANCA-V1.md` §7.4). ~~E a tela
   final do cadastro diria *"o seu site está no ar"* assim mesmo~~ — ✅ desde 10/10 ela confere
   o endereço, do navegador do dono, antes de dizer; sem o certificado, diz *"quase no ar"* e
   não oferece divulgar (`JORNADA-DO-BARBEIRO.md` §2.8). A sessão de 10/10 propôs um clique no
   EasyPanel por barbearia nova, sem Cloudflare. Funciona — e é o que o
   `ARQUITETURA-COBRANCA-V1.md` §7.4 rejeitou em 09/10: o cadastro das 3 da manhã fica sem site
   até alguém clicar. Se for esse o caminho, a decisão é sua — e a tela final já não mente
   enquanto ninguém clica. *Não conferido abrindo um subdomínio novo — o acesso desta sessão ao domínio foi
   bloqueado. O teste: abrir no navegador um subdomínio que ninguém adicionou. Se abrir com
   cadeado, este item está errado.*
2. **Ninguém consegue pagar — ainda.** O código da cobrança existe desde 10/10 (§4.14), mas sem
   a prova no sandbox e sem as variáveis `ASAAS_*` no app; sem elas, a tela de assinatura
   continua dizendo *"Ainda não dá para pagar por aqui"* (`src/pages/admin/assinatura.astro`), e
   toda barbearia que entrar sai do ar no 11º dia.
3. **O e-mail não sai.** Sem `SMTP_URL`, o envio em produção recusa (`src/lib/email.ts`): a
   senha esquecida e os avisos do teste e da cobrança não chegam (§4.17).
4. **O backup não sai da VPS.** O diário grava em `/data/backups`, no mesmo disco, e só sobe
   para fora com as variáveis `S3_*` (`scripts/backup.mjs`), que o app novo não tem. O backup
   de volume do EasyPanel também grava na própria VPS. Perdido o disco, vai tudo (§3.3). *Desde
   12/10/2026 o envio vai em partes, pronto para ligar — faltam as variáveis.*

E dois que não são código:

- ~~**O domínio é provisório.**~~ — ✅ desde 29/10/2026 o `DOMINIO_BASE` de produção é
  `fadeline.com.br`, registrado pelo dono. O nome continua provisório até a busca no INPI (§0.1).
- **Os termos e o CNPJ** (§1.2 e `ARQUITETURA-COBRANCA-V1.md` §11).

**Para ligar o `CADASTRO_ABERTO=1`:** o certificado curinga provado com um subdomínio que
ninguém adicionou à mão; a cobrança de ponta a ponta no sandbox (§4.14); o `SMTP_URL`, com SPF
e DKIM, e uma senha esquecida recuperada de verdade; o backup chegando fora da VPS, e uma
restauração dele; o domínio definitivo; os termos na tela.

*Rejeitado em 10/10:* abrir agora e ir consertando. No autoatendimento ninguém olha a porta: quem entrar
encontra o site sem cadeado no primeiro minuto e fora do ar no 11º dia — e a primeira
impressão de um produto novo não se refaz. *(10/11/2026: a decisão mudou — o bloco do topo. O site sem
cadeado deixou de acontecer com a aprovação; o fora do ar depois do teste continua, e cabe a você estender.)*

### 2.32 ✅ `[TÉCNICO]` O que o roteiro do dono achou na tela — RESOLVIDO em 10/10/2026

Achado em 10/10/2026, com o dono abrindo cada tela na máquina dele e mandando print: uma
barbearia nascida pelo cadastro só com o obrigatório — como faz quem tem pressa —, o site, um
agendamento, o painel e o site fora do ar. Nenhum dos defeitos abaixo aparecia na suíte, e o
guarda do rodapé que já existia (§2.28) procurava `href="#"`, não o link que fica vazio porque
o dado nunca foi preenchido.

1. **Três links de mapa vazios em toda barbearia do cadastro.** O "Traçar rota" do site, o
   endereço do rodapé e o "Abrir no Maps" da confirmação do agendamento usavam o `mapsUrl`
   direto. Só Configurações grava esse campo — o cadastro não —, então os três saíam com
   `href=""`, e clicar abria o próprio site de novo. Desde que o cadastro existe (15/09): o
   Bayron tinha o link preenchido. Agora os três saem de `apps/barbearia/src/lib/mapa.ts` — o
   link do dono, se houver; senão a rota, ou o lugar, buscados pelo endereço; sem nada para
   buscar, o botão some.
   ⚠️ O mapa da página e a rota saem da **mesma** busca. No roteiro, *"nova betania, natal"*
   caiu na Nova Betânia de **Mossoró**: endereço ambíguo erra os dois juntos, em vez de o mapa
   mostrar um lugar e a rota levar a outro. Conferir o ponto é do dono — desde 11/10, pelo
   Início do painel (§2.33).
2. **"Siga no Instagram" sem Instagram** — o link vazio também reabria o site. E **o texto
   "sobre" vazio** deixava um buraco no rodapé, que o medidor do painel usava de argumento:
   *"Vazio, sobra um buraco."* Agora os dois só aparecem preenchidos, e o medidor diz para que
   serve o texto (`apps/barbearia/src/lib/completude.ts:124`).
3. **"Agenda do dia" levava ao resumo.** O primeiro item do menu tinha o nome da agenda e o
   endereço `/admin`, que é o resumo; a agenda de verdade ficava atrás de um botão dele. Agora
   "Início" é o resumo, e "Agenda do dia" leva à agenda de hoje no dia da barbearia — o fuso
   dela, não o do servidor (`apps/barbearia/src/layouts/AdminLayout.astro:29-30`).
4. **"Reservas" eram de produto.** O botão do topo do site diz *"Reservar Horário"*, e o dono
   procurou os agendamentos ali. Agora o menu diz "Reservas de produto".
5. **O cadastro não falava do teste nem do cartão** — só a tela do fim. E quem tem medo de
   cobrança pode desistir antes de enviar. Agora, embaixo do título: *"7 dias grátis, sem cartão: ele
   só é pedido no fim do teste."* (`apps/barbearia/src/pages/cadastrar.astro:201`).
6. **A tela de assinatura sem a Asaas dizia** *"o cartão entra na próxima etapa do sistema"*,
   uma etapa feita no mesmo dia (§4.14). Agora: *"a cobrança pelo cartão ainda não foi
   ligada."*
7. **Configurações não dizia que os dois campos do mapa são opcionais**, nem que a "Busca do
   mapa embutido" passou a valer também para a rota. Agora diz — e é por ela que o dono
   conserta o ponto errado (`apps/barbearia/src/pages/admin/configuracoes.astro:77-78`).
8. **No `npm run dev`, a tela final do cadastro diz sempre "quase no ar".** Não é defeito: o
   servidor de desenvolvimento do Astro 7 recusa a imagem que ela pede ao endereço novo — um
   403 *"Cross-origin request blocked"*, de `astro/dist/vite-plugin-astro-server/sec-fetch.js`
   —, e no build ela confere de verdade. Visto na máquina do dono e reproduzido com o
   `astro dev`. Anotado em `apps/barbearia/src/lib/noAr.ts` e no `CLAUDE.md`; a segurança do
   Astro ficou como está.

Guarda: `apps/barbearia/tests/roteiro-do-dono.test.ts`, 15 casos — os do mapa chamando a
função, os das telas lendo o fonte, com controle. Desfeito cada conserto, 13 reintroduções,
as 13 vermelhas. E contra o build, 22 conferências em duas barbearias — uma só com o
obrigatório, outra com Instagram, texto e o link de rota do dono —, sem link vazio e sem erro
de JavaScript.

Vistos no mesmo roteiro e já registrados: a landing e o `/acessar` contando a história antiga
(§4.15), e o termo que o cadastro não pede (§1.2).

### 2.33 ✅ `[DECISÃO]` O que o roteiro do dono deixou para você decidir — DECIDIDO em 11/10/2026

Achados no roteiro do §2.32, conferidos no código, e decididos por você no dia seguinte.
Nenhum era defeito de código: cada um era uma escolha de produto, com custo.

1. ✅ **O barbeiro não ficava sabendo de agendamento novo — agora recebe e-mail. Feito em
   11/10/2026.** Até então nada avisava: com a agenda do dia aberta, ela se atualizava
   sozinha a cada minuto (`apps/barbearia/src/pages/admin/dia/[date].astro:2711`); fechada,
   o dono que não abria o painel descobria o cliente novo quando ele chegava na porta.

   **Decidido:** e-mail, por enquanto — o WhatsApp fica para quando for orçado. Sai quando o
   cliente **agenda, desmarca ou remarca** pelo site; recebe **o barbeiro do horário, se
   tiver e-mail, e o dono**, que vê todos — na barbearia de uma pessoa só, um e-mail por
   mudança. O dono liga ou desliga, por pessoa, na tela da Equipe — o barbeiro não tem tela
   própria (`barbers.avisar_agendamentos`, migration 0011; nasce ligado, inclusive para quem
   já existia). *Rejeitados por você:* só o dono; e só o barbeiro, que deixaria sem aviso
   quem não tem e-mail — na equipe, quase todo mundo.

   **Como ficou** (`apps/barbearia/src/lib/avisoDeAgenda.ts`): o e-mail diz quem, quando —
   no fuso da barbearia —, o serviço, o preço, com quem, o WhatsApp do cliente e o link da
   agenda daquele dia; não leva a data de nascimento nem o link que desmarca. O que o
   barbeiro faz pelo painel não avisa ninguém, e o duplo clique — a mesma chave de
   idempotência — não avisa duas vezes. O e-mail que não sai nunca derruba o agendamento:
   vira uma linha `[agenda]` no log. **De carona:** desmarcar pelo link passou a conferir e
   desmarcar num comando só (`apps/barbearia/src/pages/api/appointments/by-token/[token]/cancel.ts`)
   — antes, dois cliques ao mesmo tempo podiam responder os dois "desmarcado", e com o aviso
   seriam dois e-mails.

   ⚠️ **Em produção, nada sai sem o provedor de e-mail** (§4.17) — o mesmo bloqueio da senha
   nova e dos avisos do teste.
2. ✅ **A data de nascimento continua sendo a senha do cliente — mantido por você em
   11/10/2026.** A área do cliente entra com telefone e data de nascimento
   (`apps/barbearia/src/pages/api/customer/login.ts`) e lista os agendamentos com o link de
   cada um, que desmarca e remarca. O risco, aceito: telefone e aniversário não são segredo —
   quem sabe os dois de alguém vê onde e quando ele corta o cabelo, e desmarca. **Por isso o
   termo tem de dizer** como o cliente entra e o que a área mostra (§1.2). ✅ *Feito em
   11/10/2026, a sugestão que estava aqui:* além do limite por endereço de rede, o telefone tem
   cota própria — 5 tentativas a cada 15 minutos e 10 por dia, por barbearia
   (`apps/barbearia/src/pages/api/customer/login.ts`). Com ~23 mil datas possíveis para um
   adulto, varrer todas leva anos; antes, com muitos endereços de rede, não havia limite. ⚠️ O
   custo: qualquer um bloqueia por um dia a área do cliente de um telefone, errando de propósito
   — agendar continua funcionando. E o limite mora na memória do processo
   (`apps/barbearia/src/lib/rateLimit.ts`): zera a cada deploy. Guarda:
   `apps/barbearia/tests/area-do-cliente-limite.test.ts`.
3. ✅ **O ponto do mapa — agora o dono confere. Feito em 11/10/2026.** O Início do painel
   mostra ao dono o mapa que o site mostra, com a busca que o Google usou, e pergunta: *"Está
   certo"* ou *"Não está — corrigir o endereço"*, que leva a Configurações
   (`apps/barbearia/src/pages/admin/index.astro`). Lá, embaixo do endereço, a prévia do mapa
   acompanha o que ele digita (`apps/barbearia/src/pages/admin/configuracoes.astro`). A
   resposta guarda a **busca** conferida (`settings.mapa_conferido`, migration 0011; a rota é
   `apps/barbearia/src/pages/api/admin/mapa-conferido.ts`): mudou o endereço, a pergunta volta
   sozinha. O site, o Início e Configurações montam o mapa pela mesma função (`embedDoMapa`,
   em `apps/barbearia/src/lib/mapa.ts`). Só o dono vê; barbearia sem endereço não tem mapa
   nem pergunta. ⚠️ Toda barbearia que já existe — o Bayron inclusive, depois da migração —
   vê a pergunta uma vez.
4. ✅ **Fora do ar, o e-mail não se troca — fica como está, decidido por você em
   11/10/2026.** A tela de assinatura mostra para onde vão os avisos e esconde o "Trocar"
   quando o site está fora do ar (`apps/barbearia/src/pages/admin/assinatura.astro:136`),
   porque nessa fase o painel só abre ela. Quem digitou o e-mail errado no cadastro só corrige
   depois de pagar — e pagar funciona fora do ar. *Rejeitado:* um campo para trocar o e-mail
   na própria tela de assinatura.

Guarda: `apps/barbearia/tests/aviso-de-agenda.test.ts` e
`apps/barbearia/tests/mapa-conferido.test.ts` — 30 casos; 29 reintroduções, as 29 vermelhas.
Duas não ficaram na primeira tentativa, e isso mudou o teste e o código: o admin inativo
recebendo o aviso passava — o inativo do teste era barbeiro, que não recebe de qualquer
jeito —, e o desmarcar duplo também — cinco cliques ao mesmo tempo não produziram a corrida
no teste; o desmarcar virou um comando só, e o caso em sequência passou a pegar. Contra o
build: 26 conferências no navegador, e a 0011 aplicada pelo `scripts/startup.mjs` sobre um
banco parado na 0010.

### 2.34 ✅ `[TÉCNICO]` O portal de toda barbearia dizia "Portal Bayron" — RESOLVIDO em 11/10/2026

**Achado por você**, no mesmo roteiro, com print: o `/portal` da "tour-teste" — a página do
botão "Portal", no topo de todo site — tinha o título *"Portal Bayron"* e o cartão *"Equipe
Bayron"*, numa barbearia que não é dele. O conserto de 27/09 (§2.26) trocou a aba, a
descrição e o topo dessa página e deixou os dois: a guarda procurava só a frase *"Barbearia
Bayron"*, e nenhum dos dois a contém.

**Agora** o título e o cartão dizem o nome curto da barbearia, ou o nome inteiro quando o
curto está vazio (`apps/barbearia/src/pages/portal.astro:23-24`). A guarda de
`apps/barbearia/tests/endereco-do-site.test.ts` passou a reprovar a **palavra** "Bayron"
sozinha no código de qualquer tela — comentário não conta —, com controle: ela pega
*"Portal Bayron"* e *"Equipe Bayron"*, e deixa passar `ehOBayron(t)`, `avatarBayron` e o nome
do arquivo da logo, que são do mecanismo do §4.7, não texto na tela. Conferido na varredura:
os dois do portal eram os únicos. Desfeito o conserto, cada um dos dois fica vermelho; e
contra o build, o portal de uma barbearia recém-cadastrada diz o nome dela, e "Bayron" não
aparece na página (o E2E do §3.9).

### 2.35 ✅ `[TÉCNICO]` Configurações dizia que a galeria, os serviços e a cor "ainda não" se editavam — RESOLVIDO em 11/10/2026

O rodapé de Configurações dizia: *"A galeria de fotos da página inicial continua vindo do
código, junto com os depoimentos, as perguntas frequentes e o catálogo de serviços — é a próxima
fase. A cor de destaque já existe no banco, mas o site ainda não a lê"*. Três das quatro coisas
já se editavam havia semanas: a Galeria e os Serviços têm tela própria no painel, e a cor está
na mesma página, acima do rodapé — e o site a lê (§4.2). O dono que acreditasse não subiria foto
nenhuma. Achado montando a exportação, na mesma tela. Agora o rodapé diz só o que é verdade —
depoimentos e perguntas frequentes não existem no painel, e por isso o site dele não tem essas
duas seções —, com o link da Galeria e dos Serviços
(`apps/barbearia/src/pages/admin/configuracoes.astro`). Guarda:
`apps/barbearia/tests/exportacao.test.ts`, e o E2E do §3.6.

### 2.36 ✅ `[TÉCNICO]` O JSON ia ao banco como texto — o corpo dos eventos da Asaas e o registro do operador — RESOLVIDO em 12/10/2026

**Achado escrevendo o teste das telas do operador** (§3.9): os dados de teste, gravados como o
código gravava — `${JSON.stringify(x)}::jsonb` —, voltavam do banco como **string**, não como
objeto. O `::jsonb` deixa o parâmetro tipado como jsonb, e o driver (postgres.js) serializa
parâmetro jsonb com `JSON.stringify` — de novo, por cima do texto que já era JSON: o banco recebia
`"{\"a\":1}"` e gravava um texto entre aspas. Só não acontecia depois de o Drizzle tocar a
conexão, porque ele troca esse serializador por um que passa o texto como está. Conferido num
script e na suíte: na mesma conexão, a mesma linha sai string antes do Drizzle e objeto depois.

Por isso o defeito dependia de quem chegava primeiro no processo — e o webhook da Asaas e o
painel do operador não passam pelo Drizzle no começo da requisição. Depois de um deploy, a Asaas
reenvia de uma vez o que ficou na fila. **O que ele estragava:**

- **O registro das ações do operador** (`acoes_do_operador.detalhe`, desde 11/10). O "reativar"
  lê ali como a barbearia estava antes de sair do ar; com a string, não achava — e perguntava,
  como se ela tivesse sido tirada do ar fora do painel. A resposta ficava com quem estivesse na
  tela: "em dia" para uma que estava em teste a trazia de volta como paga, sem ter pago. E as
  últimas ações perdiam o *"estava no teste"* e os dias da extensão.
- **O corpo dos eventos da Asaas** (`webhook_events.payload`, desde 10/10). Até 12/10 nada do
  app lia dentro dele — só quem olhasse pelo `psql` (§4.14) —, mas as telas novas leem: o valor e
  o meio de pagamento, e os pagamentos do mês.

**Agora** é `::text::jsonb`, nos cinco lugares que mandavam só `::jsonb`
(`apps/barbearia/src/lib/cobranca.ts` e `apps/barbearia/src/lib/operadorBarbearias.ts`) e na
anotação, que já nasceu assim: o parâmetro vai tipado como texto, o driver o manda como está, e
o banco o lê como objeto — com ou sem Drizzle. A migration 0014 converte de volta as linhas que
o defeito gravou, nas duas tabelas; a que não é JSON — o corpo de webhook que não se leu, guardado
como texto de propósito — fica como está.

**Guarda:** `apps/barbearia/tests/jsonb-parametro.test.ts` reprova, em `src/`, parâmetro convertido
direto para json ou jsonb — pelo `::` ou pelo `CAST` —, e prova contra o banco, numa conexão que
o Drizzle não tocou, que `::text::jsonb` grava objeto e só `::jsonb` grava string. ⚠️ **A guarda
nasceu furada:** parava no primeiro `}` depois do `${`, e `${JSON.stringify({ texto })}::jsonb` —
com chave dentro do parâmetro — passava. Visto reintroduzindo o defeito na anotação; consertada no
mesmo dia, com o caso nos controles. Contra o build, o E2E das telas manda eventos da Asaas como as
primeiras requisições do processo e confere o corpo gravado como objeto, e tira uma barbearia do
ar antes de qualquer outra coisa passar pelo Drizzle; com o defeito de volta no build, 5
conferências ficaram vermelhas. A regra foi para o `CLAUDE.md`, junto da das datas em SQL cru.

### 2.37 ✅ `[TÉCNICO]` Dois agendamentos do mesmo barbeiro no mesmo horário: só o código impedia — o banco recusa desde 12/10/2026

**O que era:** quem garantia era só o código. O agendamento e o reagendamento entram numa fila
por barbeiro (`pg_advisory_xact_lock`) e conferem o conflito antes de gravar
(`apps/barbearia/src/lib/bookAppointment.ts` e `apps/barbearia/src/lib/reagendar.ts`). Funciona
enquanto todo caminho que grava horário passar pelos dois. Um caminho novo que esquecesse — ou
um defeito na conferência — marcaria dois clientes na mesma cadeira, sem erro nenhum. Era o
passo 7 que faltava (`ARQUITETURA-MULTI-TENANT-V1.md` §9), escolhido por você em 12/10.

**Agora o próprio banco recusa** (migration 0015, a trava `appointments_sem_horario_duplo`):
mesmo barbeiro, agendamento confirmado ou concluído, horários que se cruzam. Encostado não é
cruzado — o que termina às 10:30 e o que começa às 10:30 convivem —, e cancelado e falta não
ocupam a cadeira: é a mesma regra da conferência do código. A fila e a conferência continuam:
são elas que dão a mensagem certa. Quando a trava pega o que elas deixaram passar, o app traduz
a recusa no mesmo 409 do conflito — *"Horário não está mais disponível"* —, e não num 500
(`violouExclusao`, em `apps/barbearia/src/lib/api.ts`).

**Três coisas que o rascunho da arquitetura não previa** (`ARQUITETURA-MULTI-TENANT-V1.md` §7.1):

- **Os horários são texto**, herança do SQLite — o ISO em UTC do `toISOString()`, como
  `'2026-10-12T13:00:00.000Z'`. A trava precisa do instante, e o Postgres não aceita a conversão
  de texto para instante num índice. A migration cria `instante_utc()`, a mesma conversão
  declarada imutável — o que só é verdade porque o texto traz o `Z`. Daí a segunda regra,
  `appointments_horario_utc`: o formato do `toISOString()`, e o fim depois do começo. Rejeitado:
  trocar as colunas para `timestamptz` — mexeria em cada consulta que compara horário como texto,
  para o mesmo resultado.
- **Sem extensão:** a igualdade de barbeiro vai como `int4range(barber_id, barber_id, '[]')`, que
  o índice compara sem o `btree_gist` — extensão pede ao usuário do banco uma permissão que o do
  app pode não ter.
- **O banco pode já ter horário sobreposto.** O SQLite da sua máquina
  (`apps/barbearia/data/appointments.db`, de 06/09) tem **617 agendamentos e 7 pares do mesmo
  barbeiro que se cruzam**, de 25/05 a 03/06/2026, e nenhum horário fora do formato — conferido em
  12/10/2026. ⚠️ **Não é o histórico do Bayron:** 606 dos 617 são fictícios, do gerador de dados de
  demonstração (o `seed-relatorio-demo.mjs`, apagado no mesmo dia; marcados `[FICTICIO]`), e cada par é um agendamento de
  verdade e um fictício — o gerador gravava sem conferir conflito. Com pares assim, a trava não
  nasceria, e o boot pararia: todas as barbearias fora do ar pelo histórico de uma. Em vez disso,
  ela passa a valer a partir do fim do último par — ali, **03/06/2026 14:10 UTC** —, o histórico
  fica como estava, e o boot diz desde quando:
  *"ⓘ horário duplo: o banco recusa a partir de 03/06/2026 14:10 UTC"*. Sem par nenhum, como num
  banco novo, vale para tudo: *"✓ horário duplo: o banco recusa…"*. Se o SQLite de produção tem
  par, não se sabe daqui — o gerador tem um modo para rodar lá; a linha do boot diz no dia da
  migração (`ROTEIRO-MIGRACAO-PRODUCAO.md` §4.4). ⚠️ **Se o par mais recente ainda estiver por vir** — dois
  clientes já marcados na mesma cadeira —, a trava não vale até lá, e o boot avisa alto, com o que
  fazer: desmarcar um de cada par e rodar a 0015 de novo, que pode rodar quantas vezes precisar.

⚠️ **Horário gravado fora do formato também não para o boot** — fica fora da trava, e a regra
do formato entra valendo só para o que for gravado depois. Mas o Postgres confere a regra em toda
linha que muda: um agendamento desses **não aceita mais cancelar nem concluir** até o horário ser
corrigido. O boot conta quantos são. No SQLite da sua máquina, nenhum.

**Guarda:** `apps/barbearia/tests/horario-duplo.test.ts` — a recusa sem o código no meio, por
inserção direta e por duas conexões ao mesmo tempo, sem a fila; o encostado, o outro barbeiro, o
cancelado que volta, o mover por cima do próprio horário e o de outro; o formato. E, num banco
montado pelo boot até a 0014 com pares como os do SQLite da sua máquina e um horário torto, o boot de verdade
aplicando a 0015 sem tocar em nenhum agendamento, o corte, a recusa depois dele, as duas linhas do
boot e a migration rodando duas vezes; e o par marcado para daqui a dez dias, com o aviso alto e
o conserto. Em `apps/barbearia/tests/bookAppointment.test.ts`, a corrida: outro caminho grava sem
a fila e segura a transação aberta; o app passa pela conferência, para na trava esperando, e responde 409 quando a outra confirma — no agendar e no remarcar.
**19 defeitos reintroduzidos, um por vez:** os 17 que tinham de deixar a suíte vermelha deixaram;
o que tinha de deixar verde deixou — sem a fila e sem a conferência, o agendamento continua dando
409, porque o banco segura; e um passou, por ser equivalente com os dados de hoje (tirar o filtro
de formato da conta do corte não muda nada quando não há horário torto). **Contra o build**, no
banco de ensaio com o usuário do app — sem superusuário — e o RLS: o boot aplicou a 0015, e
pelo HTTP, a mesma corrida deu 409 no agendar e no remarcar, com o log do servidor limpo.

### 2.38 ✅ `[TÉCNICO]` O encaixe manual e a comanda pediam à rota do site — no painel central, 404 em toda barbearia — RESOLVIDO em 13/10/2026

**Achado no navegador**, conferindo a agenda do dia depois da limpeza do §2.27. O "Novo
agendamento" da agenda do dia — o encaixe de quem liga ou chega sem marcar — pedia os serviços a
`/api/services` e as vagas a `/api/slots`; a comanda (fechar o atendimento com serviço extra)
pedia os serviços à mesma `/api/services`. As duas rotas são do SITE: acham a barbearia pelo
endereço, de propósito — endereço desconhecido não calcula horário de ninguém. O painel mora num
endereço só, o `painel.<DOMINIO_BASE>`, que para elas não é barbearia nenhuma: a resposta era
**404 "Barbearia não encontrada"**, em toda barbearia. Na tela, o seletor de serviço ficava só com
"Selecione" — o dono não conseguia encaixar ninguém pelo painel —, e a comanda abria sem os
serviços extras, sem erro nenhum. As chamadas são de antes do monorepo (06/09), e nenhum teste
abria o encaixe.

**O que mudou:** a agenda pede os serviços a `/api/admin/services`, que já existia, e as vagas a
`apps/barbearia/src/pages/api/admin/slots.ts`, nova — as duas pela sessão (`tenantDaSessao`),
como toda rota do painel. As regras do dia são as da rota do site: de hoje a 30 dias, no fuso da
barbearia; barbeiro de outra barbearia é 404. *Rejeitado:* fazer as rotas do site aceitarem a
sessão — mexeria no portão que impede o site de calcular horário sem barbearia.

**Visto rodando**, no build, pelo painel central: o encaixe carrega o serviço e as vagas do dia (20)
e grava; a rota dos serviços da comanda responde com a lista. Guarda:
`apps/barbearia/tests/vagas-do-painel.test.ts` — o escopo da rota nova, e nenhuma tela do painel
chamando rota que acha a barbearia pelo endereço.

---

### 2.39 ✅ `[TÉCNICO]` Duas áreas principais, uma dentro da outra, em treze telas do painel — e nenhuma nas telas de entrar — RESOLVIDO em 13/10/2026

**O que era.** A área principal de uma página — a `<main>` — é a que o leitor de tela anuncia
como o conteúdo principal, e para onde ele pula quando a pessoa pede. O `AdminLayout` já tinha a
dele, em volta de toda tela do painel do dono; e treze telas — Início, Agenda do dia, Buscar
cliente, Reservas de produto, Serviços, Expediente, Bloqueios, Produtos, Combos, Galeria, Equipe,
Configurações e Relatórios — abriam outra por dentro: duas áreas principais, uma dentro da outra,
que o leitor de tela anuncia como duas. A regra do HTML é uma só por página, e nunca dentro de
outra. Já as quatro telas de entrar — a do dono (`/admin/login`), a da senha esquecida, a da senha
nova e a do operador — não tinham nenhuma: o atalho para o conteúdo não levava a lugar nenhum. As
telas do operador, a Assinatura e as do site já tinham uma só.

**O que mudou** (pedido por você em 13/10): a `<main>` de cada uma das treze telas virou um bloco
comum, com as mesmas classes — fica a do `AdminLayout`, a única. Nas quatro telas de entrar, o
bloco do formulário virou a `<main>`. Na tela, nada muda: o CSS e o JavaScript que vão ao navegador
saíram idênticos, byte a byte. *Rejeitado:* tirar a `<main>` do `AdminLayout` e deixar a de cada
tela — a Assinatura e toda tela nova ficariam sem nenhuma. Com ela no layout, a regra vale para
todas sem ninguém lembrar, como já era no painel do operador.

**Visto rodando**, no build, contra o banco de ensaio, no computador e no celular — as 24 telas do
painel, 4 de entrar, 14 do dono e 6 do operador: cada uma com uma área principal só, e o axe-core,
um verificador de acessibilidade de fora, sem nenhuma acusação nas regras das áreas da página —
antes, 34 das 48 fotos eram acusadas. As fotos de antes e de depois, comparadas pixel a pixel: 48
de 56 idênticas; as 8 diferentes mudaram só no que é dado vivo — o relógio de Configurações, o
processo na tela Sistema e as entradas no registro do operador, que as próprias fotos geram.
Guarda: `apps/barbearia/tests/area-principal.test.ts` — o layout que traz a `<main>` é o dono
dela, a página sem esse layout traz a sua, uma só, e componente nenhum abre outra.

~~**Visto e não mexido:** no site, três telas têm conteúdo fora de qualquer área — o botão
flutuante do WhatsApp na página inicial, um texto do `/agendar` e o topo do `/cliente/entrar`. É
a regra `region` do axe-core, de boa prática: o leitor de tela lê, mas quem navega pelas áreas
pula esses trechos.~~ ✅ *Consertado no mesmo dia, a seu pedido — e eram seis telas, não três:
§2.40.*

---

### 2.40 ✅ `[TÉCNICO]` Seis telas do site com pedaços fora de qualquer área — o topo de cinco e o botão do WhatsApp — RESOLVIDO em 13/10/2026

**O que era.** Uma página se divide em áreas que o leitor de tela anuncia e entre as quais ele
pula: o topo (`<header>`), a principal (`<main>`), o rodapé (`<footer>`), a navegação (`<nav>`)
e as áreas à parte (`<aside>`). O que fica fora de todas, ele lê na ordem, mas quem navega de
área em área — o atalho dele — passa por cima. No site, eram dois casos:

- **o topo de cinco telas** — o "Voltar" ou "Início" e o nome da barbearia —, num bloco comum: o
  agendar, a área do cliente (a de entrar e a de dentro), o link do horário (`/a/…`) e o portal;
- **o botão flutuante do WhatsApp**, na página inicial de toda barbearia.

No §2.39 eram três: só aquelas telas tinham sido testadas. Com todas as telas do site no
navegador, apareceram mais três com o mesmo topo — o portal, o link do horário e a área do
cliente por dentro. A página inicial, o 404, o cadastro e o site fora do ar já estavam certos.

**O que mudou** (pedido por você em 13/10): o topo das cinco telas virou `<header>`, com as mesmas
classes; o botão do WhatsApp ganhou uma área à parte com nome, `<aside aria-label="WhatsApp">`, sem
sair do lugar na página nem na ordem do teclado. *Rejeitado:* pôr o botão dentro da `<main>` — ele
passaria a vir antes do rodapé na ordem do teclado e na leitura.

**Visto rodando**, no build, contra o banco de ensaio, no computador e no celular, com o relógio da
página parado: o site de quatro barbearias, o de uma fora do ar, o agendar, a área do cliente — a de
entrar e, entrando, a de dentro —, o link do horário, o portal, o 404, o cadastro e o menu do celular
aberto, 25 fotos. O axe-core acusava 19; agora, nenhuma. As fotos de antes e de depois: 23 de 25
idênticas pixel a pixel; as duas da página inicial da `vinho` mudam até entre duas fotos da mesma
versão — o carrossel da galeria carrega as fotos num momento diferente a cada vez —, e com ele
escondido saem idênticas. O CSS e o JavaScript que vão ao navegador saíram idênticos, byte a byte.
Guarda: `apps/barbearia/tests/site-em-areas.test.ts` — o que fica fora da `<main>`, numa tela do
site, está num `<header>`, `<footer>`, `<nav>` ou `<aside>`, dela ou do componente que ela usa.

⚠️ **Achado no caminho:** o Tailwind lê também os testes, e uma classe dele escrita num teste entra
no CSS do site. Foi o que fez a primeira versão do teste — um `blur` de exemplo —, e o CSS mudou;
o exemplo virou uma classe inventada.

~~**Visto e não mexido**, para você decidir:~~ ✅ *Os três consertados no mesmo dia, a seu
pedido: §2.41.*

- ~~**no celular, o menu fechado só fica transparente** (`apps/barbearia/src/components/Header.astro`):
  os links dele continuam na ordem do teclado e na leitura do leitor de tela, invisíveis, e o botão
  que abre o menu não diz se ele está aberto ou fechado;~~
- ~~**o carrossel dos depoimentos anda mesmo com "reduzir movimento" ligado** no celular ou no
  computador (`apps/barbearia/src/components/Testimonials.astro`) — o da galeria respeita;~~
- ~~**o site de toda barbearia diz aos buscadores o mesmo horário e a mesma faixa de preço** — de
  segunda a sexta das 9h às 20h, sábado das 9h às 18h, "$$" —, qualquer que seja o dela: estão
  fixos no `apps/barbearia/src/layouts/Layout.astro`, à espera de o horário de vitrine ter
  estrutura. O Google pode usar esse horário.~~

---

### 2.41 ✅ `[TÉCNICO]` O horário que o site dizia ao Google, o menu do celular e o carrossel dos depoimentos — RESOLVIDOS em 13/10/2026

Os três do "visto e não mexido" do §2.40, consertados a seu pedido.

**1. O horário para os buscadores.** O site conta ao Google, num bloco escondido (o JSON-LD — os
dados da barbearia no formato que os buscadores leem), o horário e a faixa de preço. Os dois iam
fixos para toda barbearia: segunda a sexta das 9h às 20h, sábado das 9h às 18h, e "$$". Visto no
build: a barbearia de ensaio de Manaus mostra no próprio site "Segunda — Sexta: 09:00 — 19:00" — o
horário padrão do cadastro — e dizia ao Google que fechava às 20h. Agora o horário sai do horário de
vitrine, o mesmo que o site mostra (`apps/barbearia/src/lib/horarioDosBuscadores.ts`): o cadastro
escreve num formato que se lê sem dúvida, e o que o dono reescreve em Configurações também é lido
quando segue o jeito comum — "segunda a sexta", "9h às 19h", "Terça-feira — Sábado", o expediente
partido em duas linhas. **Na dúvida, nenhum horário:** basta uma linha que não se lê — "Seg a Sex",
dois horários na mesma linha, fechar antes de abrir — e o site não diz horário nenhum ao Google,
porque horário pela metade diria que a barbearia fecha nos dias que faltaram. Visto no build: com
"Seg a Sex — 9h às 19h" no horário de vitrine, o bloco sai sem horário, e o site continua mostrando o
texto do dono. A faixa de preço saiu, sem substituta.
*Rejeitados:* tirar o horário de vez — o site já mostra o horário, e o Google pede que o bloco
escondido diga o mesmo que a página; tirar do expediente da agenda — vitrine e agenda são coisas
diferentes por decisão (a D7, no `ARQUITETURA-PRODUTO-V1.md` §4); e, por ora, a faixa de preço tirada dos
preços dos serviços — pediria uma consulta a mais ao banco em toda página do site.

**2. O menu do celular.** Fechado, ele só ficava transparente: no teclado, cada volta pela página
passava por três links invisíveis — Serviços, Contato e Portal, na barbearia de ensaio —, e o leitor
de tela lia os três. Aberto, o contrário: a página por baixo dele continuava no teclado — onze paradas
escondidas atrás do menu. E o botão se chamava "Toggle Menu", em inglês, sem dizer se o menu estava
aberto. Agora o menu fechado e a página por baixo do menu aberto ficam inertes (`inert`: fora do
teclado e do leitor de tela, sem mudar a vista); o botão se chama "Menu" e diz se ele está aberto;
Esc fecha, e o foco volta ao botão. *Rejeitado:* esconder o menu fechado de vez (`display: none`) —
perderia o esmaecer de quando ele abre.

**3. O carrossel dos depoimentos** andava sozinho mesmo para quem pede ao sistema menos movimento; o da
galeria já respeitava. Agora respeita também: com "reduzir movimento", fica parado, e as setas e o
arrastar continuam funcionando. O carrossel só existe no site do Bayron — o único com depoimentos.

**Visto rodando**, no build, contra o banco de ensaio, antes e depois:

| Conferido | Antes | Depois |
|---|---|---|
| O horário que o Google lê, na barbearia de ensaio | seg–sex até 20h, sáb até 18h, "$$" | seg–sex até 19h, sáb até 18h — o que o site mostra |
| Paradas do teclado no menu fechado, em 30 Tabs | 6 | 0 |
| Links do menu fechado para o leitor de tela | 3 | 0 |
| Paradas do teclado atrás do menu aberto, em 20 Tabs | 11 | 0 |
| O botão diz se o menu está aberto | não | sim |
| Esc fecha o menu | não | sim, e o foco volta ao botão |
| Carrossel com "reduzir movimento", em 2,5 s | andou 76 px | parado — e a seta funciona |
| Carrossel sem o pedido | anda | anda |

As 25 fotos do site, de antes e de depois: 23 idênticas pixel a pixel, e as duas da página inicial da
`vinho` idênticas com o carrossel da galeria escondido (§2.40). O axe-core, com todas as regras, na
página inicial: nada novo. Guardas: `apps/barbearia/tests/horario-dos-buscadores.test.ts` (o que o
cadastro escreve volta igual, em 500 semanas sorteadas; o que é duvidoso não sai; o JSON-LD sem nada
escrito à mão) e `apps/barbearia/tests/site-teclado-e-movimento.test.ts` (o menu inerte, o botão, o
Esc; e todo carrossel que anda sozinho só começa sem o pedido de menos movimento).

**Visto e não mexido:** o axe-core, com todas as regras, acusa na página inicial um título fora de
ordem (`heading-order`) — um nível de título pulado. Já era assim antes.

---

### 2.42 ✅ `[TÉCNICO]` O servidor de desenvolvimento ligado antes das migrations novas: "Failed query" em toda página, sem dizer o que fazer — RESOLVIDO em 15/10/2026

**O que aconteceu, em 13/10/2026,** quando você foi testar: toda página dava *"Failed query: select
… "carencia_ate" … from "tenants""*. O `npm run dev` da sua máquina estava ligado desde as 16h03 de
12/10. Depois disso chegaram a `0015` (a trava do horário duplo, às 17h24) e a `0016` (a carência
estendida, às 20h37). O Astro recarrega o código sozinho; as migrations, não — o `npm run dev` só as
aplica quando liga (`predev`, desde 09/10). O código novo procurava a coluna da `0016`, e o banco
ainda não a tinha. Reiniciar resolveu. Em 09/10, quando o `npm run dev` ainda não aplicava
migration nenhuma, a `0007` tinha derrubado as páginas do mesmo jeito.

**O que mudou** (pedido por você em 13/10): no desenvolvimento, antes de qualquer rota que consulte
o banco, o `src/middleware.ts` compara a pasta `drizzle/` com o registro do que o banco já tem
(`schema_migrations`, o mesmo que o boot grava — `apps/barbearia/src/lib/bancoAtrasado.ts`).
Faltando alguma, toda tela vira uma página em português — *"O banco está atrás do código"* — com as
que faltam e o que fazer: Ctrl+C e `npm run dev` de novo. As rotas `/api/` recebem o mesmo em JSON,
e o terminal ganha uma linha. Quando alguém aplica as migrations por fora, a página sai sozinha em
até 2 segundos. Banco que não responde não conta como atrasado: aparece o erro de sempre. Em
produção não existe — o boot aplica tudo antes de o servidor subir, e o build nem leva o código.
*Rejeitados:* aplicar as migrations sozinho, do servidor ligado — quem aplica é o boot, num lugar
só, e DDL no meio de uma requisição é surpresa; e só traduzir o erro depois da falha — migration
que não quebra consulta passaria calada, como a `0015`: o banco de desenvolvimento aceitaria dois
agendamentos no mesmo horário sem ninguém saber por quê.

**Visto rodando:** um banco parado na `0014` e o servidor de desenvolvimento ligado sem o `predev`
— a página inicial, o `/admin` e o `/admin/login` mostram a tela, com a `0015` e a `0016`; o
`/api/services` responde o JSON; o terminal mostra a linha. Aplicadas as duas por fora, com o
servidor ainda ligado, as telas voltaram ao normal. No computador e no celular, com o contraste
medido: 14,5:1 no texto, 9,1:1 na caixa do que fazer. O build de produção não leva a tela. Guarda:
`apps/barbearia/tests/banco-atrasado.test.ts` — a conta, a tela, o lugar dela no middleware e a
leitura de um banco de verdade.

### 2.43 ✅ `[TÉCNICO]` O atendimento fechado com extras: a linha da agenda, o detalhe e o Início mostravam só o preço do serviço — RESOLVIDO em 15/10/2026

**O que aconteceu, em 15/10/2026,** testando o painel: você concluiu o corte de R$ 50 das 09:00 e
lançou mais R$ 30 na comanda. A linha continuou "R$ 50", e a receita do topo, R$ 130, já somava os
30. Cada tela fazia a sua conta. A receita da agenda do dia somava os itens da comanda dos
concluídos e a venda avulsa; a linha e o "Valor" do detalhe, não. E o "Receita prevista" do Início
(`apps/barbearia/src/pages/admin/index.astro`) somava no banco só o preço do serviço: no dia do seu
teste, a conta dele dá R$ 100 — o mesmo nome, outro número —, e o mesmo valia para os cards "Esta
semana" e "Este mês" e para o gráfico da semana. **Achados no caminho, do mesmo jeito:** a comanda de um agendamento de combo
dava um total sem o produto do combo, que a receita somava ao fechar; o histórico da ficha do
cliente mostrava cada visita sem os extras, e o "gasto total" da mesma ficha somava; e a linha
fechada sem recarregar ficava com a borda vermelha do "Atrasado" e a hora escura, até alguém
recarregar a página.

**O que mudou** (pedido por você em 15/10): uma regra só,
`apps/barbearia/src/lib/valorDoAtendimento.ts`. O concluído vale o serviço e os itens da comanda —
os extras e o produto do combo. O confirmado vale o serviço: o produto do combo, que nasce com o
agendamento, só conta quando o atendimento é concluído, a regra que o relatório do mês já seguia.
Cancelado e falta ficam fora da receita, e a linha mostra o preço do serviço, apagada. A receita é
a soma das linhas que contam, mais a venda avulsa. A agenda do dia faz a conta pela regra no
servidor e no navegador; o Início, com o que `apps/barbearia/src/lib/receita.ts` traz do banco; a
ficha do cliente, com a soma dos itens de cada visita. A comanda mostra o que já está no
agendamento ("já no agendamento") e o conta no total. E a linha que muda na hora sai igual à da
página recarregada: a aparência de cada situação mora num lugar só
(`apps/barbearia/src/lib/situacaoNaAgenda.ts`), usado pela lista e pelo script da página.
*Rejeitados:* mostrar na linha o serviço e os extras separados ("R$ 50 + R$ 30") — no celular a
linha não tem largura para isso, e o detalhe mostra o que o valor soma; e fazer a conta do Início
no banco, com `SUM` e `CASE` — seria uma segunda cópia da regra, que teria de mudar junto com a
primeira: o banco traz os atendimentos, e a regra decide.

**Visto rodando:** contra o build, no navegador, numa barbearia de teste com um corte de R$ 50, um
combo de R$ 50 com o produto de R$ 30 e R$ 25 de venda avulsa. Fechando a comanda do corte com a
barba de R$ 30, a linha passou a R$ 80, em cinza, sem recarregar — e igual depois de recarregar,
borda e cores inclusive. O detalhe diz "Corte masculino + Barba · … · R$ 80"; a comanda do combo
mostra o produto e fecha em R$ 80; a receita do topo e o "Receita prevista" do Início deram o mesmo
número, R$ 185; a ficha do cliente mostra a visita por R$ 80. O build anterior, no mesmo roteiro:
R$ 50 na linha, R$ 50 na comanda do combo, a borda vermelha depois de fechar e R$ 100 no Início.
Guarda: `apps/barbearia/tests/valor-do-atendimento.test.ts` — a regra, as telas fazendo a conta
por ela, e no banco: o Início, a comanda fechada pela rota de verdade e a ficha do cliente.

~~**Visto e não mexido:** a área do cliente (`apps/barbearia/src/pages/cliente/index.astro`) mostra
cada visita pelo preço do serviço, sem os extras — a página do agendamento (`/a/…`) já mostra o
total. Para o cliente a conta é outra, o que ele paga, combo incluído; fica para quando você quiser.~~
✅ *Ajustado no mesmo dia, a seu pedido.* Cada cartão da área do cliente mostra o que ele paga, ou
pagou: o serviço e todos os itens, o produto do combo inclusive, mesmo antes de concluído
(`totalParaOCliente`, em `apps/barbearia/src/lib/valorDoAtendimento.ts`) — o mesmo número da página
do agendamento. A consulta saiu da página para `apps/barbearia/src/lib/agendamentosDoCliente.ts`, onde
o teste a roda contra um banco de verdade. **Achado no caminho, consertado:** a página do agendamento
chamava todo item de "Para retirar na barbearia", e a barba lançada na comanda virava coisa para
retirar. O título agora é esse só no agendamento ainda não concluído, cujo único item é o produto do
combo; depois de concluído, "Além do serviço". **Visto rodando:** contra o build, entrando como um
cliente de teste — a visita concluída com a barba e o combo por vir, R$ 80 cada; a cancelada, R$ 40;
o cartão com o mesmo número da página do agendamento; e a barba "além do serviço". O build anterior,
no mesmo roteiro: R$ 50 nos dois cartões, e a barba "para retirar".

### 2.44 ✅ `[TÉCNICO]` Datas em inglês na área do cliente e no Início — "20 de Oct · Tue" — RESOLVIDO em 15/10/2026

**O que aconteceu, em 15/10/2026,** conferindo a área do cliente no navegador para o §2.43: os
cartões diziam *"20 de Oct · Tue"*. O `date-fns` escreve o nome do mês e do dia da semana em inglês
quando ninguém passa o português (`locale: ptBR`), e duas telas não passavam: a área do cliente
(`apps/barbearia/src/pages/cliente/index.astro`) e as listas de próximos agendamentos e de faltas do
Início (`apps/barbearia/src/pages/admin/index.astro`, *"16 de Oct"*). As outras duas que escrevem
nome — a página do agendamento e a da assinatura — já passavam.

**O que mudou:** as duas passam o português — *"20 de out · terça"*, *"16 de out"* —, e
`apps/barbearia/tests/datas-em-portugues.test.ts` reprova a próxima data que escrever nome de mês ou
de dia da semana sem ele. **Visto rodando:** contra o build, os quatro cartões do cliente de teste e
o Início em português; no build anterior, os mesmos em inglês.

### 2.45 ✅ `[TÉCNICO]` Configurações numa rolagem só, com nove blocos — RESOLVIDO em 15/10/2026, em abas

**O que aconteceu, em 15/10/2026,** testando o painel: *"essa tela de configurações está muito
longa"*. Eram nove blocos numa rolagem só — os textos, o contato, o endereço, as avaliações, a busca,
as imagens, a cor, o horário do site e a exportação —, 4.789 px de altura no computador (medido no
build, na barbearia de teste).

**O que mudou** (escolhido por você entre três: abas, blocos que abrem e fecham, e telas separadas no
menu): quatro abas, presas logo abaixo do topo do painel enquanto a página rola —
**Aparência** (os textos do site, as imagens e a cor), **Contato e endereço** (o WhatsApp, o
Instagram, o endereço com o mapa e o fuso, e o horário do site), **Google** (as avaliações e a busca)
e **Seus dados** (a exportação). No celular, a segunda se chama só "Contato", para as quatro caberem.
Um Salvar só grava as três primeiras de uma vez: os campos das abas escondidas continuam no
formulário. A aba com mudança ainda não salva ganha um ponto laranja. O "Título da seção de
produtos" saiu da busca para os textos do site — é texto do site, não do Google.

Uma tela em abas quebra três coisas em silêncio, e as três foram tratadas:

- **O link que levava ao campo.** O "corrigir o endereço" do Início já apontava para `#endereco`
  — e, com as abas, cairia num bloco escondido. Agora a tela abre a aba onde o bloco está e rola até
  ele. Cada item do medidor de completude e o link do fim do cadastro, que levavam ao topo da tela,
  passaram a apontar para o bloco — `#imagens`, `#avaliacoes`, `#horario-do-site`…
- **O campo que o Salvar recusa pode estar noutra aba.** A aba dele abre, o cursor vai para ele, com
  a borda vermelha, e o porquê fica ao lado do Salvar, que está sempre à vista. **Achado no caminho:**
  a mensagem saía com o nome interno do campo grudado — *"googleRating: A nota deve ser…"*. A rota
  (`apps/barbearia/src/pages/api/admin/settings.ts`) passou a mandar a mensagem limpa e o campo à
  parte.
- **O teclado e o leitor de tela.** As abas seguem o padrão de abas da W3C: as setas, Home e End
  andam entre elas, e o leitor de tela anuncia qual está aberta.

E uma frase que ficaria ambígua com as abas: o horário do site dizia que a agenda segue "a aba
Horários" — que no menu se chama **Expediente**. Agora diz isso.

**Visto rodando:** contra o build, no navegador, 23 conferências: as quatro abas por clique e pelas
setas; o `#endereco` abrindo Contato com o bloco logo abaixo das abas; o "Suba a logo" do Início
abrindo as imagens; o ponto acendendo ao mudar o WhatsApp e apagando ao desfazer; a nota 5,9 recusada
com a tela em Aparência — a aba Google abriu, com o cursor na nota e o porquê ao lado do Salvar; o
Salvar gravando a aba escondida; a logo enviada recarregando na mesma aba; no celular, as quatro abas
lado a lado, sem a página rolar de lado; sem erro de JavaScript. A aba mais longa tem 2.242 px — menos
da metade da tela de antes —; Contato, 2.102; Google, 1.090. O axe-core não acusa nada das abas.
Guarda: `apps/barbearia/tests/configuracoes-em-abas.test.ts`.

**Visto e não mexido:** as dicas debaixo dos campos são cinza-claro sobre fundo quase branco —
contraste de 2,5:1, abaixo dos 4,5:1 recomendados para leitura. Já era assim antes das abas; o
axe-core acusa 20 delas.

### 2.46 ✅ `[TÉCNICO]` A barra lateral do painel rolava junto com a página — RESOLVIDO em 15/10/2026

**O que aconteceu, em 15/10/2026,** testando Configurações: *"deixe essa barra lateral congelada, pra
quando rolar a tela pra baixo continuar vendo as funções"*. A lateral tinha a altura da página inteira
e rolava junto: no fim de uma tela longa — a aba Aparência de Configurações tem 2.242 px —, o menu
tinha subido e sumido, e para trocar de tela era preciso rolar tudo de volta.

**O que mudou:** no computador, a lateral tem a altura da janela e fica presa enquanto a página rola
(`apps/barbearia/src/layouts/AdminLayout.astro`). O menu que não cabe na janela rola por dentro, com
uma barra de rolagem fina e escura — a padrão do Windows seria uma faixa clara no meio da lateral
escura —, e o rodapé com o nome e o Sair fica sempre à vista. No celular, nada muda: é a gaveta que o
botão do topo abre. O painel do operador ganhou o mesmo
(`apps/barbearia/src/layouts/OperadorLayout.astro`): a lateral dele é a do barbeiro, por decisão de
12/10 (§3.9).

**Para o menu não rolar à toa:** o menu inteiro do dono pedia uma janela de 889 px de altura; agora,
853 (medido no build). Os grupos ficaram a 16 px um do outro, em vez de 20; o último perdeu a sobra de
baixo; e o Sair deixou de carregar a sobra da linha de texto em volta dele. Sem isso, numa janela entre
as duas alturas, o menu mostraria todos os itens e ainda rolaria uns pixels por dentro, só por causa de
espaço vazio. A sua, pela captura de 15/10, tem perto de 866 px — estimado pela foto, não medido.

**O que a lateral presa deixa à vista o tempo todo:** a ordem do que fica por cima. Ela fica acima da
barra de salvar de Configurações, que vai de ponta a ponta da tela — já ficava: item de flex com
`z-index` empilha mesmo sem posição, e no build anterior o Sair já era clicável por cima da barra — e
abaixo das janelas das telas (a venda de produto, o detalhe do agendamento, a comanda…), que escurecem
tudo, a lateral junto. O teste confere os dois lados em toda janela e toda barra fixa do painel.

**Visto rodando:** contra o build, no navegador, 29 conferências. Em Configurações rolada até o fim, a
900 px de altura: a lateral de cima a baixo da janela, com o Início, o Relatórios e o Sair à vista, e o
Sair clicável; as abas seguem presas abaixo do topo; o Salvar, clicável; o clique em Relatórios, com a
tela rolada, abre Relatórios. Na agenda do dia, a janela "Vender produto" por cima da lateral. A 600
px, o menu rolando por dentro — pela roda do mouse e pelo Tab, até o Relatórios —, com o Sair no
rodapé. A divisa: a 853 px o menu não rola, a 852 rola. No celular, a gaveta abrindo e fechando, sem a
página rolar de lado. No operador, a lateral presa na tela Sistema. Sem erro de JavaScript. O build
anterior, no mesmo roteiro, reprovou 12 delas. E as 23 conferências das abas de Configurações
(§2.45), de novo, passando. Guarda: `apps/barbearia/tests/barra-lateral-presa.test.ts`.

**Visto e não mexido:** no celular, com a gaveta aberta em Configurações, a barra de salvar não
escurece com o resto da tela — fica clara, por cima do véu —, e um toque no Salvar, ao lado da gaveta,
salva em vez de fechá-la. As duas têm o mesmo `z-30`, e a barra vem depois. Já era assim antes.

### 2.47 ✅ `[TÉCNICO]` O rodapé do site não acendia o dia de hoje quando o horário vinha agrupado — RESOLVIDO em 17/10/2026

**Era:** o rodapé destacava a linha do horário de hoje procurando "Segunda", "Sábado" ou
"Domingo" no rótulo. Mas o cadastro agrupa os dias seguidos com o mesmo horário
(`horarioDeVitrine`, em `apps/barbearia/src/lib/provisionarBarbearia.ts`): com segunda a sábado
iguais, a linha é "Segunda — Sábado", e no sábado nada acendia; com sábado e domingo fechados,
"Sábado — Domingo", e no domingo nada acendia. Achado na revisão de 16/10, rodando a função do
cadastro.

**Agora:** cada linha leva os dias que cobre, lidos como o JSON-LD os lê (`diasDoRotulo`, em
`apps/barbearia/src/lib/horarioDosBuscadores.ts`), e o rodapé acende toda linha com o dia de hoje
— no fuso da barbearia, como antes (`apps/barbearia/src/components/Footer.astro`). Rótulo que não
se lê sem dúvida não acende.

**Verificado:** o contrato entre os dois arquivos — as 128 combinações de dia aberto e fechado do
cadastro voltam com os dias certos (`apps/barbearia/tests/rodape-dia-de-hoje.test.ts`); e, contra
o build, num navegador com o relógio parado: o sábado acendendo "Segunda — Sábado", o domingo
acendendo "Sábado — Domingo", o domingo às 23:30 da barbearia — já segunda em UTC — ainda
domingo, e a segunda acendendo "Segunda — Sexta". O build do `881b969` reprova as quatro.

### 2.48 ✅ `[TÉCNICO]` O endereço do painel sem o `/admin` dava "Barbearia não encontrada" — RESOLVIDO em 17/10/2026

**Era:** a raiz de `painel.<domínio>` é a página inicial do SITE, e o painel não é barbearia
nenhuma: quem digitava o endereço do painel de cabeça, sem o `/admin`, recebia o 404 seco.
Achado na revisão de 16/10, contra o build.

**Agora:** a raiz do endereço do painel leva ao painel (302 para `/admin`, que sem sessão leva
ao login), e todo outro endereço sem barbearia segue no 404 — é ele que impede um domínio
qualquer apontado para o servidor de mostrar o site de alguém
(`apps/barbearia/src/pages/index.astro`). O "é o endereço do painel?" passou a morar ao lado do
`urlDoPainel`, em `apps/barbearia/src/lib/tenant.ts` — o mesmo que abre o painel do operador.
Guarda: `apps/barbearia/tests/raiz-do-painel.test.ts`; contra o build, o 302, a tela de entrar no
fim, o 404 de um endereço desconhecido e o 200 do site de uma barbearia.

> **§2.49 a §2.54 — a segunda revisão de 17/10/2026**, pedida por você ("revise o projeto e veja o
> que pode adiantar"): quatro revisões em paralelo — cobrança, contas e senhas, porta de entrada e
> operador, agendamento —, cada achado conferido no código antes de entrar aqui. Os que você
> escolheu consertar estão ✅ abaixo; os que ficaram, no §2.54. Cada conserto foi desfeito de
> propósito e o caso certo ficou vermelho: 30 reintroduções, as 30 pegas — três só depois de o
> teste ganhar o caso que faltava.

### 2.49 ✅ `[TÉCNICO]` O painel abria no endereço do site de qualquer barbearia — RESOLVIDO em 17/10/2026

**Era:** o rodapé do site tem "Painel Administrativo" com `href="/admin"`, e o portal leva a
`/admin/login` — no endereço do SITE. O painel funcionava ali, com o cookie nascendo nesse
endereço. Três efeitos:

1. **O §2.30 ficava sem efeito para quem entrava assim.** A conferência de origem compara `Origin`
   com `Host`, e ali os dois são o site. Um script no site da barbearia agia no painel dela — e lia
   as respostas: a exportação dos clientes, com nome, telefone e nascimento.
2. **Mistura de barbearias:** o login é global, a senha da barbearia B entrava pelo endereço da A,
   e o site da A, naquele navegador, passava a mostrar dados da B.
3. **Fora do ar, o dono ficava sem caminho até pagar:** o endereço dela mostra o aviso de
   "temporariamente indisponível" — o login nele também.

E duas coisas do mesmo lugar: o "Copiar link do cliente" da busca montava o link com o endereço
da página — no painel central, `painel.<domínio>/a/<token>`, que dá 404; e nenhuma tela do painel
dizia ao navegador que não pode ser emoldurada (o `/operador` dizia). Os subdomínios das
barbearias são o mesmo "site" do painel para o navegador: num iframe entre eles, o cookie
`SameSite=Lax` vai junto, e um clique no painel emoldurado sai do próprio painel. Explorável só
depois de um XSS num site — não se achou nenhum; é a segunda parede.

**Agora** (`apps/barbearia/src/lib/painelCentral.ts`, chamado pelo `src/middleware.ts` antes de
resolver barbearia):

- tela do painel (`/admin…`) pedida fora do endereço do painel: 302 para o painel, com o mesmo
  caminho; rota `/api/admin/…` ou `/api/auth/…` fora dele: 404. Só com o endereçamento configurado
  (`PAINEL_URL` ou `DOMINIO_BASE`) — no desenvolvimento numa porta só, o painel e a barbearia 1
  dividem o `localhost`;
- toda resposta sai com `X-Frame-Options: DENY` e `frame-ancestors 'none'`, menos onde a tela já
  disse o seu;
- a busca leva o endereço do site da barbearia (`urlDoSite`) para o link do cliente.

**Verificado:** `apps/barbearia/tests/painel-central.test.ts`; contra o build, no navegador: o
"Painel Administrativo" do site terminando no login do painel, a entrada, a busca com o endereço
do site, a agenda abrindo, o `/admin` do site em 302 e a exportação do site em 404, sem erro de
JavaScript.

⚠️ **O que muda para quem usa:** o barbeiro que tinha o endereço do site com `/admin` nos
favoritos cai no painel central — o mesmo login. E o Bayron, depois da migração: os barbeiros dele
entram por `painel.<domínio>`, não mais pelo endereço do site (`ROTEIRO-MIGRACAO-PRODUCAO.md` §5).

### 2.50 ✅ `[TÉCNICO]` O link de senha nova sobrevivia a outra troca, e o login aceitava força bruta distribuída — RESOLVIDO em 17/10/2026

**Era — o grave, confirmado rodando:** o link de "esqueci minha senha" continuava valendo depois
de a senha ou o e-mail mudarem por outro caminho — a Equipe, o script de suporte. O roteiro do
ataque: quem pega o painel aberto troca o e-mail do dono pelo dele e pede a senha nova; o dono
recebe o aviso no e-mail antigo (§4.17) e faz o que ele manda — senha nova pela Equipe, o e-mail de
volta —; dentro da hora, o link que o outro já tinha troca a senha de novo, e a conta é dele.

**E três do login do painel:**

- só havia limite por IP: com cem endereços, 500 tentativas a cada 15 minutos contra o mesmo
  WhatsApp — que é público;
- o telefone sem conta respondia na hora, o com conta levava ~250 ms (o bcrypt): a mensagem era a
  mesma de propósito, e o relógio dizia quem tem conta;
- a Equipe aceitava senha de 6 caracteres — o link de senha nova já pedia 8.

**Agora:**

- `cancelarPedidosDeSenha` (`apps/barbearia/src/lib/redefinicaoDeSenha.ts`) mata os links pendentes
  quando a senha muda pela Equipe ou o e-mail muda; o script de suporte apaga os dele. E a
  segunda parede: link pedido ANTES da última troca de senha não abre, por qualquer caminho que a
  troca tenha vindo;
- limite por conta, de qualquer IP: 10 tentativas a cada 15 minutos e 50 por dia, por WhatsApp
  (`LIMITE_DA_CONTA`, em `apps/barbearia/src/lib/rateLimit.ts`). ⚠️ **O preço:** quem souber o
  número tranca o dono por um tempo. A saída é o "esqueci minha senha": a senha trocada pelo link
  zera os dois contadores. A tela diz isso no 429;
- o telefone sem conta roda o bcrypt contra um hash de mentira, do mesmo custo;
- a Equipe pede 8 caracteres, como o link. As senhas de 6 que já existem continuam entrando.
  *Decidido na implementação — falta você confirmar.*

**Verificado:** `apps/barbearia/tests/senha-nova.test.ts` e `apps/barbearia/tests/login.test.ts`
(os dez IPs contra a mesma conta, o relógio do telefone sem conta, o limite zerado pelo link).

### 2.51 ✅ `[TÉCNICO]` A agenda aberta não via o que o cliente faz pelo link, e o agendamento tinha quatro brechas — RESOLVIDO em 17/10/2026

Achados rodando, numa barbearia de mentira em cada fuso:

1. **A agenda do dia aberta não mostrava o desmarcar nem o remarcar pelo link.** Ela recarrega
   quando muda a resposta de `api/admin/appointments/count.ts` — a contagem e o maior
   `last_modified_at` —, e o link não grava esse campo. Sem e-mail em produção (§4.17), era a única
   forma de o dono ficar sabendo. E no dia sem nenhum agendamento, o primeiro que chegava nunca
   recarregava a tela. **Agora** a resposta é a assinatura do dia (um hash de cada linha: status,
   horário, barbeiro, notas, quem mexeu) e a tela marca o ponto de partida por um sinal próprio
   (`apps/barbearia/tests/agenda-atualiza.test.ts`).
2. **Barbeiro desligado continuava com vagas, e o link remarcava com ele** — o cliente ia a um
   horário com quem não trabalha mais lá. **Agora** `getAvailableSlots`
   (`apps/barbearia/src/lib/slots.ts`) não dá vaga a barbeiro desligado, e o remarcar pelo link
   recusa com "desmarque e agende de novo". Desmarcar continua valendo.
3. **Vagas erradas:** agendamento que começou antes da janela (o dono mudou o expediente depois
   dele) não ocupava a janela, e o site oferecia o horário por cima — o cliente preenchia tudo e
   levava 409; e a remarcação calculava as vagas com a duração ATUAL do serviço, gravando com a do
   agendamento. **Agora** a conta é de sobreposição, e remarcar usa a duração do agendamento.
4. **O combo de segunda remarcado para sexta levava o desconto** — o caminho que o §2.16 diz que o
   link editado à mão não contorna. O agendamento não guarda o combo, então **agora** o combo
   (marcado pela nota, `MARCA_DO_COMBO` em `apps/barbearia/src/lib/bookAppointment.ts`) só remarca
   para o mesmo dia da semana. *Guardar o combo no agendamento pediria migration; ficou para
   quando o combo tiver mais de um dia por semana em uso.*
5. **O e-mail do agendamento novo com combo** dizia "Corte — R$ 32" e não falava do produto: o
   barbeiro não sabia que havia pomada a separar. **Agora** traz os itens e o total para o cliente
   (`apps/barbearia/src/lib/avisoDeAgenda.ts`, com `totalParaOCliente`).

**Verificado:** `apps/barbearia/tests/agenda-revisao.test.ts`, com o processo em UTC e a barbearia
em Fortaleza.

### 2.52 ✅ `[TÉCNICO]` Domínio próprio fora do ar podia mostrar outra barbearia — RESOLVIDO em 17/10/2026

**Era:** com a barbearia do domínio próprio fora do ar, o resolvedor caía no primeiro pedaço do
endereço como se fosse um slug: `barbeariadamaria.com.br` fora do ar servia a barbearia de slug
`barbeariadamaria`, e os clientes de uma agendavam na outra. Hoje não pegava ninguém — o único
domínio próprio é o do Bayron, e `bayron` é reservado. **Agora** domínio próprio é de uma barbearia
só, no ar ou não (`resolverHost`, em `apps/barbearia/src/lib/tenant.ts`); fora do ar, mostra o
aviso dela. Guarda: `apps/barbearia/tests/host-tenant.test.ts`.

### 2.53 ✅ `[TÉCNICO]` Na cobrança: o pagamento antigo tirava do atraso, e o que pede mão não chegava ao operador — RESOLVIDO em 17/10/2026

1. 🔴 **O pagamento de outra cobrança tirava do atraso.** No cartão, o `PAYMENT_RECEIVED` chega
   ~32 dias depois do `PAYMENT_CONFIRMED` (documentação da Asaas, conferida em 17/10/2026) — depois
   do vencimento seguinte. A mensalidade de novembro falhava, a barbearia entrava na carência, e o
   aviso de dinheiro disponível da de outubro a punha em dia: o site ficava no ar sem pagar até a
   falha seguinte, um mês depois. O mesmo com a contestação ganha, que volta como pagamento.
   **Agora**, atrasada, a barbearia só sai do atraso quando é paga a cobrança que falhou
   (`cobrancasQueFalharamSemPagar`, em `apps/barbearia/src/lib/cobranca.ts`, lendo o próprio
   registro do webhook).
2. 🟠 **O que o webhook manda "tratar à mão" não aparecia em tela nenhuma.** O estorno e a
   contestação ficavam com o desfecho `alerta: …`, e as duas cópias da regra do "pede olho" do
   operador não tinham o `alerta`. **Agora** a regra é uma só (`DESFECHOS_QUE_PEDEM_OLHO`, em
   `apps/barbearia/src/lib/operadorBarbearias.ts`), e um teste reprova desfecho com "tratar à mão"
   que ela não pegue.
3. 🟠 **A assinatura removida com a barbearia fora do `active` era descartada.** O operador tira do
   ar e remove a assinatura na Asaas, como o §3.9 manda; ao reativar, ela ficava em dia sem
   assinatura nenhuma — no ar para sempre, de graça. **Agora** pede olho, e, tirada do ar ou
   encerrada, ganha a saída marcada para o fim do período pago, que vale se for reativada.

**Verificado:** `apps/barbearia/tests/cobranca.test.ts`. Um caso antigo pagava outra cobrança para
tirar do atraso — o caso foi acertado para pagar a que falhou: ele guardava o defeito.

### 2.54 🟡 `[TÉCNICO]` O que a revisão de 17/10/2026 achou — decidido por você em 18/10, quase tudo feito (§2.55)

~~Esperando você: o cancelar que removia a assinatura da outra barbearia do mesmo dono; o cancelar
que dava um mês grátis; o telefone de barbeiro preso para sempre; o cadastro que dizia se um
telefone tem conta; a sessão do cliente que valia em outra barbearia; reativar um barbeiro
ressuscitando as sessões dele; o link mexendo em horário que já passou.~~ ✅ **Os sete, decididos
por você em 18/10/2026 e feitos no mesmo dia — §2.55.**

**O que continua registrado, sem conserto:**

- 🟡 **Cancelar com a assinatura ligada já removida** falha sempre (404 da Asaas) ou tira do ar na
  hora; e o cancelar que cruza com uma falha de cobrança remove a assinatura sem gravar a saída.
  Janelas pequenas.
- 🟡 **O `SUBSCRIPTION_DELETED` vindo de fora do painel** marca a saída pelo `nextDueDate` do
  evento — o mesmo mês a mais do cancelar, que no cancelar foi consertado (§2.55). Depois da remoção
  a Asaas apaga as cobranças pendentes, e não há mais de onde ler a data certa. Raro: é a remoção
  feita à mão no painel da Asaas.
- 🟡 **Quem faz o teste grátis ainda pode cadastrar o WhatsApp de outra pessoa como barbeiro.**
  Desde §2.55 o dono do número consegue se cadastrar assim que aquele barbeiro for desligado — e o
  operador pode desligá-lo —, mas nada prova que o número é de quem o cadastrou.
- *Hipóteses, não conferidas:* em Manaus e no Acre, entre 22h/23h e meia-noite, o Checkout manda à
  Asaas uma data que já é "ontem" em Brasília; o `past_due_since` grava a hora em que o evento foi
  processado, não o vencimento — com a fila parada dias, a carência começa atrasada; e o mapa do
  limite de tentativas (`rateLimit.ts`) nunca descarta entrada vencida.

### 2.55 ✅ `[TÉCNICO]` As sete decisões de 18/10/2026 — FEITAS no mesmo dia

Você respondeu, item a item, o que o §2.54 esperava. Cada conserto foi desfeito de propósito e o
caso certo ficou vermelho — 17 reintroduções, as 17 pegas, uma só depois de o teste ganhar o caso.

1. 🔴 **"Cada barbearia é independente, mesmo com o mesmo dono."** O cancelar, sem a assinatura
   ligada, removia TODAS as assinaturas do cliente da Asaas — a da outra barbearia do mesmo dono ia
   junto. **Agora** só remove a comprovadamente desta: a ligada, ou, entre as do cliente, a que traz
   a referência `barbearia:<id>` ou um Checkout dela. Nenhuma: não remove nada, e a tela diz para
   falar com o suporte (`cancelarAssinatura`, em `apps/barbearia/src/lib/cobranca.ts`).
2. 🔴 **O cancelar dava um mês grátis** — feito agora, como você escolheu, sem esperar o sandbox. O
   fim do período pago é o vencimento da cobrança PENDENTE mais antiga da assinatura, lida na Asaas
   antes de remover (`GET /subscriptions/{id}/payments?status=PENDING`); sem nenhuma pendente, o
   `nextDueDate`, como antes (`vencimentoQueNaoVaiHaver`). ⚠️ O formato da resposta é o da
   documentação, **não conferido no sandbox** — é uma das perguntas do §4.14.
3. 🟠 **O telefone de barbeiro: "deixe evitável".** Único só entre os barbeiros ATIVOS (migration
   0017: `barbers_phone_ativo_uq` no lugar de `barbers_phone_uq`), e o dono edita o WhatsApp de
   login na Equipe. Desligado na barbearia A, o barbeiro entra na B, e o número dele serve para
   cadastrar a barbearia própria. Reativar em A com o número já ativo em outra é recusado, com o
   que fazer ("troque o WhatsApp dele antes de reativar"). O login e o "esqueci a senha" acham o
   ativo.
4. 🟡 **O cadastro não diz mais se um telefone tem conta sem criar nada:** a conferência do telefone
   passou para depois de todas as outras (`apps/barbearia/src/lib/provisionarBarbearia.ts`). Só o
   formulário que, sem conta, criaria a barbearia ouve "este WhatsApp já é o login de outro
   barbeiro".
5. 🟡 **A sessão do cliente vale só na barbearia em que ele entrou:** o cookie guarda a barbearia
   (`apps/barbearia/src/lib/customerSession.ts`). O de antes, sem ela, não vale mais — quem estava
   dentro entra de novo uma vez.
6. 🟡 **Desligar derruba as sessões abertas do barbeiro;** reativar não as ressuscita.
7. 🟡 **O link do cliente trava no início do horário:** depois dele, o link só mostra, e diz para
   falar com a barbearia pelo WhatsApp; desmarcar e remarcar respondem 409 com a mesma frase
   (`apps/barbearia/src/lib/linkDoCliente.ts`). Antes do horário, nada muda.

**Verificado:** `apps/barbearia/tests/telefone-evitavel.test.ts`,
`apps/barbearia/tests/link-do-cliente.test.ts`, e casos novos em `apps/barbearia/tests/cobranca.test.ts`
e `apps/barbearia/tests/cadastro.test.ts`; a 0017 aplicada pelo boot de produção sobre um banco
parado na 0016, com o backup de antes, e rodando de novo sem nada a fazer.

⚠️ **O que muda para quem usa:** o cliente logado em "Meus agendamentos" entra de novo uma vez; o
dono que editar alguém da Equipe sem WhatsApp precisa preenchê-lo — é por ele que se entra.

### 2.56 ✅ `[TÉCNICO]` A varredura de 26/10/2026 — os escolhidos por você, CONSERTADOS no mesmo dia

Cinco revisões em paralelo sobre o `1b44f44` — o código de 18 a 26/10, o cadastro e o site de vendas,
o painel do dono, a operação e os documentos —, cada achado conferido no código e quase todos
reproduzidos. **O escopo por barbearia aguentou em tudo:** nenhum achado vaza dado de cliente de uma
barbearia para outra. Você escolheu os três primeiros grupos:

**1. 🔴 O app inteiro congelava** (`src/db/index.ts`). `comTenant` reservava uma conexão do pool para
a requisição e, no meio dela, `sqlConn`/`dbDono` pediam outra ao mesmo pool — trocar o fuso, a tela
de assinatura, o cancelar. Com `max` requisições assim ao mesmo tempo, cada uma esperava uma
conexão que só as outras liberariam, sem prazo: **reproduzido**, 12 trocas de fuso simultâneas
deixaram todas as barbearias sem resposta até reiniciar o container; com pool de 1, bastava uma.
Agora: **dois pools** — as reservadas (`DATABASE_POOL_MAX`, 10) e as do dono
(`DATABASE_POOL_DONO_MAX`, 5) —, e quem segura uma reservada nunca espera por outra reservada;
**prazo** de 15 s para conseguir conexão (`DATABASE_ESPERA_MS`), com a conexão que chega atrasada
devolvida ao pool; e um **`HEALTHCHECK`** no Dockerfile, com 15 minutos de partida para não matar o
container no meio do backup do boot. ⚠️ A soma dos dois pools tem de caber no `max_connections` do
Postgres. Guarda: `tests/pool-sem-trava.test.ts` e `tests/deploy.test.ts`.

**2. O painel** (`tests/painel-fechar-e-propagar.test.ts`):
- **Serviço criado no painel não aparecia no site** — nascia sem barbeiro em `barber_services`. Agora
  nasce ligado a cada barbeiro ativo, com 30 minutos, editáveis na mesma tela.
- **Fechar a comanda duas vezes ao mesmo tempo lançava os extras em dobro.** A condição
  `status = 'confirmed'` passou para dentro do UPDATE, e a transação para se ele não pegar a linha.
  O mesmo na falta.
- **"Faltou" e "concluído" valiam para horário futuro**, e a falta liberava a vaga sem volta. Agora a
  falta só depois do início (`lib/fecharAtendimento.ts`), e o botão de falta pede confirmação, como o
  cancelar. **O concluído, decidido por você no mesmo dia:** em qualquer hora do **mesmo dia**, no fuso da
  barbearia, e **sempre no horário que foi marcado** — concluído mais cedo, o agendamento aparece
  concluído no horário original, e a vaga **continua ocupada**: o site não a oferece a mais ninguém.
  *Rejeitados:* uma hora antes do início (a primeira versão, de hoje), porque o barbeiro que atendeu bem
  mais cedo teria de remarcar antes de concluir; e, também de hoje, mover o agendamento para quando o
  atendimento aconteceu e liberar o resto do horário — você preferiu o horário marcado e a vaga presa.
- **O barbeiro comum reescrevia o cliente nos agendamentos dos colegas** — e telefone e nascimento
  são o login da área do cliente. Agora propaga só nos dele; o dono, em todos.
- **Data de nascimento que não existe** (31/02) passava na correção e no encaixe, e trancava o cliente
  para fora. Agora é recusada.
- **O portal do cliente entrava em redirecionamento sem fim** quando a sessão não achava mais
  agendamento (o dono corrigiu a data de nascimento, por exemplo). Agora o cookie é apagado.

**3. Os documentos:** o exemplo do campo de WhatsApp das Configurações — que todo dono novo vê — usava
o número que os documentos chamavam de "o real do Bayron"; trocado por um de exemplo. ✏️ *Esclarecido
por você no mesmo dia: era um número de teste, não de ninguém.* **E era o contato do site de vendas**
(`apps/vendas/src/config.ts`): todo botão de WhatsApp da landing, da demonstração e do formulário
levava o interessado a um número de teste. Agora leva ao seu. E as afirmações que alguém ia seguir: a D2 inteira
"valendo" (o `settings.id = 1`), o passo 6 "aplicado" sem dizer que é por endereço, o plano anual e o
aviso de 30 dias como vigentes, o site de vendas como dono do cadastro e da cobrança, "o Dockerfile
não mudou", o README mandando para a fila velha, o telefone "único no mundo", referências
`arquivo:linha` em seção viva, números velhos e o §3.13 dentro do §4.

**Verificado:** a suíte, **1251 de 1251** em 107 arquivos, contra PostgreSQL 16; o `astro check` com zero
erro nos dois apps; 19 defeitos reintroduzidos de propósito, os 19 vermelhos; e, contra o build, o
comando do `HEALTHCHECK` (0 com o app no ar, 1 na porta errada), o serviço criado no painel aparecendo
no site e o portal do cliente respondendo 302 com o cookie apagado em vez do loop.

**Depois do teste à mão, seu, no mesmo dia** — os cinco passaram, e a tela mostrou três coisas:
- **O aviso da correção do cliente mentia para o barbeiro comum** ("propaga pra todos os
  agendamentos"): agora diz, para o dono, que vale para todos os agendamentos da cliente e, para o
  barbeiro comum, que vale só para os dele — nos dos colegas, quem corrige é o dono.
- **Concluir e falta ficavam clicáveis quando o servidor ia recusar** — o barbeiro escolhia extras na
  comanda e só no fim levava o erro. Agora os dois botões ficam desligados, com o motivo escrito:
  concluir só no dia do horário (ou depois), falta só depois de o horário começar.
- ✅ **Decidido por você: o barbeiro comum vê o histórico INTEIRO da cliente na barbearia** — também os
  atendimentos dela com os colegas (data, serviço, valor). Ajuda a atender bem. *Rejeitado:* cada
  barbeiro ver só os próprios atendimentos. Não é defeito: não "conserte".

**O que a varredura achou e ficou para depois** — o cadastro (antes de abri-lo), o site de vendas
(antes de publicá-lo), a operação e os menores — está registrado fora deste repositório, que é
público, no projeto do claude.ai (`claude/VARREDURA-26-10.md`).

### 2.57 ✅ `[TÉCNICO]` O cadastro, antes de abrir — os quatro da varredura de 26/10/2026, CONSERTADOS no mesmo dia

Achados da varredura (`claude/VARREDURA-26-10.md`, no projeto do claude.ai), escolhidos por você:

- **O limite travava o dono por uma hora depois de tentativas que falharam.** Era um só, de 5 por hora,
  e contava todo pedido: quem tentava quatro endereços já tomados levava 429 no quinto, válido — e
  atrás de 4G o endereço de rede é de muita gente. Agora são dois: **5 barbearias criadas por hora**
  (conta só depois de dar certo) e **30 tentativas por hora** no total, o teto de quem testa endereços
  ou WhatsApps em massa. A mensagem diz em quantos minutos tentar de novo.
- **O e-mail de boas-vindas servia para mandar golpe.** O endereço não é confirmado, e o assunto levava
  o nome da barbearia e a saudação o nome do dono — texto livre: dava para mandar, do remetente do
  produto, "URGENTE: regularize em http://golpe…" para qualquer pessoa. Agora **nada digitado no
  formulário entra no e-mail**: o assunto é fixo, a saudação também, e o resto é o que o sistema monta.
  *Não feito:* confirmar o e-mail antes de mandar — continua o desenho de 08/10 (§4.17).
- **O `/cadastrar` funcionava no endereço de qualquer barbearia**, e o cookie de dono nascia ali:
  aquele navegador passava a ver a barbearia nova no site da outra. Agora é caminho do painel, como o
  `/admin` (§2.49): a tela vai para o painel, a rota responde 404.
- **O 404 mostrava a barbearia 1 no endereço de outra**, nos caminhos que o middleware deixa passar
  sem barbearia (`/api/tarefas/`, `/api/asaas/`, `/operador/`…): nome, telefone e endereço dela, com o
  JSON-LD. Agora, sem barbearia na requisição, o 404 é seco.

**Verificado:** os testes novos (`tests/cadastro.test.ts`, `tests/painel-central.test.ts`,
`tests/404-sem-barbearia.test.ts`), cada conserto desfeito de propósito e o caso certo vermelho; e,
contra o build: quatro endereços tomados e o válido passando, o `/cadastrar` do site indo para o painel
e o 404 seco em `/api/tarefas/x`.

### 2.58 ✅ `[TÉCNICO]` O concluído sem risco na agenda, e o formulário antigo do site de vendas fora — decididos por você em 26/10/2026

- **O nome do atendimento concluído não é mais riscado** na agenda do dia: riscado parecia desmarcado
  para quem bate o olho. Ele fica só mais claro, com o "✓ Concluído" ao lado; riscado continua o
  cancelado e a falta (`nomeRiscado`, em `apps/barbearia/src/lib/situacaoNaAgenda.ts`).
- **O `/onboarding`, o `/obrigado`, o `/entrar` e o `/envios` saíram do site de vendas** — o formulário e
  a caixa de entrada da montagem assistida, que o autoatendimento substituiu (§4.15). A varredura achou
  que o formulário aceitava 30 arquivos de 15 MB de qualquer pessoa, sem senha nem limite, com a
  extensão que ela quisesse — enchia o disco —, e que o `/obrigado` público prometia "eu monto o seu
  site". Com eles saíram o banco SQLite do site de vendas e o `better-sqlite3`. ⚠️ **O arquivo do banco
  na sua máquina não foi tocado** (`apps/vendas/data/produto.db`, com os 6 envios de 30 e 31/08) — o
  código que o lia é que saiu; ele continua no histórico do git.

**Verificado:** contra o build do site de vendas, `/`, `/demo` e `/acessar` respondem, e as quatro
telas e as rotas antigas dão 404; o conferidor de tipos com zero erro; o `npm ci` com o npm 10 e o 11, e o
`npm audit --omit=dev` com zero.

### 2.59 ✅ `[TÉCNICO]` O telefone preso na barbearia fora do ar e o backup interrompido — os dois últimos da varredura de 26/10/2026, CONSERTADOS no mesmo dia

**O telefone preso.** Desde a 0017 o WhatsApp de login é único só entre os barbeiros ativos. Mas a
barbearia que sai do ar — o teste abandonado, a cobrança que não voltou — continua com a equipe ativa,
e o dono fora do ar só alcança a tela de assinatura: o funcionário dela não entrava em outra barbearia
nem cadastrava a sua. Só pelo `psql`.

- **Na ficha da barbearia, no painel do operador: "Liberar os telefones da equipe"** — só quando ela
  está fora do ar ou encerrada. Desliga os barbeiros dela, **menos o dono**, derruba as sessões deles,
  como o desligar da Equipe, e grava no registro quem foi desligado (`liberarTelefones`, em
  `apps/barbearia/src/lib/operadorBarbearias.ts`; a ação nova no registro é a **migration 0018**).
- **No ar, recusa:** quem desliga a equipe de barbearia no ar é o dono, na Equipe. Sem ninguém além do
  dono, diz que não há telefone preso.
- **Volta atrás:** se a barbearia voltar ao ar, o dono religa quem quiser na Equipe — desde que o número
  não tenha virado o login de outro barbeiro ativo nesse meio-tempo.
- **Decidido na implementação — ⚠️ falta você confirmar:** o botão não pede confirmação, como o
  estender e o reativar; só o "tirar do ar" pede que se digite o endereço. Errar aqui desliga
  funcionários de uma barbearia que já está fora do ar, e o dono religa. **O dono nunca é desligado:**
  o telefone dele continua preso enquanto a barbearia existir — se ele quiser cadastrar outra, é
  outro caso, ainda sem saída pelo painel.

**O backup interrompido.** O `pg_dump` e o `tar` gravavam direto no nome final. Um redeploy no meio
do backup deixava no disco um `.sql.gz` truncado com o nome de um bom: contava como o mais recente, o
backup do boot era pulado por 12 horas e a tela de Sistema o mostrava como o último. Agora o arquivo
em gravação termina em `.parcial` e só ganha o nome final depois de terminar bem; o que falha sai na
hora, e o `.parcial` de um backup que morreu no meio sai na retenção depois de 6 horas
(`apps/barbearia/scripts/backup.mjs`). Vale para o diário, para as fotos e para o backup de antes das
migrations. **No mesmo arquivo:** `BACKUP_RETENTION_DAYS=0` apagava o backup recém-feito, e um valor
que não fosse número nunca apagava nada — os dois agora valem 30, a mesma leitura da tela de Sistema.

**Verificado:** 110 arquivos, **1278 de 1278** contra PostgreSQL 16; o `astro check` com zero nos dois
apps; 18 defeitos reintroduzidos, os 18 vermelhos — um só depois de o teste ganhar o caso da
barbearia encerrada; o `kill -9` de verdade num processo fazendo backup — o que sobra não conta como
recente, e o backup seguinte não é pulado (`apps/barbearia/tests/backup-interrompido.test.ts`); a 0018
aplicada pelo boot de produção sobre um banco na 0017, com o backup de antes; e contra o build, no
navegador, o botão ausente na barbearia no ar, presente na fora do ar, o barbeiro desligado, o dono
não, a linha no registro e, na segunda vez, a recusa.

### 2.60 ✅ `[TÉCNICO]` O servidor que não parava e a confirmação escondida — da revisão de 27/10/2026, CONSERTADOS no mesmo dia

A revisão antes do primeiro deploy (o relatório mora no projeto do claude.ai, porque descreve fraquezas)
não achou nada que impeça o deploy. Dos erros que achou, estes dois foram consertados antes dele:

- **O servidor não atendia o pedido de parar.** O `sh` do Alpine passava o servidor a processo 1 do
  container, e o Linux não entrega SIGTERM a processo 1 que não o trata: todo redeploy esperava o prazo
  do orquestrador (~10 s) e acabava em SIGKILL, cortando o que estivesse em andamento. Agora o processo 1
  é o `tini`, com `-g`, que repassa o sinal ao servidor e aos dois daemons (`apps/barbearia/Dockerfile`).
  ⚠️ O servidor para na hora, mas **não espera** as requisições em andamento terminarem — isso pediria
  tratar o sinal no app.
- **Na agenda do dia, a confirmação de "Faltou" e de "Cancelar" abria atrás do detalhe do
  agendamento**: as duas janelas no mesmo `z-50`, e o detalhe vem depois no HTML. O botão "Sim, faltou"
  não recebia o clique. Veio com a confirmação da falta de 26/10 (§2.56). Agora ela abre por cima
  (`z-[60]`).

**Verificado:** 111 arquivos, **1280 de 1280** contra PostgreSQL 16; o `astro check` com zero; os dois
consertos desfeitos e o caso vermelho; o CMD do Dockerfile rodado com o `sh` do Alpine (busybox 1.36.1)
e o `tini` como processo 1 num espaço de processos à parte — o pedido de parar derruba o servidor e os
dois daemons em ~120 ms (antes: vivo e respondendo 5 s depois, só o SIGKILL o derrubava); e, no
navegador contra o build, a confirmação por cima, o clique no "Sim, faltou" e a falta gravada.
⚠️ **Não conferido aqui: o `docker build`** — não há Docker na nuvem. O job `imagem` do CI é quem prova
que o pacote `tini` do Alpine instala o `/sbin/tini`.

### 2.61 ✅ `[TÉCNICO]` O resto dos erros da revisão de 27/10/2026 — CONSERTADOS em 28/10, a seu pedido

- **Migration que falha não enche mais o disco.** O boot que sai com erro é reiniciado sem parar pelo
  orquestrador, e cada volta tirava mais um dump "antes-da" — a retenção só roda no daemon, que nesse
  ciclo nunca sobe. Agora a volta seguinte reaproveita o dump feito há menos de 6 horas e diz isso no
  log (`backupRecente`, em `apps/barbearia/scripts/backup.mjs`; `scripts/startup.mjs`).
- **Ninguém de fora tranca mais o dono fora do painel.** O limite por conta contava antes de conferir a
  senha, inclusive a certa, e o login é o WhatsApp que está no site do dono: com dois IPs, qualquer
  pessoa o trancava. Agora:
  - **o aparelho onde o número já entrou** ganha um cookie lacrado (`__fadeline_aparelho`, um ano, só em
    `/api/auth/`), e nele o limite por conta não vale — o por IP e o por IP + número continuam
    (`apps/barbearia/src/lib/aparelhoConhecido.ts`);
  - **a tentativa certa é devolvida** aos limites (`devolverTentativa`, em `src/lib/rateLimit.ts`): o
    Wi-Fi da barbearia não se tranca mais entrando várias vezes;
  - **o "esqueci a senha" não recusa mais** o quarto pedido do mesmo número na hora: responde igual e não
    manda nada — os pedidos anteriores já levaram o link ao e-mail do dono.
  ⚠️ **Num aparelho novo, a conta trancada continua trancada** — é o que segura a força bruta espalhada.
- **O e-mail de agendamento não leva mais o nome do cliente**, no assunto nem no texto: era texto livre de
  qualquer pessoa no site, saindo com o remetente do produto. O telefone vai, só com dígitos, e o nome
  está na agenda (`src/lib/avisoDeAgenda.ts`). ⚠️ **Falta, antes do `CADASTRO_ABERTO`:** o e-mail do
  dono não é confirmado, e quem se cadastra escolhe o nome da barbearia, dos serviços e dos barbeiros —
  que o aviso leva. Um cadastro com o e-mail de outra pessoa ainda manda a ela texto escolhido pelo
  atacante. O conserto de verdade é **confirmar o e-mail antes de mandar qualquer aviso**. ✅ *Feito em
  30/10/2026 (§2.64).*
- **Desligar barbeiro com cliente marcado pede confirmação**, com quantos são e o próximo horário. Antes
  salvava calado: ele sumia da agenda, o Início seguia contando o dinheiro e o cliente não conseguia
  remarcar pelo link (`api/admin/barbers/[id].ts`, `mesmoComAgendados`). ⚠️ Confirmado, os clientes
  continuam marcados com ele — "Mover horário" não troca de barbeiro.
- **O Início acusa quando nenhum serviço é agendável** — serviço e barbeiro com expediente existiam, mas
  ninguém fazia serviço nenhum: o site mostrava "AGENDAR" e respondia "agende pelo WhatsApp". Bloqueio
  novo, "Diga quem faz cada serviço", também na ficha do operador (`src/lib/completude.ts`).
- **Subir a logo ou a capa não apaga o que foi digitado e não salvo** (o nº 6 da varredura de 26/10, que
  tinha ficado de fora): antes de recarregar, o rascunho vai para a sessão da aba e volta aos campos,
  com o aviso de que falta salvar (`admin/configuracoes.astro`).

**Verificado:** 114 arquivos, **1291 de 1291** contra PostgreSQL 16; o `astro check` com zero; 10
defeitos reintroduzidos, os 10 vermelhos; e, no navegador contra o build, a frase digitada sobrevivendo à
logo sem ir ao banco, o Início acusando e deixando de acusar, e a pergunta antes de desligar o barbeiro
com cliente marcado.

### 2.62 🟡 `[TÉCNICO]` O que o primeiro cadastro de verdade, no ar, mostrou — 29/10/2026

O dono se cadastrou em `painel.fadeline.com.br/cadastrar`, com o cadastro aberto só para isso e
fechado em seguida. A barbearia nasceu, a tela final disse *"quase no ar"* (o certo, sem o
certificado), o painel e o site abriram. Achado no caminho:

- **A prévia do endereço diz que está tudo certo para um endereço reservado.** Digitado `teste`, a
  prévia mostrou `teste.fadeline.com.br` como os outros; a recusa — *"é um endereço reservado do
  sistema"* — só veio ao enviar o formulário inteiro. A prévia devia conferir a lista de
  reservados (`apps/barbearia/src/lib/enderecosReservados.ts`) na hora. *Lido na tela; não
  consertado.*
- **O site de cada barbearia nova precisa ser adicionado à mão nos domínios do EasyPanel** para
  ter cadeado (§2.31, item 1) — continua valendo no domínio novo.

O roteiro de testes do dia seguinte mora no projeto do claude.ai, **ensaiado inteiro em 29/10** num
ambiente igual ao de produção — o que o ensaio achou está no §2.63. ⚠️ **O teste do dono em produção
ficou para depois** (decisão de 30/10/2026): o roteiro continua valendo e pendente.

### 2.63 ✅ `[TÉCNICO]` A revisão depois do deploy — CONSERTADA em 30/10/2026

Feita na noite de 29/10, sobre o código que já estava no ar: um olhar adversário sobre os consertos de
27 e 28/10 e o ensaio inteiro do roteiro de testes (o relatório mora no projeto do claude.ai, porque
descreve fraquezas). Consertado:

- **O cookie de aparelho era um passe de um ano.** Guardava só o telefone e sobrevivia à troca de
  senha: o ex-funcionário, o notebook roubado, tirava o limite por conta de qualquer IP. Agora o lacre
  leva o barbeiro e quando foi feito, e **a troca de senha** (`senha_trocada_em`) **ou o desligar o
  invalidam**; vale 60 dias e se renova a cada login certo; é um cookie por número, e o dono de duas
  barbearias não perde a exceção de uma ao entrar na outra (`apps/barbearia/src/lib/aparelhoConhecido.ts`).
  Recusado pelo limite da conta, o login devolve também a tentativa do limite IP + número.
- **O backup de antes "reaproveitado" podia ser de um banco que já mudou** — escolhido só pelo nome e
  por ter menos de 6 horas (um arquivo de lixo de 26 bytes foi aceito). Agora só vale um dump **inteiro**
  (descomprime e termina com a linha de fim do `pg_dump`) e de **menos de 20 minutos**: cobre o ciclo
  de reinício, que leva segundos por volta, e não um deploy da manhã revertido (`backupRecente`, em
  `apps/barbearia/scripts/backup.mjs`).
- **O "esqueci a senha", sem e-mail configurado**, passou a dizer que não está funcionando em todo
  pedido — do 4º em diante, o limite por número respondia "o link está a caminho".
- **O gráfico "Receita esta semana" do Início saía vazio** — as barras com 0 px (`admin/index.astro`).
- **Na agenda do dia, os bloqueios entram na lista na ordem da hora**, entre os atendimentos
  (`components/admin/AgendaLista.astro`).
- **Depois de uma falta ou de um cancelamento, a agenda do dia volta a ser montada**: o cartão
  "Próximo" mostrava o cliente que tinha cancelado até alguém recarregar.
- **O aviso de "alterações não salvas" depois de subir a logo** ficava ao contrário (o rascunho entrava
  no retrato como se fosse o salvo), e o aviso amarelo ficava fora da vista — agora a tela rola até ele.

**Ficou de fora, para decidir ou fazer:** ~~todo e-mail confirmado antes de receber qualquer coisa — o
aviso de "e-mail trocado" e o do teste e da cobrança também levam texto escolhido por quem tem painel
(antes do `CADASTRO_ABERTO`, §2.61)~~ ✅ feito no mesmo dia (§2.64); a comanda aceitar produto (**decisão sua**); e os menores da
revisão de 30/10.

**Verificado:** 115 arquivos, **1296 de 1296** contra PostgreSQL 16; o `astro check` com zero; 9
consertos desfeitos, os 9 vermelhos; no navegador contra o build, as barras do gráfico com altura, o
bloqueio das 15:00 depois do atendimento das 14:00, o "Próximo" atualizado depois do cancelar, e o
rascunho da logo com "Alterações não salvas" e o aviso à vista.

---

### 2.64 ✅ `[TÉCNICO]` Nada sai para e-mail não confirmado — FEITO em 30/10/2026

**O buraco.** O e-mail digitado no cadastro, ou pelo dono na Equipe, recebia na hora tudo o que o
sistema manda, com o remetente do produto. Dois estragos:

- **Digitado errado:** o link de senha nova ia para um estranho. Quem soubesse o WhatsApp do dono —
  está no site dele — pedia o link, e o estranho ficava com o painel.
- **Digitado de propósito:** os avisos levam o nome da barbearia e da equipe, escolhidos por quem se
  cadastra, para o endereço que ele quiser (§2.57, §2.61).

**A regra agora** (`apps/barbearia/src/lib/confirmacaoDeEmail.ts`, migration `0019`):

- **Nada sai para e-mail não confirmado**, menos o próprio pedido de confirmação — e ele não leva nada
  digitado, nem nome de barbearia nem de pessoa. Esperam a confirmação: a senha nova (o "esqueci"
  responde igual e não manda nada), o aviso de agendamento, os avisos do teste e da cobrança, e o aviso
  de "e-mail trocado", que só vai ao endereço antigo se ele estava confirmado.
- **Abrir o link não confirma; o botão "Confirmar" sim** (`/admin/confirmar-email`, pública). Antivírus de
  e-mail abre todo link que chega: confirmar na abertura confirmaria o endereço de um estranho que nem
  leu. A tela mostra só o e-mail mascarado — quem abre pode ser o estranho.
- **O link confirma o endereço para onde foi**, vale 3 dias, só o mais novo abre, e morre se o e-mail
  mudar — inclusive entre a tela e o clique. Trocar o e-mail na Equipe volta a confirmação para nula e
  manda o link ao novo; salvar a ficha com o mesmo e-mail não mexe nela. O banco guarda o hash do token.
- **Limite:** um pedido por minuto e cinco por dia, por pessoa. Com o envio desligado (sem `SMTP_URL`),
  nada é gravado — o pedido que não saiu não gasta o limite.
- **O cadastro** manda as boas-vindas com o link dentro, num e-mail só. **A Equipe** mostra
  "confirmado" ou "não confirmado — mandar o link de novo" em cada linha; **o Início** avisa quem está
  com o próprio e-mail sem confirmar, com o mesmo botão (rota `api/admin/barbers/[id]/confirmar-email`:
  o dono para a equipe, o barbeiro só para si).

⚠️ **O que muda para quem já existe:** todo e-mail gravado antes da `0019` nasce **não confirmado** —
ninguém provou que ele chega. Em produção, em 30/10/2026, era só a barbearia de teste. **Até o
`SMTP_URL` existir, ninguém consegue confirmar**, e nada sai — como já era.

⚠️ **O que sobra:** o dono que nunca confirmou e esqueceu a senha depende de você
(`scripts/set-admin-password.mjs`, com a regra do próprio número de login, §4.17). E o pedido de
confirmação ainda vai para endereço que ninguém provou — é o preço de existir confirmação. O limite por
pessoa segura o volume, mas um dono pode criar barbeiros para mandar o link a vários endereços: o texto
não leva nada dele, e o abuso fica num e-mail nosso, sem conteúdo, por endereço.

*Rejeitado:* confirmar pelo próprio clique no link, sem botão — mais simples, e confirmaria o e-mail de
quem nunca o leu. *Rejeitado:* mandar a senha nova para e-mail não confirmado "porque o dono precisa" —
é justamente o caso do e-mail errado entregando o painel.

**Verificado:** 116 arquivos, **1314 de 1314** contra PostgreSQL 16; o `astro check` com zero; 18
defeitos reintroduzidos, os 18 vermelhos (o último, a troca do e-mail entre a tela e o clique, por um
gatilho do banco dentro da transação); no navegador contra o build, a tela do link antes e depois do
clique, o link reaberto ("E-mail confirmado") e o inválido, o aviso do Início mandando o link de novo e a
Equipe com "confirmado" e "não confirmado". Guarda: `apps/barbearia/tests/confirmacao-de-email.test.ts`.

---

### 2.65 ✅ `[TÉCNICO]` O que ligar o e-mail em produção mostrou — CONSERTADO em 03/11/2026

O envio foi ligado em 03/11 (o provedor e a configuração moram no projeto do claude.ai). No caminho, três
falhas do código, todas vistas no ar:

- **O boot dizia "✓ e-mail: SMTP configurado" só porque a variável existia.** O valor tinha sobra do
  modelo (`<` e `>`) e, depois, o servidor digitado errado; o boot disse "configurado" nas duas vezes, e o
  erro só apareceu no log do primeiro envio (`Invalid URL`, `ENOTFOUND`). Agora o boot confere o formato
  (`apps/barbearia/scripts/smtpUrl.mjs` — as regras saíram de testar o leitor do próprio `nodemailer`) e
  faz o login no provedor, sem mandar e-mail: diz "o provedor aceitou o login (servidor)" ou o motivo da
  recusa. Nunca imprime o valor, que tem a chave. Com o provedor fora, o boot espera até ~8 s a mais e sobe.
- **O envio que falhava ficava no banco.** A linha do link era gravada antes de mandar: com a falha, o
  segundo "mande de novo" respondia *"o link acabou de sair"*, cada falha gastava um dos cinco pedidos do
  dia e vencia o link anterior. Agora o link que não saiu é apagado, e o anterior só vence quando o novo
  sai (`pedirConfirmacao`, em `apps/barbearia/src/lib/confirmacaoDeEmail.ts`).
- **A tela dizia "o link que mandamos" sem ter mandado** — com o envio desligado e para todo e-mail de
  antes da `0019`. Agora o Início e a Equipe têm três estados: o envio desligado (sem botão), nenhum link
  valendo para o e-mail de agora ("Mandar o link de confirmação") e o link mandado (o texto de antes)
  (`comLinkValido`).

**Verificado:** 117 arquivos, **1336 de 1336** contra PostgreSQL 16; o `astro check` com zero; 13 defeitos
reintroduzidos, os 13 vermelhos; o boot de verdade contra um provedor SMTP de mentira (aceita, recusa e
formato errado); e, no navegador contra o build, o Início passando de "Mandar o link" a "mandamos" depois
do clique, e a Equipe com os dois estados. O estado "envio desligado" foi conferido só no código.

### 2.66 ✅ `[TÉCNICO]` O dia de e-mail de todas as barbearias, gasto de fora — CONSERTADO em 05/11/2026

Achado na revisão geral de 05/11 (os detalhes moram no projeto do claude.ai). O provedor dá um tanto de
e-mails por dia para todas as barbearias juntas — o plano grátis de hoje, 300 —, e nada no app contava:

- **Remarcar pelo link do cliente não tinha limite**, e cada remarcação manda e-mail ao barbeiro do horário
  e ao dono. Qualquer pessoa ganha um link agendando uma vez no site: 20 remarcações, 40 e-mails, em menos
  de um segundo — reproduzido. Gasto o dia, a senha nova, as confirmações e os avisos paravam para todas.
- **Criar barbeiro com e-mail manda uma confirmação por barbeiro**, e criar barbeiro não tem limite: o da
  confirmação (1 por minuto, 5 por dia) é por barbeiro. 25 barbeiros em 9 segundos, 25 e-mails para o mesmo
  endereço — reproduzido.

**Como ficou:**

- **O link remarca 3 vezes por horário em 24 horas, e 10 vezes por aparelho por hora**
  (`apps/barbearia/src/pages/api/appointments/by-token/[token]/reschedule.ts`). Conta antes e devolve quando
  não remarca — horário ocupado, fora do expediente, o mesmo horário —, como o login: conferido só depois,
  pedidos ao mesmo tempo passariam todos.
- **O envio tem um orçamento do dia** (`enviarEmail`, em `apps/barbearia/src/lib/email.ts`). Nas últimas 24
  horas: no máximo `EMAIL_LIMITE_DIARIO` (280 sem a variável); os avisos de agenda, até 60% disso — o resto
  fica para a senha nova, a confirmação e os avisos do teste e da cobrança, que visitante nenhum dispara; e
  cada barbearia, até 20% em avisos de agenda e 10% em senha e confirmação. Todo e-mail diz de que barbearia
  é e de que tipo (`barbearia` e `tipo`, na interface `Email`): o conferidor recusa o envio novo que não
  disser. O que não sai — envio desligado, provedor fora — não gasta.
- **A tela de Sistema do operador** mostra o que as últimas 24 horas gastaram, por tipo, e acusa quando o
  limite recusou algum e-mail.

⚠️ **A conta fica na memória do processo**, como os limites de tentativa (`apps/barbearia/src/lib/rateLimit.ts`):
todo deploy a zera, e num dia de deploy o app pode passar do limite do provedor — aí quem recusa é ele.
⚠️ **O limite de 280 é o do plano grátis, não o do produto.** Com o aviso de agendamento ligado por padrão,
cada agendamento pelo site manda até dois e-mails. Conta, não medida: 30 agendamentos por dia pelo site são
60 e-mails, e cinco barbearias assim passam dos 300. Antes disso, o plano do provedor muda — e o
`EMAIL_LIMITE_DIARIO` junto.

**Verificado:** 119 arquivos, **1356 de 1356** contra PostgreSQL 16; o `astro check` com zero; 23 defeitos
reintroduzidos — tirar cada limite, cada parte do orçamento, a devolução da vez e da vaga, o tipo de cada um
dos cinco envios, o alerta do Sistema, e contar só depois de remarcar —, os 23 vermelhos.

### 2.67 ✅ `[TÉCNICO]` O e-mail de boas-vindas sem o site, e o "esqueci" que prometia o que não ia sair — CONSERTADOS em 05/11/2026

Os dois que a revisão geral de 05/11 achou e não pediam decisão:

- **O e-mail de boas-vindas levava o endereço do site** a um e-mail que ninguém confirmou. O argumento de
  26/10 (§2.57) era que o slug só tem letra, número e hífen — mas ele é o nome que a pessoa escolheu
  (*suporte-fadeline-regularize-o-pix* cabe nele), e o link abre a página que ela escreveu, sob o nosso
  domínio. Com o cadastro aberto, era um link de estranho, do nosso remetente, para qualquer endereço.
  Agora o e-mail leva só o painel, o WhatsApp de login, o fim do teste e o link de confirmação
  (`emailDeBoasVindas`, em `apps/barbearia/src/pages/api/cadastrar.ts`). O dono vê o endereço do site na
  tela de fim do cadastro e no "Ver meu site" de toda tela do painel.
- **O "esqueci" dizia *"Se este WhatsApp estiver cadastrado com um e-mail, o link […] está a caminho"*** —
  e para e-mail não confirmado nada sai (§2.64). O dono que nunca abriu o link de confirmação esperava um
  e-mail que não ia chegar. Agora diz *"com um e-mail confirmado"*, e a tela, antes do pedido, *"se ele já
  estiver confirmado"* (`apps/barbearia/src/pages/api/auth/esqueci.ts` e
  `apps/barbearia/src/pages/admin/esqueci.astro`). A resposta continua a mesma para todo número. No mesmo
  quadro, o barbeiro da equipe era mandado a "Barbeiros", um menu que se chama Equipe.

⚠️ **Continua sem saída o dono que esqueceu a senha antes de confirmar o e-mail:** a tela agora diz por que
o link não chega, mas o painel do operador não tem ação para isso — hoje, só SQL. O que o operador pode
fazer é decisão sua (o caminho que não fura a regra: trocar o e-mail do dono depois de conferir pelo
WhatsApp, e o link de confirmação vai para o novo).

**Verificado:** 119 arquivos, **1357 de 1357** contra PostgreSQL 16; o `astro check` com zero; 4 defeitos
reintroduzidos — a linha do site de volta, a resposta e a tela sem "confirmado", e o menu antigo —, os 4
vermelhos.

### 2.68 ✅ `[TÉCNICO]` A tela de Sistema não sabia se o backup saiu do servidor, nem do disco — FEITO em 05/11/2026

Achado na revisão geral de 05/11. Dois pontos cegos no mesmo lugar:

- **"Sai do servidor: sim" queria dizer só que as `S3_*` existiam.** Uma chave apagada, um bucket
  recusando ou o provedor fora deixavam o backup só no disco da VPS, e a falha ia para um log que ninguém
  lê — até o dia de precisar dele.
- **O disco não aparecia em tela nenhuma.** É o mesmo do banco, das fotos, dos backups e das imagens do
  Docker; cheio, o banco para, e o site de todas as barbearias com ele.

**Como ficou:**

- **O `scripts/backup.mjs` registra cada envio para fora**, em dois arquivos na pasta dos backups:
  `envio-para-fora.ok`, com a hora do último backup que subiu **inteiro** — o banco e as fotos —, e
  `envio-para-fora.falhou`, com a hora e o motivo da última falha. O envio que dá certo apaga a falha. Os
  nomes ficam fora dos padrões que a retenção apaga e que quem procura backup lê (§2.59), e são gravados em
  `.parcial` e renomeados, como os backups. Sem as `S3_*`, nada é registrado.
- **A tela de Sistema** (`apps/barbearia/src/lib/operadorSistema.ts`, `situacaoDoEnvio`) mostra "O último
  envio para fora", e acusa: **problema** se o último falhou (com o motivo na linha) ou se o último certo tem
  mais de 26 horas — a mesma janela do backup local —; **atenção** se ainda não há registro. O quadro do
  backup segue o envio.
- **Um quadro novo, "Disco"**: quanto está ocupado e quanto sobra, medido na pasta dos backups, como o `df`;
  **atenção** a partir de 80%, **problema** a partir de 90%.

⚠️ **Depois do deploy, a tela diz "nenhum envio registrado ainda"** até o próximo backup — o do boot, se o último
tiver mais de 12 horas, ou o diário: os envios de antes não deixaram registro. ⚠️ **A tela só mostra quando você abre** — o monitor externo não vê nada disto.

**Verificado:** 119 arquivos, **1363 de 1363** contra PostgreSQL 16; o `astro check` com zero; contra um S3 de
mentira, o envio recusado (403, como uma chave sem permissão) registrado com o motivo e apagado quando o envio
volta; 14 defeitos reintroduzidos, os 14 vermelhos.

### 2.69 ✅ `[TÉCNICO]` O que a revisão de 05/11 deixou e não pedia mais decisão — FEITO em 05/11/2026

Quatro itens da revisão geral de 05/11, com os números e os textos que você aprovou ("Todos"):

- **O `www`** (`apps/barbearia/src/lib/enderecoWww.ts`). Com o certificado curinga, `www.<DOMINIO_BASE>`
  pode chegar ao app — e virava "barbearia não encontrada". Agora vai para a raiz, que é o site de vendas,
  com o caminho e a busca: 301 para GET e HEAD, 308 para o resto, que mantém o método. No middleware,
  depois da conferência de origem e antes de tudo o mais.
- **Os tetos de cada barbearia** (`apps/barbearia/src/lib/tetos.ts`): 15 pessoas ativas na equipe, 100
  serviços ativos, 200 produtos, 50 combos. Até aqui só a galeria tinha teto, e uma conta de teste grátis
  criava barbeiro sem fim — bcrypt no núcleo único da VPS e um e-mail de confirmação cada — e produto com
  foto sem fim, no disco de todas. **Barbeiro e serviço contam só os ativos** (os desligados ficam no banco,
  presos aos agendamentos de antes), e por isso o teto vale também ao RELIGAR; produto e combo contam
  todos. A recusa diz o que fazer, e o produto recusado não deixa a foto no disco. ⚠️ A conta e a gravação
  não são atômicas: dois pedidos ao mesmo tempo podem passar um a mais — é teto contra o excesso, não
  contagem exata.
- **As fotos no backup: só as 7 cópias mais novas no disco** (`BACKUP_FOTOS_LOCAIS`, `apps/barbearia/scripts/backup.mjs`).
  Cada arquivo de fotos é a pasta inteira de todas as barbearias; com os 30 dias do banco, eram 30 cópias
  inteiras no disco onde o banco mora — cada 1 GB de fotos, 30 GB de backup. O banco continua com os 30 dias;
  o armazenamento de fora guarda o prazo inteiro das duas. A tela de Sistema diz quantas ficam.
- **Sem cobrança, o caminho é o suporte** (`cobrancaLigada`, em `apps/barbearia/src/lib/assinatura.ts`). Sem
  `ASAAS_API_KEY`, a faixa do painel, a tela de assinatura e os e-mails do teste mandavam cadastrar o cartão —
  que não dava para cadastrar. Agora mandam ao WhatsApp do suporte, o mesmo da landing
  (`WHATSAPP_SUPORTE`, em `apps/barbearia/src/lib/produto.ts`; `apps/barbearia/tests/whatsapp-do-suporte.test.ts`
  o mantém igual ao de `apps/vendas/src/config.ts`). A regra de "ligada" é a da cobrança, repetida porque as
  telas da barbearia não podem chegar a ela (`apps/barbearia/tests/cobranca-isolada.test.ts`). Com a cobrança
  ligada, nada muda.

**Verificado com o §2.70:** os números estão lá.

### 2.70 ✅ `[DECISÃO]` `[TÉCNICO]` O site novo espera a sua aprovação, e o operador troca o e-mail do dono — FEITO em 05/11/2026

**Decidido por você em 05/11/2026:** nos primeiros meses, o site de quem se cadastra pela web só vai ao ar
depois que você olhar. Com o cadastro aberto e o certificado curinga, a página de um estranho iria ao ar sob o
domínio do produto em minutos, e uma só que fosse golpe pesaria sobre o domínio inteiro — nos filtros de
e-mail e nos alertas do navegador —, e com ele sobre o site de todo cliente (§4.16).

**Como ficou** (migration 0020, `apps/barbearia/src/lib/previaDoSite.ts`):

- **`tenants.site_aprovado_em`.** Nulo é esperando. ⚠️ O padrão da coluna é `now()`, de propósito: as que já
  existem nasceram aprovadas, e o que cria barbearia fora do cadastro pela web — o `npm run db:provisionar`,
  que é você — também. Só o `/cadastrar` grava nulo, e `apps/barbearia/tests/aprovacao-do-site.test.ts`
  confere que ele é o único caminho do código que cria barbearia.
- **O endereço que espera diz "em preparação"** — 503, fora da busca, e **nada que a pessoa escreveu**: nem o
  nome, nem o WhatsApp. Por isso o aviso de "fora do ar", que mostra os dois, também não vale para quem nunca
  foi aprovado.
- **O painel funciona inteiro**, com uma faixa dizendo que o site abre depois da conferência, e o "Ver meu
  site" do topo vira "Ver como está ficando".
- **A prévia.** O link é montado na hora do clique, pelo painel do dono (`/admin/previa`) ou pela ficha do
  operador, e vale 2 minutos; no endereço do site, vira um cookie daquele endereço, que abre o site por 8 horas
  naquele navegador. Toda página diz "Prévia — este site ainda não está no ar", e nenhuma vai para a busca.
  ⚠️ É a porta dos fundos da aprovação, estreita de propósito: quem quisesse mostrar o site a alguém teria de
  mandar um link novo a cada pessoa, e cada um morre em 2 minutos. A assinatura é um HMAC com o
  `SESSION_SECRET`; trocar o segredo fecha as prévias abertas.
- **No painel do operador:** "Site esperando aprovação" na lista e na ficha; o site que espera vem primeiro no
  "pede atenção" do Início; e, na ficha, "Ver como o site está" e "Aprovar e pôr no ar", registrado. Não
  aprovar não tem botão: o que não pode ir ao ar sai pelo "Tirar do ar", com o motivo.
- ✅ **Decidido na implementação, confirmado por você em 10/11/2026: o teste de 7 dias conta da aprovação.** Aprovar põe o
  fim do teste no de quem se cadastrasse naquele dia — a não ser que ele já vá mais longe, porque você estendeu.
  Sem isso, cada dia de espera seria um dia a menos de teste, com o site fora do ar. E os avisos do teste não
  vão para quem espera: o prazo dele vai mudar.
- **O cartão também espera** (06/11/2026, achado ao escrever o termo de uso, que promete os 7 dias a partir da
  aprovação). Até aqui, o dono podia cadastrar o cartão com o site esperando: o Checkout pago põe a barbearia
  em dia, a aprovação deixava de estender o teste — ela só estende quem está no teste —, e a primeira cobrança
  saía no fim do teste contado do CADASTRO, às vezes com o site ainda "em preparação". Agora a rota do cartão
  recusa (`abrirCheckout`, em `apps/barbearia/src/lib/cobranca.ts`), e a tela de assinatura diz que o teste
  começa quando o site abrir, sem o botão — e não chama de "fora do ar" um site que nunca abriu. ⚠️ Fica um
  caso: se a aprovação passar de 10 dias do cadastro (7 de teste e 3 de carência), o painel do dono fecha até
  você aprovar, e aprovar devolve os 7 dias. Para quem você não vai aprovar, é o comportamento certo.
- **`SITE_SEM_APROVACAO=1` desliga**, para quando os primeiros meses passarem — só para quem se cadastra
  depois: quem já espera continua esperando você.

⚠️ **O que isto muda no §2.31:** o certificado por subdomínio, adicionado à mão no EasyPanel, foi rejeitado
em 09/10 porque o cadastro das 3 da manhã ficaria sem site até alguém clicar. Com a aprovação, o site espera
você de qualquer jeito — o clique cabe no mesmo momento. Decisão sua.

**O e-mail do dono**, na ficha: "Trocar o e-mail do dono" — a saída de quem esqueceu a senha com o e-mail errado
ou nunca confirmado, que até aqui era SQL no console (o "esqueci" só manda para e-mail confirmado, §2.64 e
§2.67). ⚠️ É também a porta de um golpe — quem pede pelo WhatsApp pode não ser o dono —, e o protocolo é o
que a fecha: a ficha manda conferir pelo WhatsApp DO LOGIN, escrevendo você para aquele número, e a ação só
vai com a caixa "Conferi pelo WhatsApp do login" marcada. Depois, o mesmo da troca pela Equipe: o e-mail novo
nasce sem confirmar e recebe o link — sem o limite de pedidos por pessoa, que não é para o operador —; os links
de senha nova morrem; e o antigo, se estava confirmado, recebe o aviso, que diz que foi o suporte e o que fazer
se não foi ele que pediu. **O mesmo e-mail, ainda sem confirmar, só manda o link de novo** — o caso mais comum:
o link de 3 dias venceu, e o dono, sem a senha, não entra para pedir outro. No registro, os dois e-mails
mascarados. A ficha diz, agora, se o e-mail do dono é confirmado.

**Verificado, com o §2.69:** 125 arquivos, **1411 de 1411** contra PostgreSQL 16; o `astro check` com zero; 59
defeitos reintroduzidos — com os do ensaio de restauração (§3.3) —, os 59 vermelhos; a 0020 aplicada pelo `scripts/startup.mjs` num banco na 0019 com uma
barbearia dentro, que saiu aprovada; e, contra o build, 43 conferências — o cadastro, o "em preparação" sem nada
do que foi escrito, a prévia pelo painel e pela ficha, a troca do e-mail e a aprovação, com o site abrindo para
todos e a faixa sumindo.

**06/11/2026, o cartão:** **1413 de 1413**; o `astro check` com zero; 4 defeitos reintroduzidos, os 4 vermelhos;
e, contra o build, com a cobrança ligada: o site que espera sem o botão e a rota respondendo 409 — e, aprovado,
o botão de volta e a rota passando.

**10/11/2026 — a aprovação continua, com prazo e com aviso a você** (decidido por você, depois de eu explicar o
porquê; a outra opção era o site ir ao ar direto, com um filtro de palavras e você revisando depois):

- **O prazo: em até 1 dia útil do cadastro.** Dito na tela de fim do cadastro, no e-mail de boas-vindas, na faixa
  do painel, na tela de assinatura e no aviso a você — e na landing, que dizia "No ar, agendando" como se fosse
  na hora. Mora numa constante, `PRAZO_DA_CONFERENCIA`, em `apps/barbearia/src/lib/produto.ts` e no
  `apps/vendas/src/config.ts`; `apps/barbearia/tests/prazo-da-conferencia.test.ts` reprova se as duas divergirem
  ou se alguém escrever o prazo à mão.
- **O aviso a você, a cada cadastro novo pela web** (`apps/barbearia/src/lib/avisoAoOperador.ts`): um e-mail para
  `OPERADOR_EMAIL`, com o endereço escolhido e o link da ficha — e nada do que a pessoa digitou: nem o nome da
  barbearia, nem o do dono, nem o telefone; o assunto é fixo. ⚠️ É o golpe que o aviso poderia abrir contra você,
  com o remetente do produto: conferir é na prévia. O endereço vem do ambiente, não de formulário, e por isso não
  passa pela confirmação do §2.64. Sai de uma parte própria do orçamento do dia (5%, §2.66): o cadastro é
  público, e uma enxurrada deles não leva a senha nova de ninguém. A tela de Sistema diz para onde vai — e, com
  o cadastro aberto e sem a variável, marca o problema.
- **O que continua igual:** ~~o aviso é um só, na hora do cadastro. Não há lembrete se você não aprovar,~~ *(mudou
  na mesma noite: o lembrete de 20 horas, abaixo)* e o painel do dono ainda fecha 10 dias depois do cadastro sem
  aprovação — o caso de cima. O Início do operador continua listando quem espera, o mais antigo primeiro.
- **Achado no caminho:** o Início ordenava o site que espera junto com os prazos das outras, pela data — o
  cadastro de hoje contra o teste que vence amanhã. Com o relógio de verdade dava certo, porque os outros prazos
  estão sempre no futuro; o teste, com o relógio parado em 06/11, passou a falhar no dia 07. Agora quem espera
  vai num grupo à frente (`apps/barbearia/src/lib/operadorNumeros.ts`).

**Verificado, 10/11/2026:** 127 arquivos, **1428 de 1428** contra PostgreSQL 16; o `astro check` com zero nos dois
apps; 14 defeitos reintroduzidos, os 14 vermelhos; e, contra o build, um cadastro com "Suporte Fadeline
Regularize o Pix" no nome: o aviso a você saiu com o endereço e a ficha, sem nada do que foi digitado, e o prazo
apareceu nas boas-vindas, na faixa do painel e na tela de assinatura — e na landing, servida pelo build dela.

**10/11/2026, à noite — o que dava para adiantar enquanto você testava em produção** (pedido seu, "faça todos"):

- **O lembrete a você do site que espera há mais de 20 horas** (`lembrarSitesQueEsperam`, em
  `apps/barbearia/src/lib/avisos.ts`): a tarefa de hora em hora, a mesma dos avisos do teste, manda a
  `OPERADOR_EMAIL` um e-mail com os sites que passaram das 20 horas desde o cadastro — o endereço, a hora do
  cadastro e a ficha; nada do que a pessoa digitou, e o assunto só muda com a quantidade. Um e-mail por rodada,
  com todos, e **um lembrete por site, nunca mais** (a trava é a de `avisos_enviados`, com a hora do cadastro como
  prazo); o envio que falha tenta de novo na hora seguinte. Barbearia encerrada ou tirada do ar à mão não entra.
  ⚠️ São 20 horas corridas, sem contar dia útil: no fim de semana o lembrete chega antes do prazo, nunca depois.
  Sem a variável, nada fica reservado — o lembrete sai na primeira hora depois de ela entrar.
- **O boot diz o que falta ao operador** (`apps/barbearia/scripts/operadorNoBoot.mjs`): com o cadastro aberto e
  sem `OPERADOR_EMAIL` — ou com ele torto —, uma caixa de aviso no log; com a senha do operador e sem o segundo
  fator, outra, com o comando que o gera; e o segundo fator ou a senha fora do formato, que fecham o painel com
  404, também. Certo, uma linha de ✓. Nunca o valor de nada. As formas repetem as do app, e
  `apps/barbearia/tests/operador-no-boot.test.ts` passa os mesmos valores pelas duas pontas.
- **A tela de assinatura prometia aviso a e-mail não confirmado:** dizia "os avisos do teste e da cobrança vão
  para <e-mail>" sem olhar a confirmação — e os avisos só leem o confirmado (§2.64). Agora diz que só chegam
  depois de confirmar, com o caminho para a caixa do Início.
- **Os textos de pressa:** o topo do `/cadastrar` dizia "No fim, o seu site nasce", e a tela do fim, minutos
  depois, que ele não estava no ar; agora diz que o painel funciona no fim e o site abre em até
  `PRAZO_DA_CONFERENCIA`, e que os 7 dias contam da abertura. Sem a aprovação (`SITE_SEM_APROVACAO=1`), a frase
  antiga volta. E a página "em preparação" dizia "Volte daqui a pouco": agora, "Volte em breve" — quem chega
  ali não sabe quando foi o cadastro.
- **O agendamento manual vinha com o barbeiro em branco** mesmo na barbearia de uma pessoa só — achado no ensaio
  do roteiro: os horários só apareciam depois de o dono escolher a si mesmo. Agora vem escolhido — o único, ou o
  da agenda filtrada, se ele estiver ativo; o filtro de quem foi desligado volta ao "Selecione", em vez de o
  navegador marcar o primeiro em silêncio.
- **O envio do backup:** §3.3. **O aceite do termo:** §1.2.

**Verificado, 10/11/2026 à noite:** 131 arquivos, **1475 de 1475** contra PostgreSQL 16 — e **1461 de 1461** na árvore
sem o termo — os seis commits de antes dele, juntos; o `astro check` com zero nos dois apps; 50 defeitos
reintroduzidos, os 50 vermelhos; a 0021 aplicada pelo `scripts/startup.mjs` num banco na 0020 com duas barbearias,
depois do backup — e de novo, sem erro; e, contra o build, num navegador: o topo do cadastro, nenhuma caixa de
aceite, as páginas do termo em 404 e desviadas para o painel, o "em preparação" sem pressa, a linha da assinatura
com o link para o Início, e o agendamento manual com o barbeiro escolhido e 20 horários só de escolher o serviço.


### 2.71 ✅ `[TÉCNICO]` O CEP preenche o endereço, no cadastro e em Configurações — FEITO em 12/11/2026

**Pedido por você em 12/11/2026**, com as duas escolhas: nas duas telas, e só preencher — o CEP não fica
guardado em lugar nenhum.

**Como ficou** (`apps/barbearia/src/lib/cep.ts`):

- **O campo CEP vem antes de "Rua e número"**, no `/cadastrar` e no bloco Endereço de Configurações. No oitavo
  número, a busca sai sozinha; a rua vem com a vírgula — `Rua das Flores, ` — e o cursor no fim, para o número;
  a cidade e o estado vêm junto (no cadastro, o seletor; em Configurações, "Cidade/UF"). O cursor só vai para a
  rua se a pessoa ainda está no CEP: o Tab até ela selecionaria o texto todo, e o número apagaria a rua.
- **A rua que já está lá:** fica, se começa pela rua do CEP seguida de vírgula, número ou traço — o mesmo CEP
  digitado de novo, ou o navegador preenchendo CEP e rua juntos. Outra rua sai: trocar o CEP é dizer que o
  endereço é outro. O CEP de cidade inteira, que não tem rua, só preenche a cidade.
- **O bairro não entra:** o campo é "Rua e número", e é assim que o site mostra. A rua de nome repetido na
  cidade é o caso da conferência do ponto no mapa (§2.33).
- **Nunca trava:** "não achei" e "não respondeu" mandam escrever à mão, e Enter no CEP não envia o cadastro
  pela metade.
- **O CEP não vai no envio do cadastro e, em Configurações, não tem `data-campo`** — fica fora do Salvar, do
  "Alterações não salvas" e do rascunho que sobrevive ao envio da logo.

**De onde vem o endereço:** o navegador pergunta ao ViaCEP e, se ele falhar ou não conhecer o CEP, à BrasilAPI.
**Rejeitado:** a rota `/api/cep/<cep>` no nosso servidor, o primeiro plano — seria um repasse aberto, e o
bloqueio por abuso cairia sobre o IP do servidor, para todos os clientes; e a rede de saída dele estava sob
suspeita (§3.3). **O que custa:** o IP de quem digita chega aos dois serviços, junto com o CEP — o aviso de
privacidade final tem de dizer (§1.2).

⚠️ **No ar desde o deploy de 12 a 14/11 — e nunca conferido contra os serviços de verdade.** Visto de fora em 14/11:
o campo está no cadastro. Mas daqui da nuvem os dois serviços não respondem: o formato das respostas é o que eles
documentam, e o ensaio interceptou os pedidos. **O primeiro CEP digitado no ar é a conferência** — se a tela disser
"não respondeu" com a internet funcionando, o console do navegador (F12) diz se foi o formato ou o bloqueio entre
sites.

⚠️ **Se o painel ganhar uma `Content-Security-Policy`**, o `connect-src` dela tem de aceitar os dois endereços;
`apps/barbearia/tests/cep.test.ts` reprova a que esquecer.

✅ **Achado de passagem — consertado no mesmo dia, e era maior do que parecia.** O cadastro aceitava mais do que
Configurações em seis campos, não dois: o nome (120 contra 100), **o nome curto (sem teto contra 40)**, a rua (200
contra 150), a cidade (120 contra 80, com o "/UF"), o "sobre" (1000 contra 600) e o @ do Instagram (sem teto contra
60). Quem passasse não salvava **nenhum** campo de Configurações até achar e encurtar aquele — o Salvar manda todos —,
e o aviso vinha em inglês, a mensagem padrão do validador: *"Too big: expected string to have <=40 characters"*. O
nome curto era o provável: ele sai do nome inteiro, menos o "Barbearia do", e um nome de 41 letras sem esse prefixo
nascia sem caber.

- **`LIMITES_DO_CADASTRO`** (`apps/barbearia/src/lib/provisionarBarbearia.ts`), os números de Configurações, valem
  para o cadastro pela web e para o script: o que passa é recusado antes de tocar o banco, dizendo o campo. O
  `maxlength` de cada campo do `/cadastrar` é o mesmo — a cidade, 77, porque ganha "/UF" no fim.
- **O nome curto nasce cortado** na última palavra que cabe nos 40, sem pendurar vírgula nem "e" no fim.
- **Todo teto de Configurações fala português** (`apps/barbearia/src/pages/api/admin/settings.ts`): "O nome curto
  passa de 40 caracteres", ao lado do Salvar, com o campo marcado. O campo de Configurações continua sem `maxlength`:
  o teto aparece ao salvar, não ao digitar.
- **E no celular, a cidade e o estado um embaixo do outro:** lado a lado, o seletor cortava "Rio Grande do N…".

`apps/barbearia/tests/cadastro-cabe-em-configuracoes.test.ts` confere os números dos três lugares contra os de
Configurações, e cadastra pela rota com cada campo no limite — o nome com 100 letras sem o prefixo, a rua com 150, a
cidade com 77 mais "/RN", o "sobre" com 600, a frase com 200, o @ com 60 vindo da URL do perfil — e salva
Configurações com o que nasceu, sem mexer em nada: 200. Antes do conserto, o nome curto nascia com 93.

**Verificado em 12/11/2026, os limites:** 135 arquivos, **1559 de 1559** contra PostgreSQL 16; o `astro check` com
zero; 18 defeitos reintroduzidos, os 18 vermelhos — e o caso com banco, sozinho, vermelho com o corte do nome curto
desfeito; e, contra o build, num navegador: a cidade e o estado empilhados a 390 px, com o estado inteiro, e lado a
lado no computador; a rua parando nos 150; e em Configurações, o nome curto de 41 recusado em português, com o campo
marcado.

**Verificado em 12/11/2026, o CEP:** 134 arquivos, **1544 de 1544** contra PostgreSQL 16; o `astro check` com zero; 28
defeitos reintroduzidos, os 28 vermelhos — um só depois de o teste ganhar o caso que faltava (o "não conheço" do
ViaCEP em texto, com a BrasilAPI fora); e, contra o build, num navegador, com os dois serviços interceptados: a
máscara tecla a tecla, o cursor no fim da rua, o estado trocando para AC, o Enter sem envio (e o controle: Enter
na cidade tenta enviar), o cadastro enviado sem o CEP e com o endereço preenchido, e em Configurações o
"Alterações não salvas", a prévia do mapa acompanhando e o Salvar sem o CEP — e nenhum pedido aos serviços com
a página de origem.

### 2.72 🟡 `[DECISÃO]` `[TÉCNICO]` Promoções em horários vazios — FEITO em 17/11/2026, na branch `promocoes-horarios-ociosos`; cinco escolhas esperam a sua confirmação

**Pedido por você em 17/11/2026.** A barbearia tem horários vazios, e uma promoção num deles só compensa se trouxer
cliente novo bastante para cobrir o desconto dado a quem já viria pagando o preço cheio. O painel calcula o
**desconto máximo** que mantém o lucro e mostra ao dono; o dono escolhe e ativa. **Nada se ativa sozinho.**

    d_max = g / (x + g) × (P − v) / P

x é quem já viria naquele horário (a média do histórico), g quem a promoção traz (a sua premissa), P o preço cheio do
combo e v o custo do produto. Sai de comparar o lucro sem promoção, x·(P − v), com o lucro com ela,
(x + g)·(P·(1 − d) − v).

**Como ficou** (`apps/barbearia/src/lib/promocoes.ts`, `apps/barbearia/src/lib/promocoesDaBarbearia.ts`, migration 0022):

- **A aba Promoções em `/admin/combos`**, só do dono: os horários vazios de cada combo, com a ocupação, a média de
  atendimentos, o preço cheio e o desconto máximo; um campo que não passa do limite; e a prévia do que o cliente paga —
  "de" é sempre o preço do sistema, nunca um número digitado (o risco de propaganda enganosa, CDC art. 37). Ativar pede
  confirmação na tela **e** no pedido (`confirmacao: true`); sem ela, 400. Desativar grava a hora e deixa a linha.
- **O servidor refaz a conta ao ativar:** fora das sugestões de agora, acima do limite ou no desconto que o combo já dá,
  recusa. Duas ativações ao mesmo tempo na mesma faixa, o banco recusa a segunda (`promocoes_uma_ativa_por_faixa`).
- **No agendamento**, a promoção que cobre o INÍCIO do horário, no fuso da barbearia, dá o desconto — pela mesma regra de
  preço do combo (`applyDiscountPct`, item por item). O agendamento grava o preço e a promoção (`appointments.promocao_id`):
  promoção nova não muda horário marcado, e o link do cliente não leva o desconto para fora da faixa ao remarcar.
- **O `/agendar`** mostra a promoção no resumo do combo, o selo de desconto em cada horário da faixa e o preço do
  horário escolhido — a mesma função do servidor (`descontoNoHorario`, em `apps/barbearia/src/lib/combo.ts`).
- **O custo do produto** (`products.cost_cents`) entra em Produtos, opcional e só do dono. Sem ele, a promoção dos combos
  com aquele produto fica bloqueada, com o aviso dizendo qual produto. Nunca vai para rota do site, e o GET de produtos do
  painel, que responde a qualquer barbeiro logado, deixou de mandar a coluna.
- **A conta, só com inteiros:** x é uma média, e entra como fração (A atendidos em S semanas). O limite do campo é o
  inteiro **de baixo** — o de cima passaria do lucro —, e a tela mostra o décimo ("28,6%").
- **Mudou o que entra na conta, a promoção ativa sai:** trocar o serviço ou o produto do combo, o preço do serviço, ou o
  preço ou o custo do produto desativa as promoções ativas daquele combo (`desativarPromocoesAfetadas`). O limite
  confirmado foi calculado com os valores de antes; com os novos, a promoção venderia abaixo do lucro sem ninguém ter
  confirmado. A sugestão volta, com a conta nova. Ocultar ou mostrar o produto não mexe em nada. *Achado na revisão de
  17/11/2026, antes da entrega.*
- **Combo apagado leva as promoções** (a chave estrangeira apaga em cascata). O agendamento feito com uma delas guarda
  o preço, e o link do cliente remarca no mesmo dia da semana, a regra do combo. *Também achado na revisão: até o
  conserto, o link recusava qualquer horário.*
- **A ocupação é a conta do relatório:** `computeOccupancy` e a soma por dia da semana e faixa, que saiu de dentro de
  `apps/barbearia/src/pages/admin/relatorios.astro` para `somarPorDiaDaSemanaEFaixa` (`apps/barbearia/src/lib/occupancy.ts`).
  O relatório mostra o mesmo de antes.

**As premissas do pedido, conferidas no código antes de começar:**

- **O custo do produto não existia** — criado, como o pedido mandava, anulável.
- **O agendamento se liga ao cliente só pelo telefone**, sem id de cliente. A conta não precisa de mais: x conta
  atendimentos, não pessoas.
- **Os extras da comanda** são `appointment_items` (`service_id` nulo para produto); o valor do atendimento soma os itens
  na conclusão (`apps/barbearia/src/lib/valorDoAtendimento.ts`). A promoção grava o preço do mesmo jeito que o combo, e
  nada nessa regra mudou.
- ⚠️ **`original_price_cents` não existe** — o pedido dizia que os serviços tinham. O único "de/por" é um texto escrito à
  mão no site do Bayron (`Services.astro`); a coluna estava só num plano de `ARQUITETURA-PRODUTO-V1.md`, nunca aplicado.
  Importa para a Fase 2.
- **"Mossoró, `America/Fortaleza`"** vale para uma barbearia; o código usa o fuso de cada uma (`fusoDe`), como todo o resto.

**Decidido pelo padrão do pedido** — vale até você dizer outra coisa:

1. **Não empilha com o desconto do combo:** vale o maior.
2. **Ocioso é abaixo de 30% de ocupação na faixa.** As faixas são as do relatório: manhã (9h–13h), tarde (13h–17h) e fim do
   dia (17h–20h).
3. **x é a média de atendimentos concluídos no mesmo dia da semana e faixa, nas últimas 8 semanas;** com menos de 4
   semanas com dado, a sugestão não aparece.
4. **g = 4, configurável de 2 a 6** — na própria aba Promoções, gravado em `settings.promo_clientes_novos`.

**Decidido na implementação — ⚠️ falta você confirmar:**

1. **P é o preço CHEIO** (serviço + produto, sem desconto nenhum), mesmo no dia em que o combo já dá o dele. É o lado
   seguro: quem já viria pagaria menos que P, e o limite exato seria maior que o mostrado, nunca menor. Rejeitado: P com o
   desconto do combo, que dá um limite maior, mas mistura duas réguas no "vale o maior".
2. **A promoção vale nos dias em que o combo vale** (`combos.weekdays`). Rejeitado, por agora: promoção abrir o combo num
   dia em que ele não vale — mexeria no calendário do `/agendar`.
3. **Sem barbeiro:** a ocupação e x somam os barbeiros que fazem o serviço do combo, e a promoção vale com qualquer um
   deles. O pedido fala em "ocupação do barbeiro"; com um barbeiro só é a mesma coisa. Rejeitado, por agora: promoção por
   barbeiro, que a tabela do pedido não tinha.
4. **"Semana com dado" é o dia da semana em que a barbearia concluiu algum atendimento** (qualquer faixa). Dia sem nenhum
   é dia fechado, ou de antes de usar o sistema — e não entra na média. Rejeitado: semana com atendimento NA FAIXA, que
   esconderia justamente os horários mais vazios (x = 0 nunca apareceria).
5. **Vale pelo início do atendimento:** começou dentro da faixa, ganha o desconto. Encaixes fora da grade de 30 minutos
   seguem a mesma regra.

**Fora desta entrega, de propósito:**

- 🟡 **Medir g de verdade** — comparar os horários com promoção com os parecidos sem. `appointments.promocao_id` já guarda
  qual promoção trouxe cada agendamento, para quando for feito.
- 🟡 **Fase 2: combo de serviço + serviço.** Não há entidade para isso, e `original_price_cents` não existe (acima). Precisa
  de modelagem aprovada antes.
- 🟡 **O agendamento manual do painel não tem combo**, então também não tem promoção — como hoje.
- 🟡 **O site da barbearia** (o "Promoção do Dia" da página inicial, `ComboBoris.astro`) continua mostrando só o combo do
  dia; a promoção aparece no `/agendar`.

⚠️ **Não está no ar, nem na `monorepo`:** está na branch `promocoes-horarios-ociosos`, sem push. A migration 0022 só roda
no `npm run dev` da sua máquina depois de trocar para essa branch e reiniciar.

**Verificado em 17/11/2026, no Windows, contra um PostgreSQL 16 descartável** (o Docker estava desligado):

- **A suíte:** 1616 casos — 1590 passam, 11 pulados e 15 falham, **as mesmas 15 de antes da mudança**, na árvore sem
  nada dela: as 12 de backup e restauração (`pg_dump` e `tar` no Windows), as 2 de `apps/barbearia/tests/cobranca-isolada.test.ts`
  (o separador `\` do Windows) e as 3 de `apps/barbearia/tests/aprovacao-do-site.test.ts`. ⚠️ **Estas três são defeito do
  teste, e vão falhar também no CI:** ele cria a barbearia com o teste grátis acabando em "06/11 + 3 dias", fixo, e o
  resolvedor lê o relógio de verdade — desde mais ou menos 12/11 ela conta como fora do ar. É a regra 7 de provar o teste;
  não foi mexido aqui.
- **Os casos novos:** 57 (`apps/barbearia/tests/promocoes.test.ts`, sem banco, e `apps/barbearia/tests/promocoes-banco.test.ts`),
  iguais com o processo em `TZ=UTC` e em `TZ=America/Fortaleza`. A tabela do pedido bate em décimos de ponto.
- **22 defeitos reintroduzidos, 20 vermelhos.** Os 2 que ficaram verdes são equivalentes: o filtro da barbearia tirado de
  um lugar onde a mesma consulta já filtra por outro caminho — tirar os três filtros juntos fica vermelho, o que obrigou o
  teste a ganhar um caso (o produto sem custo da outra barbearia aparecia no aviso desta).
- **O `astro check`:** zero erro e zero aviso nos dois apps; os 13 *hints* são os de antes.
- **A migration 0022 pelo caminho de verdade** (`scripts/startup.mjs`), num banco à parte: aplicou, e o boot conferiu o
  papel do app e a rede de RLS de toda tabela de barbearia.
- **No navegador, contra esse banco:** a aba Promoções abrindo pelo `#promocoes`; o limite de 72% (a tarde com x = 1), a
  recusa de 95% em português, a prévia mudando ao digitar; a confirmação por cima da lateral; a promoção indo para as ativas;
  o aviso do produto sem custo; e no `/agendar`, a linha da promoção no resumo, o selo "25% OFF" das 13:00 às 16:30 (e não
  às 17:00) e o total de R$ 75 no último passo — sem erro no console. O envio do agendamento não foi feito pela tela; o preço
  gravado está provado pela rota, no teste com banco.
- **Revisão independente** (três revisores, cada achado verificado por um quarto): dois defeitos reais, consertados acima.
- ⚠️ **Achado de passagem:** `apps/barbearia/tests/cadastro.test.ts`, o caso do Instagram (quatro voltas de `TRUNCATE` em
  cascata), ficava entre 4,8 e 6,1 s no Windows — a tabela nova entra na cascata. Ganhou prazo de 20 s.
---

### 2.73 ✅ `[TÉCNICO]` O celular digitado sem o 9 virava fixo — e outra conta — CONSERTADO em 25/11/2026

> **Achado pelo dono no teste em produção de 25/11/2026.** Ele cadastrou "(84) 9965-8951" — o celular
> dele, sem o 9 da frente — e o cadastro aceitou: 10 dígitos é o formato do telefone **fixo**. Já
> existia uma barbearia dele com o MESMO celular escrito com o 9, e a trava de telefone repetido
> (migration 0017) não viu, porque compara os dígitos.

**O que quebrava.** O login procura o telefone exatamente como foi gravado: o dono que digitasse o
número certo, com o 9, não entrava na barbearia nova (lido no código; com as duas formas gravadas,
cada uma abria uma barbearia). O link do WhatsApp saía sem o 9. E a mesma pessoa ficava com duas
contas.

**A regra.** Número local de 8 dígitos começando de 6 a 9 é celular sem o 9 — todo celular do
Brasil tem 9 dígitos depois do DDD desde 2016; fixo começa de 2 a 5 (`celularSemONove`, em
`apps/barbearia/src/lib/phone.ts`).

**O conserto.** O cadastro (o login e o WhatsApp da barbearia) e a Equipe (criar e editar) recusam o
celular sem o 9, com o número certo já escrito: "Celular tem o 9 na frente: (84) 99965-8951." A
trava de repetido do cadastro compara as duas formas (`formasDoTelefone`). O login e a senha
esquecida acham quem ficou gravado sem o 9 pelas duas formas; com as duas gravadas, vence a
digitada. *Rejeitado:* pôr o 9 sozinho no `normalizePhone` — ele também é a chave dos telefones dos
clientes nos agendamentos, e mudar a forma gravada desencontrava o histórico de quem já agendou.

**Verificado:** 9 casos em `tests/celular-sem-o-nove.test.ts`; 9 mutações, as 9 pegas.

⚠️ **Falta:** os números já gravados sem o 9 em produção continuam como estão — entram, mas a trava
do banco (o índice da 0017) não os junta à forma com o 9. Quantos são, se vê no banco de produção:

```sql
SELECT count(*) FROM barbers WHERE active AND phone ~ '^[0-9]{2}[6-9][0-9]{7}$';
```

Se houver algum fora dos testes, acertá-los é uma migration — que passa pela sua revisão. E a
barbearia de teste de 25/11, com o celular sem o 9, se acerta na Equipe dela.

## 3. Operação com vários clientes

### 3.1 🟠 `[DECISÃO]` Onde o app e o banco rodam

O VPS atual é compartilhado com n8n, redis e postgres. Colocar clientes pagantes ali
significa que todos caem juntos, misturados com suas coisas pessoais. Falta decidir
separação (VPS dedicado ao produto?) e plano de capacidade.

*Corrigido em 12/10/2026 — este item falava em "instâncias" e em "quantas instâncias por
máquina", do desenho de uma instância por barbearia.* Com o multi-tenant são um app, um banco
e o site de vendas para todas (`ARQUITETURA-PRODUCAO.md` §2), e a pergunta da capacidade
virou outra: quantas barbearias um processo do app e um Postgres aguentam antes de crescer a
máquina — **não medido** (`ARQUITETURA-PRODUCAO.md` §7).

### 3.2 🟠 `[TÉCNICO]` Atualizar o app — um deploy, todas as barbearias juntas

~~A arquitetura garante "uma imagem, N instâncias", mas não define **como** subir uma
versão nova em dez containers, nem o que fazer quando a migração falha em um deles e
passa nos outros. Clicar dez vezes no EasyPanel não é processo.~~ *Sem objeto desde o
multi-tenant, e corrigido em 12/10/2026 — o texto acima é do desenho de uma instância por
barbearia.*

Hoje é um deploy só: o EasyPanel constrói a imagem da `main`, e o boot aplica as migrations
antes de o servidor subir (`apps/barbearia/scripts/startup.mjs`) — se uma falha, o servidor
não sobe. Todas as barbearias ficam sempre na mesma versão, o que acaba com o problema de
cima; em troca, **uma migration que falha derruba todas de uma vez**, e não uma.

**O que falta:**

- **O verde do CI mandar no deploy** (§3.8). Hoje nada impede a `main` quebrada de ir ao ar.
- **Saber o que o EasyPanel faz quando o container novo não sobe** — se o antigo continua
  atendendo ou se os sites caem até alguém agir. **Não conferido.**
- **Migration pesada para todo mundo junto.** Uma que reescreva uma tabela grande trava todas
  as barbearias enquanto roda. As de hoje mudam estrutura ou poucas linhas; com o volume de
  muitas barbearias, não medido.

O que segura até lá: cada migration nova tem sido conferida sobre um banco parado na anterior,
como o de produção, e rodando duas vezes (`ESTADO-ATUAL.md` §8) — a 0009 e a 0013 com teste na
suíte (`apps/barbearia/tests/hover-padrao.test.ts` e `apps/barbearia/tests/fuso-por-barbearia.test.ts`).

✅ **O backup de antes das migrations — FEITO em 17/10/2026.** O CMD do Dockerfile roda as
migrations e só depois lança o daemon do backup, cujo backup de boot vinha DEPOIS delas — e era
pulado se houvesse um com menos de 12 horas. A volta de uma migration que estragasse dado era o
backup das 03:00: o dia de agendamentos de todas as barbearias. Achado na revisão de 16/10.
Agora o boot de produção, com migration pendente num banco que já tinha migrations, faz um
`barbearia_<data>-antes-da-<NNNN>.sql.gz` na pasta do backup antes de mudar qualquer coisa — e,
**se esse backup falha, não migra e não sobe**: subir, ali, é mudar o banco de todas
(`backupAntesDasMigrations`, em `apps/barbearia/scripts/startup.mjs`). Para subir assim mesmo,
uma vez, sabendo o que faz: `MIGRAR_SEM_BACKUP=1`, e tirar depois. Fica de fora o `npm run dev`,
o `--ate=` da carga do Bayron e o banco novo. ⚠️ O daemon vê esse backup como recente e pula o do
boot: o estado depois das migrations entra no das 03:00. **Verificado:** 8 casos rodando o boot
de verdade (`apps/barbearia/tests/backup-antes-das-migrations.test.ts`), 8 reintroduções, as 8
vermelhas — uma só depois de reforçar o teste; e o arquivo restaurado num banco vazio voltou com
a migration anterior e a barbearia, e o boot sobre ele reaplicou a seguinte.

✅ **No ar desde 28/10/2026.** A `monorepo` entrou na `main` pelo PR #2, com o CI verde nos três
jobs, e foi implantada à mão: **o EasyPanel não faz deploy sozinho** — depois do merge, alguém
clica em Implantar. O boot saiu como o ensaiado no CI: o backup de antes da `0010`, as nove
migrations, o papel do app e os daemons. ⚠️ *Até 28/10 este parágrafo dizia "nada de 10/10 para
cá está no ar".* O passo a passo usado e o estado do servidor estão no projeto do claude.ai.

✅ **O merge não tem conflito** (conferido no GitHub em 17/10/2026): a `main` não tem nada que a
`monorepo` não tenha — o único commit dela fora da `monorepo` é o próprio merge do PR #1, sem
mudança de arquivo nenhuma.

✅ **A imagem provada antes do deploy — o job `imagem` do CI, desde 17/10/2026**
(`.github/workflows/testes.yml`): constrói o Dockerfile com o contexto do EasyPanel, põe um banco
na 0009 — o estado de produção —, sobe o container com o CMD dele e confere o que o primeiro deploy
tem de fazer: o backup de antes das migrations no volume, as migrations aplicadas, o papel do app,
a saúde, só as dependências de produção na imagem, o provisionador rodando dentro dele e o site da
barbearia nova abrindo; reiniciado, nada pendente e nenhum backup a mais. O deploy pelo CI (§3.8)
espera este job também. ✅ **Provado no GitHub em 25/10/2026**, no push do `96aadd4`, e de novo em
26/10 (`deda22c`): a imagem construída de verdade, com o Docker, e todas as conferências verdes. Até
então só tinha rodado sem Docker, sobre o build (13 conferências), porque o ambiente onde foi escrito
não pode ligá-lo.

### 3.3 🟠 `[TÉCNICO]` Backup — um só para todas as barbearias; o envio para fora voltou em 19/11/2026 — e o arquivo de lá nunca voltou

> ✅ **19/11/2026, 00:09 UTC: o envio para fora voltou.** A recusa de 10 a 18/11 ("The request body was too
> small", `IncompleteBody`) era **a chave do Backblaze, que não assinava**: um pedido sem corpo nenhum — listar o
> bucket, com o cliente do backup, no Console — voltou `SignatureDoesNotMatch` (HTTP 403), e o diagnóstico de
> 19/11 00:01 mostrou o mesmo nos envios pequenos ("Signature validation failed", de 16 e 600 bytes). O
> "corpo pequeno demais" dos maiores era a primeira coisa que o Backblaze conferia, não a causa. **Descartados,
> medidos:** o cliente (na imagem de produção, Node 22.23.5, contra um servidor de eco local, os envios de 16, 1200
> e 50 098 bytes chegaram inteiros, com o hash assinado conferindo), o IPv6 (com IPv4 forçado, igual) e a rede da
> VPS (12 000 bytes a um eco público chegaram inteiros, sem proxy no caminho). **O conserto:** uma chave nova, só do
> bucket `fadeline-backups`, de leitura e escrita, no Environment do app; o diagnóstico passou em todos os tamanhos,
> e `node scripts/backup.mjs` subiu o banco e as fotos. Por que a chave antiga parou de assinar, daqui não se sabe —
> foi trocada, apagada, ou o segredo foi colado com algo a mais. **Fica com você:** apagar no Backblaze a chave
> antiga (depois de conferir que nada mais a usa) e os `backups/diagnostico-*.bin` dos dois diagnósticos. Ainda
> falta, como antes, **restaurar o arquivo de lá** uma vez (a nota de 05/11, abaixo).
>
> **E para não voltar a enganar (19/11, no código, sobe no próximo deploy):** o `diagnosticar-envio.mjs` confere a chave
> primeiro, num pedido sem corpo (`conferirChave`, em `apps/barbearia/scripts/backup.mjs`), e, se ela não assina, para
> ali e diz para trocar a chave — antes, mandava ao suporte do armazenamento. E o cliente do envio tira o espaço e a
> quebra de linha das pontas da chave, do segredo, do endereço e do bucket, colados assim no Environment. Guarda:
> `apps/barbearia/tests/diagnosticar-envio.test.ts`, com 5 defeitos reintroduzidos, os 5 vermelhos.
>
> *(Até 19/11 este título dizia "desde a tarde de 10/11, o envio é recusado", com 🔴.)*

> ✏️ **05/11/2026 (revisão de 05/11):** o envio para fora funciona em produção desde 04/11 — a nota de 10/10
> abaixo ("no app novo em produção, não") ficou para trás —, e a tela de Sistema diz o último envio e acusa a
> falha (§2.68). **O que falta é restaurar o arquivo de lá**, num banco à parte, uma vez: backup que nunca
> voltou é suposição. O ensaio é um script desde 05/11, `apps/barbearia/scripts/ensaiar-restauracao.mjs` —
> restaura o `.sql.gz` num banco vazio de `ENSAIO_DATABASE_URL` (recusa o de `DATABASE_URL`, e o que já tem
> tabelas), confere as contagens, o RLS e a última migration, e, com `--fotos`, que cada foto que o banco cita
> está no arquivo. Guarda: `apps/barbearia/tests/ensaiar-restauracao.test.ts`, contra um backup de verdade do
> `backup.mjs`. ⚠️ **As fotos não ficam mais 30 dias na VPS:** só as 7 cópias mais novas (§2.69); o
> armazenamento de fora guarda o resto.

~~O backup diário com upload off-site já funciona por instância.~~ *Corrigido em 12/10/2026 —
era do desenho de uma instância por barbearia.* O backup roda no container do app
(`apps/barbearia/scripts/backup-daemon.mjs`: um no boot e um por dia, às 03:00 no `TZ` do
container) e gera dois arquivos — o `pg_dump` do banco inteiro, com todas as barbearias, e as
fotos de todas —, guardados por 30 dias (`apps/barbearia/scripts/backup.mjs`). O envio para
fora da VPS, para um armazenamento compatível com S3, existe no código e só liga com as
variáveis `S3_*`.

⚠️ **10/10/2026: no app novo em produção, não.** As variáveis `S3_*` não foram configuradas,
e o backup fica só no disco da VPS (§2.31).

⚠️ **Correção de 13/09/2026:** este item pedia "um teste de restauração de verdade, feito
uma vez, antes do primeiro cliente pago". **Ele foi feito — duas vezes — e a seção não
tinha sido atualizada.** Em 06/09/2026 contra Postgres 16 (backup de um banco com dados,
restauração num banco vazio: voltaram as linhas, as 36 constraints de tenant sobreviveram,
as sequences continuaram de onde estavam) e de novo em 11/09/2026 contra o banco já
carregado com os 820 registros reais do Bayron. As fotos entraram no backup em 11/09 e a
restauração delas é conferida por comparação de árvore (§3.7). Registro em
`ESTADO-ATUAL.md` §4.

⚠️ **11/10/2026: o backup também voltava sem as permissões do app** — restaurado, toda tela
respondia 500. Resolvido, com o reparo para os backups antigos (§3.11).

**O que continua faltando, e só aparece com N clientes:** estrutura de pastas no bucket e
credenciais — bucket único ou um por cliente. Com banco único multi-tenant, o backup deixou
de ser por instância e virou um só, o que torna a decisão mais simples e a falha mais cara.

~~⚠️ **12/10/2026, achado lendo o código:** o envio para fora lê o arquivo inteiro na memória
antes de mandar (`Body: readFileSync(filePath)`, em `apps/barbearia/scripts/backup.mjs`). O
arquivo das fotos junta a galeria de todas as barbearias e cresce com cada uma — e roda no
mesmo container que atende os sites. Não medido, e só morde com as `S3_*` ligadas; o conserto
é mandar em partes, lendo do disco aos pedaços. **Não feito.**~~

⚠️ **10/11/2026 — um envio recusado, e o log sem o porquê.** O envio do backup do boot foi recusado pelo
armazenamento com "The request body was too small", e os diários dos dias em volta subiram. A causa não se sabe:
a mensagem não está no SDK — vem do provedor —, e o log só tinha ela. **Feito na mesma noite, como diagnóstico, não
conserto** (`maybeUploadToS3`, em `apps/barbearia/scripts/backup.mjs`): a falha sai com o que o SDK sabe — o código
do provedor, o status HTTP, as tentativas dele e o id do pedido —, o tamanho do arquivo e o modo do envio; e o
envio tenta de novo, uma vez, um minuto depois. Medido contra o S3 de mentira: o SDK repete sozinho um 500, mas
não um 400 — a segunda tentativa é nossa. Se ela passar, o log diz "na segunda tentativa", e fica sabido que a
recusa é passageira; as duas falhando, o registro da tela de Sistema guarda o motivo da segunda. A espera é do
daemon do backup, à parte do site: o boot não espera nada.

✏️ **11/11/2026 — o diagnóstico chegou, e não é passageiro.** Rodado à mão no servidor, com o código novo: **4 de 4
recusados**, o arquivo do banco (12 KB) e o das fotos (49 KB), cada um com a segunda tentativa, todos com
`IncompleteBody`, HTTP 400 e o id do pedido — o provedor diz que **chegaram menos bytes que os anunciados**. O
diário das 03:00 de 11/11 também falhou, os dois arquivos: desde a tarde de 10/11, nada sobe. Conferido aqui, com as
mesmas versões do SDK: o pedido sai com o corpo inteiro, sem `Expect: 100-continue` (que o SDK só põe de 2 MiB para
cima) e sem pedaços. O último envio certo foi o diário de 10/11, no container de antes; o primeiro recusado, no boot
do primeiro container criado depois. **Hipótese, não confirmada:** a rede dos containers novos — tamanho de pacote
no caminho ou IPv6. Falta o teste que separa: um envio de poucos bytes e um de 2 KB, no console do servidor. Se os
dois falharem, é com o suporte do provedor, com os ids dos pedidos.

✅ **O teste que separa virou um comando** (11/11/2026, à noite): `node scripts/diagnosticar-envio.mjs`, no Console do
servidor — que não aceita colar. Ele mostra as interfaces do container com o MTU, os endereços que o DNS dá ao
armazenamento, envios de bytes aleatórios de 16 bytes a 12 KB com o tempo de cada um, os que falharem de novo com
IPv4 forçado, e uma leitura: "até X sobe, a partir de Y não" aponta para o tamanho do pacote; nenhum subindo, para o
provedor; IPv4 resolvendo, para o IPv6; a recusa que demora, para pacotes perdidos no caminho. Cada envio passa pelo
mesmo `enviarParaS3` do backup, com o cliente de `clienteDoS3` (`apps/barbearia/scripts/backup.mjs`) — só com um prazo
e uma tentativa por pedido. Os arquivos vão para `backups/diagnostico-…` (a regra de 30 dias os apaga), e os
registros do envio não mudam. ⚠️ **Achado no caminho:** no SDK desta versão, o `requestTimeout` sozinho só escreve um
aviso quando estoura — o pedido continua esperando; é o `throwOnRequestTimeout: true` que o faz desistir. O backup não
tem prazo nenhum: um envio pendurado prende o daemon do backup até o provedor responder. Guarda:
`apps/barbearia/tests/diagnosticar-envio.test.ts`.

✅ **E a saída do IPv6, pronta antes do diagnóstico** (11/11/2026): `S3_SO_IPV4=1` faz o backup conectar só por IPv4
(`opcoesDoClienteDoS3`, em `apps/barbearia/scripts/backup.mjs`; explicada no `apps/barbearia/.env.example`). Se a
leitura do diagnóstico disser que, com IPv4 forçado, o que tinha falhado subiu, é salvar a variável no ambiente do
app — sem deploy — e rodar o backup à mão para conferir. O diagnóstico não segue a variável: ele mede os dois
caminhos, cada um com o seu cliente, e diz na primeira linha como o backup de verdade conecta. Se a leitura apontar
para o tamanho do pacote, o conserto é na rede do servidor, não no código — o passo a passo mora no projeto do
claude.ai, porque descreve o servidor. Guarda: `apps/barbearia/tests/backup-envio.test.ts`.

✅ **E a falha agora chega a você** (11/11/2026): a tarefa de hora em hora dos avisos manda um e-mail por dia ao
`OPERADOR_EMAIL` enquanto o envio falhar ou parar (`apps/barbearia/src/lib/avisoDoBackup.ts`), com a hora, o motivo
e o último envio certo — a mesma regra da tela de Sistema (`situacaoDoEnvio`, agora em
`apps/barbearia/src/lib/backupNoDisco.ts`). A trava do "um por dia" é um arquivo na pasta dos backups,
`envio-para-fora.avisado`; sem ela gravada, nada sai. Guarda: `apps/barbearia/tests/aviso-do-backup.test.ts`.

✏️ **14/11/2026 — os três no ar.** O aviso por e-mail, o diagnóstico e o `S3_SO_IPV4` entraram no deploy de 12 a 14/11
(visto de fora em 14/11). Daqui não se sabe se o e-mail chegou nem se o diagnóstico já rodou: o print dele, inteiro
até a "Leitura", é o que decide o conserto.

✅ **Feito no mesmo dia, escolhido por você:** o envio vai em partes, com uma parte de 16 MiB na
memória por vez, e o arquivo de até 16 MiB num pedido só (`enviarParaS3`, em
`apps/barbearia/scripts/backup.mjs`). Parte que não sobe cancela o envio inteiro, para não deixar
parte órfã ocupando o bucket. Medido contra um S3 local, com um arquivo de 200 MB: o processo
chegava a 273 MB de memória; agora, 91 MB. E o SDK passou a mandar só o checksum que a operação
exige — o padrão da versão instalada manda um cabeçalho de checksum novo em todo envio, que
serviço compatível com S3 pode recusar. Guarda: `apps/barbearia/tests/backup-envio.test.ts`, contra
um S3 de mentira dentro da suíte. ~~⚠️ Não conferido contra o Backblaze de verdade — só contra
esse e contra o moto, um S3 local que segue o protocolo da AWS.~~ ✏️ *Conferido no Backblaze em 04/11/2026:
o banco e as fotos subiram, cada um num pedido só. O envio em partes — o dos arquivos de mais de 16 MiB —
continua sem ter rodado contra ele. Desde 05/11, a tela de Sistema diz se cada envio deu certo (§2.68).*

⚠️ **O bucket não se limpa sozinho.** Os 30 dias de `BACKUP_RETENTION_DAYS` valem para o disco da
VPS: o app apaga os arquivos velhos de lá, nunca os do bucket. Sem uma regra de ciclo de vida no
próprio bucket — apagar o que tem mais de 30 dias em `backups/` —, ele cresce para sempre, e a
conta junto. **O que falta é seu:** criar o bucket e a chave, pôr as `S3_*` no app de produção e
a regra no bucket. O passo a passo está no projeto do claude.ai, junto do resto da produção.

**Desde 12/10/2026, o painel do operador mostra o backup** (a tela de Sistema, §3.9): o último
arquivo do banco, com a idade, e o das fotos; quantos arquivos há, por quantos dias ficam e a hora
do diário, lidas das mesmas variáveis que o daemon usa; e se ele sai do servidor. Avisa quando o
último do banco tem mais de um dia e quando o backup não sai. Só quando você abre a tela.

### 3.4 🟠 `[TÉCNICO]` Monitoramento — o lado do app FEITO em 11/10/2026; falta o monitor, que é seu

Se o site de um cliente cair sábado de manhã, hoje você descobre quando ele liga. Falta
o mínimo: ping externo por instância e alerta no seu celular.

**Feito em 11/10/2026:** `GET /api/saude` (`apps/barbearia/src/pages/api/saude.ts`) responde 200
com `{"ok":true}` quando o app e o banco respondem, e 503 quando o banco falha ou demora mais de
3 segundos — banco travado também é banco fora (`apps/barbearia/src/lib/saude.ts`). Não é de
barbearia nenhuma, não diz nada além disso, e responde também a `HEAD`. Guarda:
`apps/barbearia/tests/saude.test.ts`.

**O que falta é seu:** escolher o serviço de monitoramento — há vários com plano grátis; confira
se o escolhido avisa no celular — e cadastrar dois monitores: o `/api/saude` do painel, e a
página de uma barbearia, que pega o que a saúde não vê — o certificado e o endereço. O endereço
de produção está no projeto do claude.ai.

**Desde 12/10/2026, a tela de Sistema do operador** junta o banco, as migrations, o backup, o
e-mail e a cobrança, com o que precisa de você em cima (§3.9). Ela mostra quando você abre — não
chama ninguém. O monitor continua faltando.

### 3.5 ✅ `[TÉCNICO]` Suspensão por inadimplência — FEITA em 08/10/2026

**Feita em 08/10/2026, sem tarefa agendada:** a suspensão sai do relógio — teste ou carência
vencidos (`apps/barbearia/src/lib/situacao.ts`, migration 0007). O site responde 503 com o
aviso e o WhatsApp da barbearia (`apps/barbearia/src/lib/siteForaDoAr.ts`), o painel abre só
a tela de assinatura, e nada é apagado. Religar é o status voltar a `active` — o que o
webhook da Asaas faz quando o pagamento entra (§4.14, no código desde 10/10/2026). ~~Até lá, à
mão, no `psql`~~ — desde 11/10/2026, a barbearia tirada do ar à mão e o teste que precisa de
mais dias se resolvem no painel do operador (§3.9), sem `psql`.

*Como estava:* dependia da decisão §1.3. Se a política fosse cortar, precisava de um jeito
de suspender a instância sem apagar dados e de religar em um clique.

### 3.6 ✅ `[TÉCNICO]` Exportação de dados do cliente — FEITA em 11/10/2026

*Como estava:* "Depende de §1.2. CSV de clientes e agendamentos, baixável pelo próprio dono no
painel. É resposta comercial a uma objeção de venda, não só conformidade."

**Feita em 11/10/2026**, com duas decisões suas do mesmo dia: **abre também fora do ar** — quem
saiu por falta de pagamento, por teste vencido ou por ter cancelado baixa os dados dele, pela
tela de assinatura, a única que abre nessa fase —; e **leva a data de nascimento**, com aviso na
tela, porque ela é também a senha da área do cliente. *Rejeitados por você:* só com o site no
ar; e o arquivo sem a data.

**Como ficou** (`apps/barbearia/src/lib/exportacao.ts`): em Configurações e na tela de
assinatura, "Seus dados", com dois botões — a lista de clientes (um por telefone, com o nome
mais recente, a data de nascimento, agendamentos, atendidos, faltas, desmarcados, o gasto nos
atendimentos, as reservas de produto, o primeiro e o último horário) e todos os agendamentos
(dia e hora no fuso da barbearia, serviço, barbeiro, preço, extras, situação, observações, quem
marcou). Só o dono baixa. Abre no Excel em português com dois cliques: `;` entre as colunas,
UTF-8 com BOM, dinheiro com vírgula.

⚠️ **Fórmula injetada:** o nome do cliente é digitado no site por qualquer pessoa, e a célula
que começa com `=`, `+`, `-` ou `@` vira fórmula na planilha do dono — um `=HYPERLINK(...)`
vira link plantado nela. Essas células saem com um apóstrofo na frente, que desliga a fórmula.
O link de desmarcar de cada agendamento nunca sai: é uma credencial.

Barbearia **encerrada** (status `cancelled`) não entra no painel; aí o caminho é o suporte. E o
termo ainda precisa dizer o que acontece com os dados de quem sai (§1.2).

Guarda: `apps/barbearia/tests/exportacao.test.ts` — 12 casos, com duas barbearias e uma fora do
ar, e o filtro por barbearia testado por cima do RLS: dentro da requisição o RLS esconderia uma
consulta sem ele. Contra o build: o download pelo botão, no ar e fora do ar, com o arquivo
conferido byte a byte.

### 3.7 ✅ `[TÉCNICO]` O backup não incluía as fotos — RESOLVIDO em 11/09/2026

**Era:** `scripts/backup.mjs` rodava `pg_dump` e salvava o banco inteiro e **nada do
volume**. O logo, a foto de capa, o favicon, a galeria e as fotos de produto viviam só
em `/data/uploads`, sem cópia em lugar nenhum.

Não era regressão — com SQLite o backup também era só do banco. Mas era menos visível: o
`.db` ficava no mesmo `/data`, e quem copiasse o volume levava tudo junto. O porte tirou
o banco do volume e ninguém percebeu que o volume tinha ficado de fora.

O tamanho do estrago: volume morto significava banco voltando inteiro e a barbearia sem
identidade visual nenhuma — que é justamente o trabalho manual do dono. Recuperar seria
pedir as fotos de novo para um cliente pagante.

**Feito.** Cada dia gera dois arquivos, separados de propósito:

```
barbearia_<data>.sql.gz          o banco
barbearia_<data>-fotos.tar.gz    o conteúdo de UPLOAD_ROOT
```

Restaurar um não deveria exigir o outro: banco corrompido com fotos intactas é o caso
comum, e nele ninguém quer mexer nas fotos. Os caminhos dentro do `tar` são relativos,
então a restauração é `tar -xzf <arquivo> -C /data/uploads` e funciona mesmo se o volume
estiver montado em outro lugar.

Três decisões que valem lembrar: falha no `tar` **não** invalida o backup do banco (o
dump já está no disco e é a parte insubstituível); barbearia sem foto nenhuma não gera
arquivo vazio; e a retenção passou a olhar os dois sufixos — sem isso o volume enche de
fotos antigas até o disco acabar, e disco cheio derruba o banco junto.

⚠️ **A regra do `UPLOAD_ROOT` está escrita em dois lugares** — `src/lib/uploads.ts` e
`scripts/backup.mjs`, que é `.mjs` e não importa o `.ts`. Repetição de regra foi
exatamente como o fuso horário se espalhou por 20 arquivos (§2.1), então
`tests/deploy.test.ts` lê os dois e falha se divergirem. Se divergissem em silêncio, o
backup salvaria uma pasta vazia dizendo que deu certo — o pior defeito possível num
backup.

`tests/backup-fotos.test.ts` (5 casos) confere o **conteúdo**, não a existência: as fotos
são restauradas num diretório limpo e comparadas com `diff -r` contra o original. Arquivo
que existe e não restaura é o mesmo que arquivo nenhum, com a desvantagem de parecer
backup.

⚠️ **Custo que ficou de pé:** as fotos são reempacotadas todo dia, mudem ou não. Com 30
dias de retenção são 30 cópias das mesmas imagens no bucket. Para uma barbearia é pouco;
se incomodar com 10 clientes, a saída é comparar o conteúdo antes de gerar e reaproveitar
o arquivo do dia anterior — mas aí restaurar um dia qualquer passa a exigir procurar o
arquivo mais recente até ele, e isso é complexidade num caminho que só é usado em
emergência. Foi deixado simples de propósito.

---

### 3.8 🟠 `[TÉCNICO]` O CI — FEITO em 10/10/2026; falta ligar o deploy a ele

Desde 10/10 a `main` vai para produção, e nada impedia um merge quebrado de derrubar o app no
ar. Agora o GitHub roda a suíte inteira **com banco**, o build dos dois apps e — só na `main`,
só com o app verde — o deploy (`.github/workflows/testes.yml`). Teste pulado conta como falha
(`apps/barbearia/scripts/conferir-resultado-testes.mjs`): sem banco, os testes que tocam dado
de cliente pulam em silêncio e o vitest sai verde. **Não rodou no GitHub ainda** — sobe com o
seu push; o que rodou foi a suíte que ele chama, aqui, e os 11 casos de
`apps/barbearia/tests/ci.test.ts`, que reprovam o arquivo se ele perder uma dessas garantias.

**O verde só manda em alguma coisa depois de um destes dois, que são seus:**

- **A branch protegida**, exigindo o job *"App da barbearia — suíte com banco e build"* antes
  do merge na `main`. É de graça em repositório **público** e paga em privado (documentação do
  GitHub, conferida em 10/10/2026). Hoje o repositório é público — e não deveria ser
  (`CLAUDE.md`): fechado, sem plano pago, esta saída some.
- **O deploy pelo CI:** no EasyPanel, desligar o *Auto Deploy* do app e copiar a URL do
  *Deployment Trigger* para o segredo `EASYPANEL_DEPLOY_APP` do repositório. Funciona com o
  repositório fechado. Sem o segredo, o job avisa e não faz nada — o deploy continua a cargo do
  EasyPanel, como hoje.

⚠️ **A primeira execução pode ficar vermelha por motivo que aqui não aparece:** o runner do
GitHub não é este container. O `pg_dump` dos testes do backup é instalado pelo próprio job, e a
imagem do Postgres é a do `docker-compose.test.yml` — mas é a primeira vez que roda lá.

### 3.9 ✅ `[TÉCNICO]` Ver e operar as barbearias sem `psql` — o painel do operador, FEITO em 11/10/2026; as telas, em 12/10/2026

**A pergunta, sua, em 11/10:** *"como faço para ver as barbearias ativas com sites ativos?
tem algum painel?"* Não tinha. O painel de cada barbearia mostra só a dela, e a única visão do
todo era o `psql` em produção — que também era o único jeito de estender um teste, tirar do ar
(§4.16) ou religar (§3.5). **Decidido por você no mesmo dia:** um painel já com as ações, cada
uma registrada; **entrar só com a senha** — *desde 13/10/2026, também com o código do celular,
se a variável estiver ligada (abaixo)*.

**As telas, pedidas por você em 12/10** — *"um painel de respeito, parecido com a interface do
painel do barbeiro, com várias telas"*; você escolheu as cinco abaixo e as anotações. O painel
ganhou o menu do lado, como o do barbeiro (`apps/barbearia/src/layouts/OperadorLayout.astro`), e
cada tela, um endereço (`apps/barbearia/src/pages/operador/`):

| Tela | Endereço | O que mostra |
|---|---|---|
| Início | `/operador` | Quantas barbearias estão no ar, quantas pagam e a receita prevista — quem paga × R$ 100: conta, não dinheiro que entrou —; o que a Asaas confirmou no mês, cada pagamento uma vez; os cadastros dos últimos 30 dias; onde cada barbearia está, numa barra; **o que pede atenção** — o teste que acaba em 3 dias, a carência, quem cancelou e sai em 15 dias, cada um com o WhatsApp do dono ali mesmo, e os eventos da Asaas que o sistema não resolveu —; quantas passaram do teste para o cartão; os cadastros por semana; e as últimas ações |
| Barbearias | `/operador/barbearias` | A lista de 11/10, com a busca e o filtro por fase. Cada linha leva à ficha |
| A ficha | `/operador/barbearias/N` | De uma barbearia: a fase, o endereço, o fuso, o dono e o contato, a assinatura; o uso — equipe, serviços, fotos, agendamentos em 7 e 30 dias e os próximos, só contagens —; o que falta no site, pelo mesmo medidor do painel do dono (§4.4); a linha do tempo — o cadastro, o fim do teste, a carência, o primeiro agendamento, cada evento da Asaas, cada e-mail ao dono e cada ação do operador —; as ações; e as anotações |
| Cobrança | `/operador/cobranca` | Se a cobrança está ligada, e em que ambiente; as assinaturas em vigor, as atrasadas e quem está saindo; os pagamentos e as falhas do mês; os eventos que pedem olho; e tudo o que o webhook recebeu, por tipo e de 50 em 50, com o valor e o meio de pagamento — do corpo do evento, só isso: o resto traz nome, e-mail e CPF do dono, e para achar o evento na Asaas basta o id |
| Registro | `/operador/registro` | Cada entrada no painel, cada ação e cada anotação, com data, hora e IP, por tipo e por barbearia, de 50 em 50 |
| Sistema | `/operador/sistema` | O banco — se responde, quanto ocupa, com que usuário o app conecta e se ele é superusuário (§3.10) —, as migrations aplicadas contra as do build, o último backup e se ele sai do servidor (§3.3), o e-mail, a cobrança, o cadastro, os endereços e o processo. Em cima, o que precisa de você — o problema antes do aviso; os mesmos alertas aparecem no Início. **Nenhum valor de variável secreta**: só se ela existe |

**As anotações** — *"liguei dia 12, paga sexta"*, na ficha. Até 1.000 caracteres, gravadas no
mesmo registro das ações (`acao = 'anotou'`, migration 0014), com data, hora e IP. **Não se
editam nem se apagam:** a anotação errada se corrige com outra — ⚠️ decidido na implementação,
falta você confirmar. Rejeitado: uma tabela de anotações à parte, com editar e apagar —
anotação que some não serve de histórico, e seria a única coisa do painel sem registro.

**Os dois relógios:** o que é da barbearia — o fim do teste, a carência, o dia do último
agendamento — sai no fuso dela (§2.1); o que é do operador — quando ele entrou, quando o evento
chegou, o mês da receita, as semanas dos cadastros — no padrão do produto, o de Mossoró
(`apps/barbearia/src/lib/operadorTela.ts`).

**Toda tela abre pela porta.** O `src/middleware.ts` deixa o prefixo `/operador/` inteiro passar
sem barbearia — e por isso cada página começa por `exigirOperador`
(`apps/barbearia/src/lib/operador.ts`), antes de qualquer consulta: porta fechada, 404; sem
sessão, a tela de entrar, que depois volta para a tela pedida — e só para tela do painel, nunca
para endereço de fora. `apps/barbearia/tests/operador-telas.test.ts` reprova a página que não
abrir assim, e a lista das telas é fechada: tela nova entra nela de propósito.

*Até 12/10, o painel era uma página só (`apps/barbearia/src/pages/operador.astro`, que não
existe mais): a lista, a contagem por fase, os eventos que pedem olho e as últimas ações.*

**Nenhum dado de cliente de barbearia** — nome, telefone, nascimento de quem agenda — em tela
nenhuma: só contagens (`apps/barbearia/src/lib/operadorBarbearias.ts`). A guarda reprova
qualquer coluna `customer_` nos arquivos do operador.

**As três ações**, na ficha de cada barbearia, cada uma numa transação, com a linha da
barbearia travada e gravada em `acoes_do_operador` (migration 0012) na mesma transação:

- **Estender o teste** — de 1 a 60 dias, contados do último dia do teste ou de hoje, se ele já
  venceu (`fimDoTesteEstendido`, em `apps/barbearia/src/lib/situacao.ts`). Só para quem está no
  teste: quem paga não tem teste; quem foi tirada do ar à mão, reativa primeiro. A que estava
  fora do ar pelo teste volta na hora.
- **Tirar do ar** — exige digitar o endereço dela; o motivo fica no registro. O site passa a
  dizer "temporariamente indisponível" e o painel do dono abre só a assinatura, como no §3.5.
  O webhook não religa quem foi tirada à mão (`MEXE_SOZINHO`, em `apps/barbearia/src/lib/cobranca.ts`).
- **Reativar** — volta com o status que tinha, lido do registro, e com os prazos de antes: o
  relógio não parou, e o teste que venceu durante a suspensão volta vencido — a tela diz, e o
  caminho é estender. Sem registro (tirada do ar fora do painel), ele pergunta: em teste — com
  7 dias, se não havia prazo — ou em dia. ⚠️ Até 12/10, o registro podia estar gravado como
  texto, e ele perguntava mesmo com registro (§2.36).

As três valem **na hora**: a ação descarta o cache de barbearias, que segurava o status por até
30 segundos.

**Como ligar:** sem a variável `OPERADOR_SENHA_HASH`, nenhuma tela existe — 404, como qualquer
endereço inventado. Na sua máquina, `npm run operador:senha` (em `apps/barbearia`) pede a senha
duas vezes sem mostrar e imprime uma linha; ela vai para as variáveis do serviço e, se quiser o
painel no desenvolvimento, para o `.env`. Reinicie o app. O painel abre **só no endereço do
painel** (`PAINEL_URL`, ou `painel.<DOMINIO_BASE>`) — no endereço de qualquer barbearia,
`/operador` e as telas são 404. As telas de 12/10 não pedem variável nova: a 0014 é aplicada pelo
boot. O endereço de produção e o passo a passo do EasyPanel ficam no projeto do claude.ai, não
aqui: este repositório é público.

⚠️ **Os riscos — o primeiro, aceito por você:**

- **Só a senha, sem segundo fator.** Quem a tiver tira qualquer barbearia do ar e dá teste a
  quem quiser — e, desde 12/10, vê os números do negócio. O que existe em volta: hash lento
  (scrypt), no máximo 5 tentativas por IP e 20 no total a cada 15 minutos, sessão de 8 horas, e
  **toda entrada gravada com o IP** — olhe o Registro de vez em quando: uma entrada que não foi
  sua aparece ali. Trocar a senha (o hash) derruba quem estiver dentro. ~~*Rejeitado por você:* o
  segundo fator.~~ *Desde 13/10/2026, escolhido por você: o código de 6 dígitos, opcional — abaixo.
  Sem a variável ligada, este risco continua igual.*
- **O limite mora na memória do processo** (`apps/barbearia/src/lib/rateLimit.ts`): zera a
  cada deploy. E qualquer um pode gastar as 20 tentativas do total e te deixar 15 minutos sem
  entrar — a troca de segurar quem testa senhas de muitos IPs.
- **Tirar do ar não cancela a assinatura na Asaas.** Quem paga por cartão continua sendo
  cobrado até alguém cancelar lá. A tela avisa antes do botão, e o pagamento que chegar para
  barbearia tirada à mão aparece em "pedem olho" — o webhook o ignora de propósito.
- **O hash fica nas variáveis do servidor:** quem vê o EasyPanel vê o hash, e com senha fraca dá
  para adivinhar fora do servidor. O script recusa menos de 9 caracteres; use uma frase de
  quatro ou cinco palavras. ⚠️ *Era 12 até 26/10/2026 — baixado para 9 por decisão sua. Na tentativa
  pela tela, o limite de tentativas segura; o risco é o hash visto no EasyPanel: uma senha de 9 só com
  números, ou uma palavra com números, se adivinha fora do servidor em dias. Com o segundo fator
  ligado, o hash sozinho não basta para entrar.*
- **A lista e o Início carregam todas as barbearias de uma vez:** servem para dezenas, não para
  milhares. O Registro e a Cobrança vão de 50 em 50.

*Não feito, sugestões:* ~~o segundo fator~~ — ✅ feito em 13/10/2026, abaixo —; ~~estender a carência de quem tem a cobrança
atrasada~~ — ✅ feito em 12/10/2026, abaixo —; cancelar a assinatura na Asaas pelo próprio
painel; encerrar uma barbearia; e o alerta no celular (§3.4) — o painel mostra, mas não chama.

**26/10/2026 — liberar os telefones da equipe**, da varredura: na ficha de barbearia fora do ar ou
encerrada, desliga a equipe menos o dono, e o WhatsApp de cada um volta a servir noutra (§2.59).

**12/10/2026 — estender a carência**, escolhido por você. Na ficha de quem está com a cobrança
atrasada: de 1 a 60 dias, contados do último dia da carência — ou de hoje, se ela já venceu, e
aí o site volta na hora. Fica no registro, como as outras ações.

- **O banco guarda o FIM novo**, `tenants.carencia_ate` (migration 0016); `past_due_since`
  continua dizendo quando a cobrança falhou. A fase usa o mais tarde dos dois — estender não
  encurta (`apps/barbearia/src/lib/situacao.ts`). *Rejeitado:* empurrar `past_due_since` para a
  frente — a conta daria o mesmo, e a data da falha, que a ficha mostra, passaria a mentir.
- **Vale para aquele atraso só.** Um gatilho do banco apaga a extensão quando `past_due_since`
  muda — pagou, ou atrasou de novo —, e um CHECK recusa carência estendida sem atraso. São cinco
  lugares do código que mexem no atraso; o que esquecesse de apagar deixaria a extensão de um
  atraso valendo para o seguinte.
- ⚠️ **O dono recebe de novo o e-mail "a cobrança do cartão não passou", com a data nova:** o
  aviso da carência é um por prazo, e o prazo mudou (`apps/barbearia/src/lib/avisos.ts`). Se a
  extensão acabar sem pagamento, aí sim sai "o site saiu do ar", com a data nova.
- ⚠️ **Não mexe na Asaas.** Ela continua tentando o cartão nos dias dela, e o pagamento que
  passar põe a barbearia em dia — com ou sem a extensão. Quem cancela durante a carência
  estendida fica no ar até o fim dela.

**Guarda:** `apps/barbearia/tests/carencia-estendida.test.ts` — a regra, os leitores da fase (o
cache de barbearias, o login, os avisos, a cobrança e o operador leem a extensão; o arquivo que
esquecer reprova) e o banco; e casos em `apps/barbearia/tests/operador.test.ts`,
`apps/barbearia/tests/cobranca.test.ts` e `apps/barbearia/tests/avisos.test.ts`. 18 defeitos
reintroduzidos, os 18 vermelhos. No navegador, contra o build, com a migration aplicada pelo
usuário do app sem superusuário: a barbearia fora do ar pela cobrança volta na hora — 14
conferências, no computador e no celular.

**13/10/2026 — o código de 6 dígitos**, escolhido por você: o segundo fator que tinha ficado de
fora em 11/10. Opcional, por variável: com `OPERADOR_SEGUNDO_FATOR`, a tela de entrar pede a senha
**e** o código de um aplicativo no celular (Google Authenticator, Microsoft Authenticator,
1Password…); sem ela, só a senha, como antes — e o Sistema avisa, em produção
(`apps/barbearia/src/lib/segundoFator.ts`).

- **Como liga:** `npm run operador:segundo-fator`, na sua máquina. Ele gera o segredo, mostra o QR
  code no terminal — e a chave, para digitar se o celular não ler —, **pede um código do
  aplicativo e só imprime a linha da variável se ele conferir**: QR lido errado não vira variável
  no servidor. Cole no EasyPanel e reinicie. O QR é feito no próprio repositório
  (`apps/barbearia/scripts/qr.mjs`), sem pacote de fora tocando no segredo; conferido lendo de
  volta e, em 13/10, por um leitor de fora (o jsQR): as oito máscaras, das versões 1 a 10, 72 de 72.
- **A conta:** TOTP, a da RFC 6238 — HMAC-SHA1, 6 dígitos, 30 segundos —, o padrão que todo
  aplicativo entende. Vale o código de agora e o de 30 segundos para cada lado (relógio torto).
  **O mesmo código não entra duas vezes** — o último aceito fica guardado; ⚠️ na memória do
  processo, como o limite de tentativas: um deploy esquece.
- **A resposta não diz qual dos dois errou:** "Senha ou código errado". ⚠️ Decidido na
  implementação — falta você confirmar. O log diz: "senha CERTA e código errado" é o aviso de que
  a senha vazou — troque-a. O código só é conferido com a senha certa, para um código roubado
  com a senha errada não gastar o seu.
- **A sessão nasce da porta:** ligar, trocar ou tirar a variável derruba toda sessão de operador
  aberta, como trocar a senha. E **variável fora do formato desliga o painel do operador (404)**,
  como o hash torto: quem pensa que ligou o código não pode estar, sem saber, só com a senha.
- ⚠️ **Perdeu o celular?** Rode o script de novo e troque a variável — o segredo antigo para de
  valer. Sem acesso ao EasyPanel, o painel do operador fica fechado: é o preço.

**Guarda:** `apps/barbearia/tests/segundo-fator.test.ts` — os exemplos da própria RFC, no app e no
script; a variável e a porta; a janela e o código usado; a sessão; o script de verdade, com o
código certo e com o errado; e, com banco, a rota. `apps/barbearia/tests/qr.test.ts` — o QR contra a
tabela da norma e lido de volta, máscara a máscara. No navegador, contra o build, com a variável
gerada pelo script: 12 conferências — a tela pede o código, o errado não entra, o certo entra, o
mesmo código de novo não, a variável torta dá 404, e tirá-la derruba a sessão aberta.

**Guarda:** `apps/barbearia/tests/operador.test.ts` — 40 casos (39 em 11/10; o fuso de 12/10 pôs
mais um): a senha certa e só ela, o hash do script aceito pelo app, os 404 fora do endereço e sem
a variável, o limite por IP e o total, o cookie de barbeiro que não serve de operador, a troca de
senha derrubando a sessão, cada ação mudando só a barbearia escolhida e valendo na hora, e a
lista sem dado de cliente. 32 reintroduções de defeito, as 32 vermelhas — duas só depois de
reforçar o teste: a chave do lacre separada da do painel, e reativar quem está no ar. A lista
fechada de quem roda como dono do banco ganhou um arquivo, com o motivo
(`apps/barbearia/tests/rls.test.ts`), e a de páginas públicas que não perguntam o endereço, as
quatro do operador (`apps/barbearia/tests/host-tenant.test.ts`). Contra o build: 35 conferências
no navegador — entrar, filtrar, tirar do ar e ver o site sair, reativar e ver voltar, vencer o
teste e estender, sair —, a 0012 aplicada pelo `scripts/startup.mjs` sobre um banco parado na
0011, e o 404 sem a variável. **O E2E achou um defeito que a suíte não via:** a página mandava
`Referrer-Policy: no-referrer`, e com ela o navegador manda `Origin: null` no POST de formulário —
o "Sair" era recusado pela conferência de origem (§2.30). Virou `same-origin`, que para fora dá o
mesmo.

**Guarda das telas, de 12/10:** `apps/barbearia/tests/operador-telas.test.ts` — 31 casos: a porta
em cada tela, antes de qualquer consulta, e a lista fechada delas; as rotas de `/api/operador/`
conferindo o endereço e a sessão antes de ler o corpo; nenhuma coluna de cliente nos arquivos do
operador; a volta só para tela do painel; as semanas e o mês no relógio do operador; o nome de
cada evento da Asaas; o Sistema sem valor de segredo, com o alerta grave antes do aviso; a 0014
sobre um banco parado na 0013; e, com banco, os números do Início, a Cobrança — cada pagamento e
cada falha uma vez —, a ficha, a anotação pela rota, o registro com os filtros e as páginas, e o
Sistema. As listas fechadas cresceram: as seis telas no lugar da página única
(`apps/barbearia/tests/host-tenant.test.ts`), e os números e o Sistema entre os arquivos que rodam
como dono do banco, com o motivo (`apps/barbearia/tests/rls.test.ts`). 29 reintroduções de
defeito, as 29 vermelhas — duas só depois de reforçar o teste: a ordem do "pede atenção", que os
dados do teste já traziam na ordem certa, e a guarda do JSON (§2.36). Contra o build, com o app
falando pelo usuário sem superusuário (§3.10): 64 conferências no navegador — as seis telas no
computador e no celular, entrar e voltar à tela pedida, tirar do ar, reativar achando no registro
como ela estava, estender e ver o site voltar na hora, anotar, os filtros, nenhum segredo no HTML
—, sem erro de JavaScript; e a 0014 aplicada pelo `scripts/startup.mjs` sobre um banco parado na
0013, como dono sem superusuário — rodar de novo não faz nada.

### 3.10 ✅ `[TÉCNICO]` O app fala com o banco como superusuário — RODADO em produção em 28/10/2026

> ✏️ **05/11/2026 (revisão de 05/11):** este 🟠 dizia "falta rodar em produção". Rodou no deploy de 28/10, e
> desde então o app entra no banco por um usuário sem superusuário (§0). O que segue vale como está: migration
> nova não pode pedir superusuário, e banco restaurado passa pelo `scripts/permissoes-do-app.mjs` (§3.11).

Em produção, o `DATABASE_URL` do app é o superusuário que a imagem do Postgres cria. O RLS não
muda com isso — o caminho do dono já passava por cima dele —, mas um defeito que deixasse SQL
arbitrário chegar ao banco viraria comando com poder total: ler arquivo do servidor, mexer em
outro banco, criar usuário. O app só precisa ser **dono das tabelas** — as migrations do boot e
o `pg_dump` do backup dependem disso — e poder assumir `barbearia_app`.

**Feito:** `apps/barbearia/scripts/usuario-do-app.mjs`, para rodar uma vez no console do
container. Cria um usuário sem superusuário — a senha vem por variável de ambiente, nunca por
argumento nem na tela —, passa a ele a posse do banco, do schema e de cada tabela, e prova com a
URL nova, antes de qualquer troca, que tudo funciona. Voltar atrás é devolver o `DATABASE_URL`
antigo. O passo a passo de produção, com os nomes de lá, está no projeto do claude.ai.

⚠️ **A armadilha que o ensaio confirmou:** o acesso automático do app a toda tabela nova (a
`0003`) é, no PostgreSQL, por CRIADOR. Depois da troca, quem cria tabela é o usuário novo — e
sem repetir a regra para ele, a próxima migration criaria uma tabela trancada para o app: 500 em
toda tela que a usasse, com o deploy verde. O script repete.

**Ensaiado em 11/10/2026** no estado de produção — migrations aplicadas pelo superusuário, uma
barbearia dentro: a troca; rodar de novo sem estragar nada; o boot com a URL nova; o roteiro E2E
inteiro — e, com o servidor falando pelo usuário novo, os E2E do painel do operador, da cobrança e
da exportação, os três que mais usam o caminho do dono do banco; o backup e o provisionador com
ela; uma migration futura criando tabela que o app lê e grava; e a recusa de tudo que é de
superusuário — criar papel, ler arquivo do servidor, mudar a configuração, criar banco, rodar
programa.

⚠️ **O que muda daqui em diante:**

- Migration que precise de superusuário — extensão não confiável, papel novo — não roda mais no
  boot: `apps/barbearia/tests/usuario-do-app.test.ts` reprova as que pedirem, da 0013 em diante.
  Se uma for mesmo necessária, roda à parte, com o superusuário.
- **A migração do Bayron** recria o banco: os passos com o banco recriado rodam com o
  `DATABASE_URL` do superusuário — a `0004` só concede o papel com ele; conferido: o usuário
  novo, mesmo já membro, não pode concedê-lo a si de novo —, e o script roda de novo no fim
  (`ROTEIRO-MIGRACAO-PRODUCAO.md` §0.2).
- Banco novo: o primeiro boot é com o superusuário; o script vem depois.

Guarda: `apps/barbearia/tests/usuario-do-app.test.ts`.

### 3.11 ✅ `[TÉCNICO]` O backup restaurado voltava sem as permissões do app — RESOLVIDO em 11/10/2026

**Achado no ensaio do §3.10**, restaurando de verdade: o backup diário rodava
`pg_dump --no-privileges`. O arquivo trazia as tabelas e os dados, e nenhum GRANT. Restaurado num
banco vazio, como o próprio script ensinava, o banco voltava inteiro — e o papel do app, que é
quem lê as tabelas em toda requisição, sem acesso a nada: toda tela, 500. E o boot não via,
porque só conferia se o papel podia ser *assumido*. Num servidor novo, sem o papel na hora de
restaurar, era pior: as políticas de RLS nem eram criadas. O teste de restauração de 06/09
(`ESTADO-ATUAL.md` §4) conferiu as linhas e as constraints — não o app lendo o banco
restaurado —, e foi antes do RLS existir.

**Agora:**

- o backup leva os privilégios (`apps/barbearia/scripts/backup.mjs`);
- o boot confere que o papel do app **lê** as tabelas que toda tela usa, e que toda tabela de
  barbearia tem a rede de RLS — e recusa subir sem isso, dizendo o que rodar
  (`apps/barbearia/scripts/startup.mjs`);
- `apps/barbearia/scripts/permissoes-do-app.mjs` devolve exatamente o acesso que as migrations
  dão — o papel, as políticas, os GRANTs e as exceções —, para o banco restaurado de um backup
  antigo, ou num servidor novo.

⚠️ **Todo backup feito até 11/10/2026 é do tipo antigo:** restaurado, ele precisa do
`permissoes-do-app.mjs` — e o boot avisa.

**Ensaiado em 11/10/2026, nos três casos:** backup antigo no mesmo servidor — o boot recusa, o
reparo resolve; backup novo no mesmo servidor — sobe direto; backup novo num servidor NOVO, sem o
papel — 54 erros na restauração, o boot recusa, o reparo cria o papel e as 17 políticas. Nos três,
a matriz de permissões do papel do app — tabela por tabela, sequência por sequência, e a rede de
cada tabela — saiu igual à de um banco recém-migrado; no último, o E2E do aviso e do mapa passou
inteiro contra o banco restaurado.

Guarda: `apps/barbearia/tests/usuario-do-app.test.ts` — o boot recusando o banco sem
permissões, e o reparo devolvendo exatamente as das migrations. Migration nova que tirar acesso
do papel do app e não entrar no reparo deixa o teste vermelho.

### 3.12 ✅ `[TÉCNICO]` A imagem levava as dependências de desenvolvimento — e o provisionador nunca rodou no container — RESOLVIDO em 11/10/2026

A imagem copiava o `node_modules` inteiro do build: TypeScript, vitest, o drizzle-kit e o esbuild
antigo que vem com ele — com 4 falhas de segurança moderadas conhecidas (`npm audit`). Nada disso
roda em produção. Agora um estágio à parte do `apps/barbearia/Dockerfile` instala só as
dependências de produção, do mesmo lock: o `npm audit --omit=dev` dá zero, e o `node_modules`
ficou menor — 351 MB contra 452 MB, medido fora do Docker.

**Achado no caminho:** o provisionador (`npm run db:provisionar`) importa código de `src/lib` e
`src/db`, e o `src/` não entrava na imagem — o script **nunca rodou no container**, e o documento
de produção mandava rodá-lo lá para a prova da cobrança. Agora as duas pastas entram, e o `tsx`,
que o executa, virou dependência de produção.

**Conferido rodando** o estágio de produção simulado — só as dependências de produção, o `dist`,
os scripts e as migrations: as migrations pelo boot, o provisionador criando uma barbearia que
abre, o backup, a saúde e o roteiro E2E inteiro; e o `npm ci` do lock novo com o npm 10 e o
npm 11. *Não conferido:* um `docker build` de verdade — este ambiente não tem Docker. O primeiro
deploy é a prova, e o build fica um pouco mais longo: são dois `npm ci`.

**De carona, registrado e não mexido:** `seed-relatorio-demo.mjs` e `wipe-appointments.mjs`
importam o `better-sqlite3`, que saiu das dependências no porte para Postgres — não rodam desde
então. ✅ **Apagados em 12/10/2026**, com o `docs/WIPE-APPOINTMENTS.md`, e a exceção do
`better-sqlite3` saiu da guarda — que agora também reprova exceção sem uso.

Guarda: `apps/barbearia/tests/deploy.test.ts` — o estágio de produção; todo pacote que um script
importa em `dependencies`, com o provisionador seguido até o `src/`; e o `src/` que ele usa
dentro da imagem.

### 3.13 ✅ `[TÉCNICO]` A fila do webhook da Asaas parada não aparecia em lugar nenhum do app — RESOLVIDO em 17/10/2026

**O que a Asaas faz** (documentação conferida em 17/10/2026): quando a entrega do webhook falha,
ela tenta de novo; com **15 falhas seguidas, interrompe a fila**. Os avisos novos continuam sendo
gerados e deixam de ser enviados até alguém reativá-la — no painel dela, em *Integrações →
Webhooks*, ou pela API —, e aí os parados voltam a ser processados, na ordem, se o envio for
sequencial. **Ficam guardados por 14 dias; depois disso, são apagados.** Ela também manda e-mail
durante a falha e a interrupção, para o e-mail cadastrado no webhook.

**Por que importa aqui:** a fase de cada barbearia só muda pelo webhook (`ARQUITETURA-COBRANCA-V1.md`
§5.3). Com a fila parada, quem pôs o cartão no fim do teste ou pagou na carência continua com o
prazo correndo e sai do ar tendo pago — e o aviso de atraso de quem não pagou também não chega. ⚠️
*A revisão de 16/10 disse que "aviso perdido não volta". Estava errado: volta, ao reativar a
fila, dentro dos 14 dias. O risco é ninguém perceber.*

**Agora:** o Início e o Sistema do painel do operador perguntam à Asaas como está o webhook que
aponta para este app (`GET /webhooks`; `filaDoWebhook`, em `apps/barbearia/src/lib/operadorSistema.ts`)
e avisam: fila interrompida, webhook desligado, nenhum webhook com o endereço deste app, sem o token,
fora de ordem e as falhas que a Asaas já contou. A tela só lê — reativar é na Asaas, **depois** de
consertar o motivo: reativar sem consertar interrompe de novo. A pergunta sai das telas, não da
conta dos números, que continua rodando sem rede. *Não conferido contra a Asaas de verdade — só
contra a documentação e uma Asaas de mentira, como o resto da cobrança (§4.14).*

**Verificado:** 11 casos (`apps/barbearia/tests/fila-do-webhook.test.ts`), 7 reintroduções, as 7
vermelhas — e uma oitava trocada por ser equivalente: comparar o nome sem minúsculas, que o `URL`
já devolve em minúsculas. Contra o build, com uma Asaas de mentira: a fila interrompida no Início e
no Sistema, as 15 falhas, a fila reativada e o aviso sumindo, e a Asaas fora do ar virando atenção
sem travar a tela. O build do `881b969` reprova sete delas.

## 4. Especificações que faltam escrever

### 4.1 ✅ `[TÉCNICO]` Tela inicial sem fotos — RESOLVIDA em 06/09/2026

**Topo.** `apps/barbearia/src/components/Hero.astro` tem duas versões: com foto (a de
sempre) e, sem foto, uma versão tipográfica — fundo escuro, dois focos de brilho na cor
de destaque **do cliente**, cidade em cima e nome em serifada grande. Verificado
renderizando as duas, em 1280px e em 390px.

⚠️ **Três defeitos corrigidos junto, e o primeiro era grave:**

1. **Sem foto, o site caía na foto do Bayron.** O fallback era
   `assets/fotos-videos/foto-inicial5.png`, cravado no código: uma barbearia nova abriria
   o site e veria a fachada de outra. Pior que retângulo preto. Agora a foto do Bayron só
   aparece na instância dele, por um interruptor explícito no componente.
2. **O botão tinha a cor cravada** (`bg-[#0f766e]`), então não seguia a cor do cliente —
   exatamente o que a skill `barbearia-paleta` proíbe. Virou token `bg-teal`.
3. **Título e subtítulo eram texto do Bayron no código.** As colunas `tagline` e
   `hero_subtitle` já existiam na tabela `settings` e **nenhum componente as lia**. Agora
   o topo usa o que o cliente escreveu.

**Resto da página, feito em 06/09/2026.** O diagnóstico inicial ("as seções vazias
renderizam") estava certo mas era pequeno demais: quatro componentes **não estavam
vazios, estavam cheios de conteúdo do Bayron cravado no repositório**.

| Componente | O que uma barbearia nova mostrava | Agora |
|---|---|---|
| `Testimonials.astro` | **6 depoimentos com nome de pessoa real** (`data/depoimentos.json`) | Só na instância do Bayron, e só se o arquivo tiver conteúdo |
| `FAQ.astro` | Perguntas respondidas com a operação do Bayron | Idem |
| `Gallery.astro` | Fotos do Bayron importadas em tempo de build | Idem |
| `Services.astro` | Catálogo do Bayron inteiro — "Corte Social", "Degradê + Barba", combos | Lista os serviços **do próprio banco**; sem serviço, a seção some |
| `Products.astro` | `<h2>Produtos Boris</h2>` cravado, ignorando a coluna `products_section_title` que já existia | Lê a coluna; sem produto ativo, a seção some |
| `Header.astro` / `Footer.astro` | **Logo do Bayron** como fallback de quem não subiu logo | Sem logo, só o nome |
| `Footer.astro` | Assinatura "Premium Barber" para todo mundo | Só o Bayron |
| `Footer.astro` | Link "Painel Administrativo" apontando para **um dia fixo** (`/admin/dia/2026-06-02`) | `/admin` |
| `Header.astro` | Menu com links fixos para seções que não existem mais | Link cujo alvo não renderiza é removido no carregamento |
| `Location.astro` | Bloco "Horário" com rótulo e nada embaixo; mapa em branco | Some quando não há horário / endereço |

**Como foi verificado.** O site foi servido duas vezes contra bancos diferentes — um com
`short_name='Vintage'` e um com `'Bayron'` — e a página renderizada em navegador de
verdade. Com os arquivos do Bayron **preenchidos** no repositório, o site da Vintage não
mostrou nenhum deles:

```
VINTAGE  seções: hero | servicos | localizacao | contato     vazamentos: (nenhum)
BAYRON   seções: hero | galeria | servicos | depoimentos | localizacao | faq | contato
```

⚠️ **Um bug encontrado só porque os dois casos foram testados.** `Services.astro` e
`Products.astro` ficaram com `getSettings()` sem `await` — depois do porte Postgres a
função é assíncrona, então `cfg.shortName` era `undefined` e a comparação dava `false`
**sempre**. O site da barbearia nova ficou correto por acidente; **o do Bayron perdeu o
próprio catálogo**. `astro check` acusa (`Property 'shortName' does not exist on type
'Promise<Settings>'`), mas o projeto tem 277 erros de base e um erro a mais não aparece.
Lição em `ARQUITETURA-MULTI-TENANT-V1.md` §12.

**Falta desta seção:** nada no código dos componentes. A ressalva que estava aqui — de
que as migrations plantavam os dados do Bayron em qualquer banco novo e desarmavam tudo
isto — caiu em 13/09/2026 com o §4.6. O que sobrava era o discriminador do §4.7: o portão
era `shortName === "Bayron"`, texto que o próprio cliente edita. Desde 09/10/2026 é o endereço,
`ehOBayron()` (`lib/bayron.ts`).

---

### 4.1.1 A regra

Regra acordada: **nenhuma seção meia-boca** — ou tem conteúdo, ou não é renderizada.
Galeria vazia some, depoimentos vazios somem, produtos somem (a maioria das barbearias
não vende nada). Sobra um site mínimo de quatro blocos que já é respeitável: topo,
serviços, localização e rodapé.

⚠️ **Uma seção com o conteúdo de outra barbearia é pior que uma seção vazia.** Foi o que
o §4.1 encontrou: o problema não era "renderiza vazio", era "renderiza cheio, com dados
de outro negócio". Ao escrever componente novo, a pergunta não é "e se estiver vazio?",
é "de quem é esse texto?".

⚠️ **Ficou mais urgente com o provisionamento automático.** A promessa nova é que o
cliente pague e já veja a plataforma na cor dele. Se ele pagar e cair num site com o
nome, o endereço e as avaliações de outra barbearia, a promessa quebra no primeiro
minuto — e era exatamente isso que as migrations de SQLite faziam, até saírem do
repositório (§4.6).

### 4.2 ✅ `[TÉCNICO]` Cor de destaque — o dono escolhe a dele, e a logo sugere desde 13/10/2026

⚠️ **Correção de 11/09/2026: esta seção estava desatualizada.** Ela listava "campo de
cor em `/admin/configuracoes`" e "decidir se o painel também vira a cor do cliente"
como pendências. **As duas já estavam feitas**, e ninguém tinha atualizado aqui — quase
custou reimplementar o que existe.

**Feito em 01/09/2026:** `src/lib/accent.ts` deriva os três tokens de uma cor de marca
com contraste garantido, `Layout.astro` injeta a sobrescrita, 13 testes cobrem o
comportamento. Ver `ARQUITETURA-PRODUTO-V1.md` D5.1 e D5.2.

**Conferido em 11/09/2026, servindo de verdade** — e não por leitura de código:

| O quê | Resultado |
|---|---|
| Campo no painel | `/admin/configuracoes` tem seletor de cor, campo hex, botão "padrão" e prévia |
| Gravação | `api/admin/settings.ts` aceita **só** `accentColor`; `hover` e `light` são derivados no servidor |
| Um caso difícil de verdade | Vinho `#6b1f2a`, que reprova cru em site claro, virou `#6b1f2a` / `#4f171f` / `#dd8895` |
| Contraste recalculado | 11,32:1 e 14,24:1 com branco; o claro dá 7,57:1 sobre fundo escuro; o hover **escurece**, como manda a regra do site da barbearia |
| Chegou na tela | O `:root` do site do Bayron saiu com a cor nova; o da outra barbearia continuou no padrão |
| O painel ficou neutro | Nenhuma sobrescrita de `:root` no `/admin` — a decisão registrada abaixo está implementada |

**Decidido e implementado: o painel NÃO vira a cor do cliente.** Se o painel pega a cor
de cada cliente, ele deixa de parecer o seu produto — suas capturas de tela, tutoriais e
suporte ficam diferentes a cada cliente. O site é a marca dele; o painel é a sua.

~~**Falta só uma ponta, e é melhoria, não bloqueio:** extrair cores candidatas da logo no
onboarding (sugerir, nunca aplicar sozinho). Sem isso o dono digita o hex ou usa o
seletor — o que já resolve.~~

✅ **13/10/2026, escolhida por você: as cores da logo.** Em Configurações — e não no cadastro, que
não recebe logo: ela sobe depois, na mesma página —, com a logo enviada aparecem até quatro cores
tiradas dela, da mais presente para a menos (`apps/barbearia/src/lib/coresDaLogo.ts`). Ficam de
fora o fundo transparente, o que não tem cor — preto, branco, cinza, o quase-preto com um tom —,
a borda serrilhada e o tom quase igual a um já escolhido. Tocar numa só preenche o campo, pelo
mesmo caminho do seletor: a prévia e o aviso de *"clara demais"* vêm junto, e o site só muda
depois de Salvar. A conta roda no navegador, sobre a logo reduzida a 96 px. **Visto rodando**,
com uma logo dourada e preta: as sugestões foram o dourado e o vinho de um filete, o preto não;
tocar no dourado mostrou o aviso e a prévia em `#8d721b`; recarregar sem salvar não mudou nada;
salvar gravou `#8d721b`. Guarda: `apps/barbearia/tests/cores-da-logo.test.ts`.

### 4.3 ✅ `[TÉCNICO]` Painel administrativo com resumo de verdade — CONFERIDO em 13/09/2026

⚠️ **Correção de 13/09/2026: esta seção estava desatualizada.** Ela dizia que "o painel
ainda mostra pouco" e listava quatro pendências — agenda de hoje, faturamento da semana e
do mês, próximos agendamentos e faltas. **As quatro já estavam implementadas.** É a
segunda seção com esse defeito em três dias (a primeira foi o §4.2, em 11/09), e o risco é
o mesmo: planejar em cima de um mapa que mente, e reimplementar o que existe.

Conferido em `src/pages/admin/index.astro` (559 linhas), lendo a página inteira:

| O que o item pedia | Onde está |
|---|---|
| Agenda de hoje | Contagem do dia, receita prevista e botão "Ver agenda de hoje" para `/admin/dia/<data>`. A lista completa é a página do dia, de propósito — o painel é resumo, não substituto da agenda |
| Faturamento da semana e do mês | Dois cards (`revenueWeek`, `revenueMonth`) e um gráfico de barras da receita por dia da semana corrente |
| Próximos agendamentos | Lista das próximas 48 h, só `confirmed`, ordenada por horário, no máximo 8 |
| Faltas | Bloco de alertas com **atrasados** (passou da hora e continua `confirmed`) e **faltas dos últimos 7 dias, com o valor perdido somado** |

Tudo escopado por barbearia (`eq(appointments.tenantId, tenant.id)`) e por papel: barbeiro
comum vê só os próprios, admin vê todos. O medidor de completude do §4.4 vive na mesma tela.

### 4.4 ✅ `[TÉCNICO]` Medidor de completude no painel — FEITO em 10/09/2026

Empurra o dono a preencher sozinho e reduz suporte — uma das duas alavancas que derrubam
a hora de suporte, e a R$ 100 isso decide se existe margem (§1.4 e `PRECIFICACAO.md` §5.1).

**Feito em 10/09/2026.** A regra está em `src/lib/completude.ts` (função pura, 13 testes)
e o card no topo de `/admin`. Cada item entrou respondendo uma pergunta só: *que mensagem
de WhatsApp no sábado isso evita?*

⚠️ **São duas listas, não uma porcentagem.** Uma barbearia pode ter 90% dos campos
preenchidos e **não receber um agendamento sequer**, por falta do primeiro serviço. Dizer
"90% completo" ali é pior que não ter medidor. Enquanto faltar serviço, barbeiro com
expediente, WhatsApp ou endereço, aparece só o que impede de **funcionar**, em vermelho e
sem porcentagem. Resolvido isso, vira a barra com o que falta para ficar **apresentável**.

⚠️ **Mostra três itens de cada vez.** A primeira versão listava os oito pendentes; na
tela, 15% com oito linhas paralisa — o dono olha, não sabe por onde começar e não faz
nenhum. Os três mais pesados valem metade dos pontos; o resto fica atrás de um clique.

⚠️ **O exemplo original desta seção não era implementável.** Ela dizia *"faltam fotos da
galeria"*, mas a galeria é build-time (`import.meta.glob` dos assets), sem tabela nem
coluna — não dá para medir por barbearia. Mede-se logo, capa, ícone e OG, que têm coluna
em `settings`. Ligar a galeria enviada pelo painel continua pendente.

**Pesos, para quem for mexer:** logo 20; horários publicados, texto sobre a barbearia e
frase do topo 15 cada; foto de capa e cor da marca 10; Instagram, avaliações do Google e
SEO 5 cada. Peso alto para o que gera pergunta, baixo para o que é cosmético.

### 4.5 ✅ `[TÉCNICO]` Catálogo de serviços sugerido — FEITO em 11/09/2026

**Era:** barbearia nova nascia com **zero serviço**. O site aguentava — a seção não é
renderizada até existir o primeiro (§4.1) — mas o resultado era um site apresentável e
**inútil ao mesmo tempo**: sem serviço não entra agendamento, e nada na tela dizia que
faltava alguma coisa. A tela em branco é o pior lugar para deixar alguém que acabou de
pagar.

**Feito.** Quando a lista está vazia, `/admin/servicos` oferece oito serviços comuns de
barbearia masculina. Um clique cria todos, já vinculados aos barbeiros ativos com
duração — sem o vínculo o serviço existe e **não é agendável**, porque `api/services.ts`
junta `services` com `barber_services`.

⚠️ **Eles entram sem preço, e essa é a decisão que vai parecer estranha depois.**

Preço de corte muda de cidade, de bairro e de posicionamento. Um valor sugerido que o
dono não reparou vira o preço no site dele — e ele descobre quando o cliente chegar no
caixa com outra expectativa. **Preço errado no ar é pior que preço faltando.**

Então os serviços entram **inativos e com preço zero**. Inativo não aparece no site nem
no agendamento, então ninguém vê "R$ 0,00" em lugar nenhum — conferido servindo o site
com os oito criados: `/api/services` devolveu `[]` e a página não tinha uma ocorrência
de "0,00". E `api/admin/services/[id].ts` passou a **recusar ativar serviço com preço
zero**: sem essa regra, um clique em "ativar" publicaria R$ 0,00 e a intenção do preço
vazio viraria defeito.

⚠️ **As durações são estimativa, não pesquisa.** Estão ali porque
`barber_services.duration_minutes` é obrigatório e porque chutar 30 minutos para tudo
produziria agenda errada. São editáveis na mesma tela. Não foi possível pesquisar preço
nem duração de mercado (busca na web bloqueada no ambiente de trabalho), e preferiu-se
não ter número a apresentar chute com cara de dado.

**Por que um botão e não o provisionamento.** Plantar dado que o dono não pediu foi
exatamente o §4.6 — as migrations enfiavam os dados do Bayron em todo banco novo,
inclusive 5.0 com 227 avaliações. Aqui o dono aperta: o catálogo é sugestão que ele
aceitou, não fato que apareceu. O endpoint recusa (409) se a barbearia já tiver qualquer
serviço.

`tests/catalogo-sugerido.test.ts` (9 casos) vigia menos "o catálogo é criado" e mais o
que ele **não** pode fazer: não entra sozinho, não entra duas vezes, e não põe preço
nenhum no ar. Verificado que falha ao remover cada uma das duas recusas.

⚠️ **O que sobrou desta frente:** o FAQ padrão e os textos institucionais de exemplo,
citados na versão antiga desta seção, continuam sem existir. Não bloqueiam: sem FAQ a
seção não é renderizada (§4.1).

### 4.6 ✅ `[TÉCNICO]` As migrations plantavam os dados do Bayron em todo banco novo — RESOLVIDO, conferido em 13/09/2026

⚠️ **Correção de 13/09/2026: esta seção estava desatualizada, e era a pior do documento
para estar.** Ficou marcada 🔴 e no topo da ordem sugerida do §6 durante dias depois de o
problema ter deixado de existir — mandando refazer trabalho que já estava feito.

**O que era.** Descoberto em 06/09/2026, ao testar o §4.1 contra um banco criado do zero:
as migrations de SQLite não criavam só tabelas, elas **inseriam os dados do Bayron**.

| Migration | O que inseria |
|---|---|
| `0006_products.sql` | Três produtos Boris (`Óleo Mentolado`, `Balm Classic`, `Tônico`), ativos, com preço e foto |
| `0007_combos.sql` | O "Combo Boris" |
| `0009_settings.sql` | A linha `settings` inteira do Bayron: nome, `short_name='Bayron'`, endereço **R. Jaen Menescal, 174**, Instagram `@barbearia_bayron`, horários, SEO, `products_section_title='Produtos Boris'` e **avaliação 5.0 com 227 avaliações** |

O item mais grave era a avaliação: `google_rating='5.0'` e `google_review_count=227` saíam
publicados, com `schema.org/AggregateRating` no HTML, para uma barbearia que nunca recebeu
uma avaliação. Não é "conteúdo errado" — é propaganda enganosa assinada pelo seu produto, e
o Google indexa.

**Por que acabou.** Duas coisas, nesta ordem:

1. O porte para Postgres (06/09) trouxe migrations novas. `0000_init_postgres.sql` só cria
   tabelas, os `TEMPLATE_DEFAULTS` de `lib/settings.ts` são neutros, e a `0001` só cria o
   tenant `bayron` quando encontra dados para backfillar.
2. As migrations de SQLite **saíram do repositório**. Conferido em 13/09/2026:
   `apps/barbearia/drizzle/` tem quatro arquivos — `0000_init_postgres.sql`,
   `0001_tenants.sql`, `0002_barber_phone.sql` e `0003_rls.sql` — e o **único** `INSERT
   INTO` que restou em todos eles é o backfill condicional do tenant na `0001`, que só
   dispara se já existirem barbeiros, settings ou agendamentos.

Não há mais caminho no código que crie um banco SQLite, então não há mais banco novo que
possa nascer sendo "Bayron". A correção proposta na versão antiga desta seção — tirar os
`INSERT` da `0006`, `0007` e `0009` — ficou sem objeto: os arquivos não existem.

Coberto pelo teste *"banco novo NÃO nasce com o tenant do Bayron"*.

⚠️ **Duas pontas soltas que estavam penduradas aqui, e não são esta seção:**

- O discriminador `shortName === "Bayron"` continua no código. Virou o §4.7 abaixo.
- ✅ ~~`migracao-postgres/` e `migracao-tenants/`, na raiz do monorepo, estão **versionadas** e
  guardam cópias das migrations — a `0001` de lá **diverge** da que está em `drizzle/` —
  mais dois patches de 388 KB e 196 KB. Eram entregas de passo. Hoje são a armadilha de
  alguém aplicar a cópia errada. Apagar, ou mover para `docs/historico/`.~~ **Apagadas em
  12/10/2026**, escolhido por você: continuam no histórico do git, e o que apontava para elas —
  documentos, comentários de teste e a mensagem de erro de `apps/barbearia/src/lib/settings.ts` —
  passou a apontar para o lugar de hoje.

### 4.7 ✅ `[TÉCNICO]` `shortName === "Bayron"` decide o que aparece no site — RESOLVIDO em 09/10/2026

Era: dez lugares — oito componentes (`Header`, `Footer`, `Hero`, `FAQ`, `Gallery`,
`Products`, `Services` e `Testimonials`), o `layouts/Layout.astro` e o relatório impresso —
comparavam o nome curto da barbearia com o texto `"Bayron"` para decidir se mostravam o
conteúdo dele cravado no repositório: o logo empacotado, a foto do topo, os depoimentos, o FAQ,
o catálogo agrupado por categoria, a imagem de prévia (`public/og.jpg`) e a logo do relatório.
O `short_name` é editável em `/admin/configuracoes`: quem digitasse "Bayron" ali herdava o
conteúdo de outra barbearia, no site de quem está pagando. *(O título deste item dizia "oito
componentes" desde 13/09; eram dez lugares desde 27/09.)*

**Visto num navegador em 09/10/2026, contra o build anterior:** uma barbearia de endereço
`impostor`, com o nome curto "Bayron", servia o FAQ, os depoimentos, o logo, a foto do topo e a
prévia do Bayron.

**Feito:** uma função só, `ehOBayron()` (`lib/bayron.ts:23`), pelo `slug` da barbearia — que o
dono não edita e é único no banco —, chamada nos dez lugares. O cadastro passou a recusar o
endereço `bayron` (`lib/enderecosReservados.ts`): nem num banco ainda sem o Bayron alguém o
pega. O do Bayron nasce da migration 0001, não do cadastro, e não é afetado. Depois: o
impostor não recebe nada; o Bayron continua com tudo.

De carona, saíram do `src/config.ts` as constantes do Bayron que nada importava — o WhatsApp
com o número falso, o Instagram, o endereço, o mapa e o horário. Sobrou o `TOPSALAO_URL`, o
destino do botão de agendar.

Guarda: `tests/bayron-pelo-endereco.test.ts` — a regra, o endereço reservado, nenhuma
comparação de nome com "Bayron" em `src/` (com controle de que o padrão pega as formas antigas),
os dez lugares chamando a função e o `config.ts` só com o `TOPSALAO_URL`.

⚠️ **O conteúdo continua cravado no repositório.** O que mudou foi quem o recebe. Tirá-lo
de lá — o Bayron com logo, depoimentos e FAQ no banco, como qualquer barbearia — é o que faz
a função e as dez chamadas sumirem.

### 4.8 ✅ `[DECISÃO]` Dois caminhos para a barbearia nascer — DECIDIDO em 24/09/2026

**Autoatendimento, com 7 dias grátis e cartão no cadastro.** O dono se cadastra sozinho,
recebe o painel na hora e escolhe entre três layouts de site, com as cores dele.
Sobrevive o `/cadastrar`; o `/onboarding` e o
`/envios` saem (§4.15). A decisão, as duas alternativas rejeitadas e o que ela custa
estão em `PLANO-PRODUTIZACAO.md` §13.

**O que ela abriu:** os três layouts (§4.13), o teste e a cobrança (§4.14), a landing que
conta a história antiga (§4.15) e o endereço publicado sem revisão (§4.16). E adiantou
para o primeiro cadastro o prazo do contrato (§1.2) e da política de suporte (§1.4).

Os três bloqueios listados abaixo continuam valendo — mudaram de "motivo para não
decidir" para "o que tem que existir antes de abrir o cadastro" (§6).

<details><summary>Como a pendência estava antes da decisão</summary>

Encontrado em 15/09/2026, listando as rotas do monorepo — depois de o segundo já estar
construído.

| | Onde | O que faz |
|---|---|---|
| `/onboarding` | site de vendas | O dono manda nome, WhatsApp, endereço, serviços com preço, horários e **até 30 fotos**. Grava com protocolo num SQLite próprio. **Você** revisa em `/envios` e monta o site |
| `/cadastrar` | app da barbearia | O dono preenche quase os mesmos campos e a barbearia **nasce no ar na hora**, com os serviços e os preços dele |

**São dois produtos, não duas telas.** O primeiro é o que a landing vende, com todas as
letras, na tabela comparativa contra Trinks, AppBarber e Booksy:

> **Quem monta a sua página** — *eles:* você, sozinho, preenchendo formulário ·
> *aqui:* ✓ **Eu monto inteira, do zero**

E mais abaixo: *"Se você não preencher: não vai para o ar até estar bom."* O
autoatendimento põe o produto na coluna da esquerda — a do concorrente.

⚠️ **A contradição ainda não está no ar**, e é de propósito: `/cadastrar` só existe com
`CADASTRO_ABERTO=1`, e sem a variável a rota responde **404** — não 403, que anunciaria
que ela existe. O botão na landing obedece à mesma variável.

**O que trava o autoatendimento hoje, se a decisão for por ele:**

1. **Não existe cobrança** (§3.5). Cadastro aberto sem cobrar é barbearia fantasma
   ocupando endereço no domínio do produto, para sempre.
2. **Não existe contrato nem LGPD** (§1.2, adiado por decisão do dono). Desconhecido
   gravando dado de cliente dele no seu banco, sem termo aceito.
3. **Slug é endereço no seu domínio.** O primeiro estranho que pegar `bayron` fica com
   ele, e o que ele publicar é seu problema perante o Google.

**Decisão necessária: qual dos dois sobrevive.** Enquanto os dois existirem, os dois
precisam ser mantidos — e a landing precisa escolher uma história.

</details>

### 4.9 ✅ `[TÉCNICO]` A tela de agendar é branca quando não há serviço — RESOLVIDO em 09/10/2026

Era (visto em 15/09/2026, no site de uma barbearia recém-criada): `/agendar` renderizava
"Escolha o serviço — Passo 1 de 4" e nada embaixo — sem lista, sem aviso, sem saída. Barbearia
nova nasce sem serviço quando o dono deixa os preços em branco no cadastro, e o botão "Reservar
horário" do site levava a essa tela no primeiro minuto do teste grátis — quando o dono decide se
vai pagar.

**Feito:** sem serviço para agendar, a tela diz *"Agende pelo WhatsApp — No momento, os horários
desta barbearia são marcados direto com ela"*, com o botão do WhatsApp da barbearia, montado
pela mesma função do rodapé, com o 55 (`pages/agendar.astro:27`, `pages/agendar.astro:296`). Sem
WhatsApp cadastrado: *"Agendamento indisponível — volte em breve"*, sem link quebrado. "Sem
serviço" é o `/api/services` vazio: ele só traz serviço ativo com barbeiro ativo, então serviço
que ninguém faz também conta como nenhum.

Guarda: `tests/agendar-primeiro-minuto.test.ts` (o fonte da página); na tela, conferido num
navegador contra o build.

### 4.10 ✅ `[TÉCNICO]` A página "Como fica" do site de vendas não tem nenhuma imagem — RESOLVIDO em 09/10/2026

Era: `/demo`, o destino do link do menu e do botão "Ver como fica" do topo, mostrava quatro
recados para o desenvolvedor — *"Coloque a imagem em `public/demo/site.png`"* — no lugar das
quatro telas. Um dono de barbearia que clicasse ali fechava a aba.

**Feito:** os quatro prints, tirados em 09/10/2026 contra o build da `monorepo`, de uma
barbearia **fictícia** montada para isso — a *Barbearia Exemplo*, de Natal: três barbeiros,
sete serviços, três produtos e três meses de agenda gerados, cerca de 2 mil agendamentos entre
concluídos, faltas, cancelados e confirmados à frente. Nada do Bayron: a marca é dele, e os
depoimentos são de clientes reais (`FLUXO-COMPLETO.md`).

| Arquivo, em `apps/vendas/public/demo/` | O que mostra |
|---|---|
| `site.png` | o topo e os serviços com preço |
| `agendamento.png` | o passo do dia e do horário, só com os horários livres |
| `agenda.png` | a agenda de uma segunda cheia, no painel |
| `relatorio.png` | o relatório de setembro, um mês fechado |

Conferido servindo o build do site de vendas: as quatro carregam, nenhum recado, nenhum erro de
JavaScript. As quatro somam 206 KB, em PNG de paleta.

⚠️ **O print do site não tem foto.** A barbearia de exemplo não tem foto que se possa usar, e o
site dela sai na versão tipográfica (`PENDENCIAS-ABERTAS.md` §4.1) — enquanto o texto ao lado
promete *"suas fotos"*. Fica para a landing nova (`PENDENCIAS-ABERTAS.md` §4.15): ou muda o
texto, ou entra o print de um cliente com foto, com a autorização dele.

⚠️ **Refazer os prints** — o layout mudou, o painel ganhou tela — é remontar a barbearia de
exemplo. O que a montou e tirou os prints ficou na sessão de 09/10, fora do repositório.

### 4.11 ✅ `[TÉCNICO]` A avaliação publica "0,0" e as estrelas são enfeite — RESOLVIDO em 13/10/2026

Dois defeitos na mesma seção, vistos servindo o site em 15/09/2026.

**Publica nota zero.** Com `google_rating` vazio, a seção renderiza **"0,0 — Baseado em 0
avaliações"** com cinco estrelas douradas acesas, e emite `AggregateRating` no HTML com
`ratingValue: 0`. É a regra do §4.1.1 — *nenhuma seção meia-boca* — sendo quebrada pela
seção cujo próprio comentário no código a cita.

**As cinco estrelas não olham a nota.** `Testimonials.astro`: `Array.from({ length: 5 })`,
todas pintadas de `text-yellow-400`. Uma barbearia com 3,8 mostraria cinco estrelas
cheias. No Bayron (5.0) parece certo por coincidência.

Hoje nenhum dos dois está no ar, porque a seção inteira só aparece no site do Bayron — desde
09/10/2026 decidido pelo endereço, `ehOBayron()` (§4.7). Os dois acordam no dia em que a seção
for generalizada.

✅ **13/10/2026, escolhido por você entre as travas pequenas.** A conta saiu para
`apps/barbearia/src/lib/avaliacao.ts`: nota de 1 a 5 e pelo menos uma avaliação, ou o bloco não
aparece; e as estrelas pintam o que a nota manda — 4,8 pinta 80% da quinta —, pelo recorte do
próprio SVG. E, no caminho, três coisas da mesma seção:

- **A nota não aparecia em site nenhum fora o do Bayron**, embora Configurações tenha o bloco
  "Avaliações do Google" para todo dono e o medidor de completude dissesse *"Mostra sua nota real
  no site"*. Agora o bloco da nota vale para toda barbearia que preencher a nota e a quantidade;
  os depoimentos continuam só no site do Bayron — são dele. E o medidor pede a nota e a
  quantidade; antes bastava o link, que sozinho não mostra nada. ⚠️ **Decidido na implementação —
  falta você confirmar.**
- **O JSON-LD de nota saiu.** A seção punha no HTML a nota e os depoimentos do Google como
  `AggregateRating` e `Review`, e a regra do Google proíbe: *"Don't aggregate reviews or ratings
  from other websites"* — e página de negócio falando de si mesmo nem é elegível às estrelas na
  busca (developers.google.com/search/docs/appearance/structured-data/review-snippet, lido em
  13/10/2026). Não trazia estrela nenhuma, e arriscava uma penalidade que tira os resultados
  enriquecidos do site inteiro.
- **Configurações aceitava a nota 5,9:** o primeiro dígito ia até 5, e a casa decimal, livre.
  Agora vai até 5,0 (`FORMA_DA_NOTA`, no mesmo arquivo).

**Visto rodando**, contra o build: sem nota, a seção não aparece; com 4,8 e 127, "4,8 — Baseado em
127 avaliações", com a quinta estrela em 80% e o link do Google; o 5,9 recusado em Configurações; o
medidor deixando de pedir a nota quando ela está lá; e o site do Bayron sem nota, com os
depoimentos e sem "0,0". Guarda: `apps/barbearia/tests/avaliacao.test.ts`.

### 4.12 ✅ `[TÉCNICO]` O hover do botão padrão reprova no contraste — RESOLVIDO em 09/10/2026

Era: o `--color-teal-hover` padrão, `#0d9488`, é **mais claro** que o `--color-teal`
`#0f766e`, e o texto branco em cima caía abaixo do piso de 4,5:1 — o botão ficava legível
parado e piorava com o mouse em cima. Contradizia a regra da skill de paleta: no site da
barbearia, o hover **escurece**. Valia para toda barbearia que não escolheu cor — o Bayron
inclusive — e para o painel inteiro.

| Cor | Com branco — medido em 09/10/2026 com o `contraste()` de `lib/accent.ts` (WCAG 2.1) |
|---|---|
| `#0f766e`, o botão | 5,47:1 ✓ |
| `#0d9488`, o hover antigo | **3,74:1** ✗ |
| `#0b5f58`, o hover novo | 7,52:1 ✓ |

*Os números registrados em 15/09 — 5,24 e 3,59 — não se reproduzem; a conclusão era a mesma.*

**O hover morava em quatro lugares, e só um estava certo:** o `ACCENT_PADRAO` de
`lib/accent.ts` (`#0b5f58`), que o provisionamento de barbearia nova já usava. O token do
`global.css` (o do painel), o padrão de `lib/settings.ts` e o padrão da coluna no banco tinham o
antigo — e o site de quem não escolheu cor lê o do banco. A seção do combo na página inicial
cravava os dois hex na classe, `bg-[#0f766e] hover:bg-[#0d9488]`: no site de quem escolheu
vinho, o botão do combo continuava verde — visto no build anterior.

**Feito,** com os sete consertos do primeiro minuto, que você pediu em 09/10/2026; o tom é o que
o código já tinha como padrão. Os quatro lugares são o `ACCENT_PADRAO` (`styles/global.css:22`,
`lib/settings.ts:92`, `db/schema.ts:369`), e o botão do combo usa as cores do tema
(`components/ComboBoris.astro:63`). A **migration 0009** troca o padrão da coluna e conserta as
linhas gravadas com o par antigo exato — quem escolheu cor não é tocado. ⚠️ **Na migração da
produção ela roda depois da carga do SQLite, e é ela que conserta o Bayron**
(`ROTEIRO-MIGRACAO-PRODUCAO.md` §4.4).

Guarda: `tests/hover-padrao.test.ts` — o contraste e o "mais escuro", os quatro lugares iguais ao
`ACCENT_PADRAO`, nenhuma cor cravada em classe de `.astro` (com controle) e a 0009 contra o banco:
conserta o par antigo, em minúsculas e em maiúsculas, e a linha gravada pelo padrão antigo; não
toca o vinho nem o hover próprio de quem tem o verde; roda duas vezes.

### 4.13 ✅ `[TÉCNICO]` A cara do site no cadastro — um layout e a cor do dono, FEITO em 08/10/2026

> **Decidido em 08/10/2026: um layout no lançamento**, com **uma** cor escolhida pelo dono no
> cadastro e o fundo do layout (`PLANO-PRODUTIZACAO.md` §13). Os outros dois layouts ficam
> para quando houver clientes pagando que peçam. O resto desta seção é o desenho de três,
> mantido como registro.
>
> **Feito em 08/10/2026:** o `/cadastrar` pede a cor — oito prontas e uma livre — e a frase do
> topo, com a prévia do topo do site na cor escolhida (`JORNADA-DO-BARBEIRO.md` §2.4). Os
> outros dois layouts continuam fora, até haver cliente pagando que peça.

Decidido em 24/09/2026 (`PLANO-PRODUTIZACAO.md` §13): o dono escolhe entre **três
layouts**, e **as cores são dele**. Hoje o site tem **um** layout, a paleta "Dark
Industrial" de `src/styles/global.css`, e o que muda de uma barbearia para outra é a cor de
destaque (§4.2, `lib/accent.ts`), o conteúdo e as fotos.

**Onde a escolha acontece — decidido em 27/09/2026:** no cadastro, antes do cartão, no
bloco "Sua marca" que o `/cadastrar` já tem. O site já nasce com o layout e a cor
escolhidos. Rejeitado: escolher no painel, depois de entrar — o cadastro ficaria mais
curto, mas o site nasceria no padrão e dependeria de o dono lembrar de trocar.
Recomendado junto: pedir a frase do topo no mesmo bloco. Detalhe, com o efeito no
medidor de completude, em `JORNADA-DO-BARBEIRO.md` §2.4.

**"Estilo" quer dizer estrutura** — ordem e forma das seções, topo com ou sem foto. Foi a
opção maior das duas que estavam na mesa: são três layouts para manter, testar e passar
no contraste, para sempre. Rejeitada: estilo como paleta sobre a mesma estrutura, porque
a paleta é do dono.

**O princípio das cores já existe, e vale estender:** o dono escolhe o tom, e
`derivarAccent()` ajusta só a luminosidade até o texto passar no contraste, preservando a
matiz (13 testes). Ele nunca consegue deixar o próprio site ilegível.

~~**Ainda falta decidir — e muda o tamanho do trabalho:**~~ — decidido em 08/10/2026: uma
cor, e o fundo do layout. As duas perguntas, como estavam:

- **Quantas cores.** Hoje é **uma**: como cor, `api/admin/settings.ts` só aceita
  `accentColor`. Se o dono quiser a principal e uma de apoio, são duas — e o painel, o
  banco e a derivação de contraste passam a lidar com um par, não com uma cor.
- **E o fundo.** Os três layouts são escuros, ou o dono pode ter site claro? Se o fundo
  também for escolha dele, a garantia de contraste deixa de ser uma cor sobre um fundo
  conhecido e passa a ser qualquer combinação — em três estruturas.

O que já vale, e passa a valer para os três:

- A regra do §4.1.1: seção sem conteúdo do cliente não aparece.
- A skill `barbearia-paleta`: cada layout tem que passar no contraste com **qualquer** cor
  que o dono escolher, não só com a padrão.
- `PLANO-PRODUTIZACAO.md` §2: três, nunca N. Pedido de um quarto, sob medida, é agência.

⚠️ **O site nasce sem foto** (`PLANO-PRODUTIZACAO.md` §13). No primeiro dia, o layout é
quase tudo o que o visitante vê. Layout que depende de foto grande no topo fica pior sem
ela do que um que não depende — e vai ser julgado exatamente sem ela. Dos três, pelo menos
um tem que ficar bom sem foto nenhuma, e ser o que o cadastro sugere.

Desde 25/09/2026 o dono sobe galeria, logo, capa e fotos de produto no painel logo depois
do cadastro — isso muda o segundo dia, não o primeiro minuto. E cada layout tem que tratar
a galeria como opcional: abaixo de 3 fotos ela não existe (`src/lib/galeria.ts`).

### 4.14 🔴 `[TÉCNICO]` A cobrança — FEITA no código em 10/10/2026; a prova no sandbox começou em 23/11/2026, e falta o resto do roteiro

> **23/11/2026 — a prova começou: o cadastro do cartão, ponta a ponta, no sandbox.** Pela máquina do
> dono — `npm run dev` e um túnel do `cloudflared` (a saída 2 do roteiro abaixo) —, com a Bayron do
> banco de desenvolvimento no teste. Respondido:
>
> - **Que evento chega no dia do cadastro:** o `CHECKOUT_PAID` e, depois, o `SUBSCRIPTION_CREATED`,
>   nessa ordem. **Nada é cobrado no cadastro**: a página da Asaas diz "Pagamento confirmado", mas
>   a primeira cobrança fica `PENDING` para o fim do teste.
> - **O `CHECKOUT_PAID` NÃO traz o cliente:** `checkout.customer` e `checkout.customerData` vêm
>   nulos; vem o `externalReference` ("barbearia:N"). O cliente chega no `SUBSCRIPTION_CREATED`.
> - **O `SUBSCRIPTION_CREATED` traz o `checkoutSession`** (o id do Checkout) e o cliente; o
>   `externalReference` vem nulo — nele, no cliente e nas cobranças.
> - **Os dados do titular:** com `customerData`, a Asaas exige o pacote inteiro (e-mail, CPF ou
>   CNPJ, telefone, rua, número, CEP e bairro) e recusa com 400 o que vier pela metade — era o que
>   ia, e nenhum dono conseguia cadastrar o cartão. Sem ele, a página pede tudo ao titular. Consertado
>   (`abrirCheckout`, commit `86e2905`).
> - **O `nextDueDate` corre na frente:** logo depois do cadastro, a assinatura já tinha a primeira
>   cobrança (no fim do teste) e o `nextDueDate` um mês depois; horas depois, duas cobranças pendentes
>   e o `nextDueDate` **dois** meses depois — sem nada pago.
> - **A fila do webhook parou com 2 falhas**, não 15 (o túnel caiu, provavelmente com a máquina
>   dormindo), e o
>   contador de falhas (`penalizedRequestsCount`) voltou a 0 quando um envio passou. Retomada, os
>   avisos guardados chegaram em segundos, em ordem.
>
> **O que isso desmentiu no código — consertado no mesmo dia**, cada um com o defeito desfeito e o
> caso certo vermelho (15 mutações, as 15 pegas — 4 delas dos três problemas que uma revisão
> independente achou no próprio conserto):
>
> 1. **As notificações da Asaas nunca eram desligadas para o dono novo:** o desligar só saía do
>    `CHECKOUT_PAID`, que vem sem cliente — conferido no sandbox, o cliente ficou com
>    `notificationDisabled: false`. Agora sai também do `SUBSCRIPTION_CREATED`, quando o cliente é
>    novo para a barbearia.
> 2. **A assinatura removida na Asaas, por fora do painel, deixava o site no ar até o `nextDueDate`**
>    — até dois meses sem pagar. Agora o fim é um mês depois do vencimento da última cobrança paga
>    registrada pelo webhook, ou o fim do teste se nada foi pago (`fimDoQueFoiPago`). O cancelar do
>    painel já não usava o `nextDueDate` desde 18/10.
> 3. **A tela de assinatura prometia "até lá, nada é cobrado" a quem cancelou devendo**, e o Checkout
>    cobrava no dia: ela fazia a conta sem a dívida. Agora usa a mesma função do Checkout
>    (`primeiraCobrancaDaBarbearia`).
> 4. **O pagamento numa assinatura que não é mais a em vigor passava em silêncio** — o dono cobrado
>    duas vezes, se a remoção da antiga falhou. Agora o `PAYMENT_CONFIRMED` dela pede olho — só se
>    ela já foi desta barbearia: a NOVA, cujo `SUBSCRIPTION_CREATED` ainda não chegou, também é
>    "outra", e o alerta mandaria remover a que vai valer (achado da revisão).
> 5. **O alerta da fila prometia folga de 15 falhas.** Agora qualquer falha, com a fila andando, é
>    problema — e o quadro Cobrança do Sistema diz o mesmo: ele continuava verde, "os avisos de
>    pagamento chegam", logo abaixo do alerta (achado da revisão). Com a fila já parada, só o alerta
>    dela.
>
> **Os dois que ficaram — achados na mesma varredura, menos graves:**
>
> - ✅ *Cancelar com a cobrança vencida que o webhook ainda não trouxe* (a fila parada) — consertado
>   no mesmo dia, mais tarde: o cancelar só perguntava à Asaas pelas `PENDING`, ignorava a `OVERDUE`,
>   e o fim pulava um mês. Agora pergunta pelas vencidas também, e com uma delas é cancelar devendo — o
>   que restava da carência, contada do dia em que ela venceu. E o aviso da falha que chega DEPOIS do
>   cancelar, que virava "nada muda", agora encurta a saída até a carência (nunca a alonga) e grava
>   "atrasada": quem assinar de novo paga no dia (`falhaDeQuemJaCancelou`).
> - ✅ *Com a fila parada, a tela do dono volta a pedir o cartão que ele acabou de cadastrar* — só a URL
>   (`?cartao=ok`) sabia que ele voltou do Checkout; cadastrando de novo, nascia uma segunda assinatura.
>   A Asaas não ajuda: o filtro `checkoutSession` da lista de assinaturas é ignorado calado (no
>   sandbox, um id inventado devolveu a assinatura de verdade). **Consertado em 25/11/2026**, com a
>   migration 0023 e as 48 horas aprovadas por você nesse dia: a volta do dono fica gravada
>   (`tenants.cartao_voltou_em`), e por 48 horas a faixa e a tela dizem que o cartão chegou, o botão
>   some, os e-mails de aviso não saem e o Checkout recusa (409); depois, o botão volta, com "fale com
>   o suporte antes de cadastrar de novo". A fase não muda — quem decide continua sendo o webhook. O
>   desenho: `ARQUITETURA-COBRANCA-V1.md` §5.3. Três cuidados que não estavam na proposta: só a volta
>   do DONO grava (um barbeiro abrindo `?cartao=ok` trancaria o cartão dele); só quem já abriu um
>   Checkout (a volta sem ida é URL digitada); e a tela tira o `?cartao=ok` do endereço quando para de
>   conferir — senão, recarregada dias depois, gravaria de novo uma volta que não houve.
>   **A revisão independente do mesmo dia** (38 agentes, cada achado com dois verificadores tentando
>   derrubá-lo) achou que qualquer link para `?cartao=ok`, aberto com a sessão do dono, gravava a
>   volta — o GET passa sem conferir a origem. Consertado sem migration: a volta leva o **selo da
>   ida**, a hora assinada com a barbearia pelo segredo do servidor, e só grava com ele, de no máximo
>   2 horas. Isso fechou também a URL aberta pelo histórico, que ficava como risco. ⚠️ Que a Asaas
>   devolve o segundo parâmetro (`&volta=`) na volta **não foi provado no sandbox** — é o próximo
>   cartão de teste que confirma; se ela não devolver, a volta só não é gravada. Consertados também: a
>   faixa da própria volta, que mandava cadastrar; o parágrafo de cima, que continuava pedindo o
>   cartão; a data de saída do ar, que a faixa da espera escondia; o texto do barbeiro que não é dono;
>   e o pagamento que não põe em dia, que apagava a volta de quem reativa.
>   ⚠️ *Resta:* quem está com a cobrança atrasada, atualiza o cartão e *cancela durante a espera*
>   não alcança a assinatura nova, que o app ainda não conhece: o `CHECKOUT_PAID` que chega depois põe a
>   barbearia em dia de novo, e a assinatura nova cobra (lido no código, não provado num caso). Espera
>   a sua decisão.
>
> **Falta responder:** se a Asaas reaproveita o cliente pelo CPF; o `GET` de assinatura removida;
> se o `PUT /customers/{id}` desliga as notificações; o `PAYMENT_RECEIVED` ~32 dias depois do
> `PAYMENT_CONFIRMED`; se o Checkout aceita `nextDueDate` de hoje. É o resto do roteiro: cancelar,
> reativar, uma cobrança vencida (os cartões de teste que a Asaas recusa), cancelar devendo e assinar
> de novo.
>
> ⚠️ **O túnel rápido do `cloudflared` não aguenta a máquina dormir:** a Cloudflare apaga o túnel, o
> endereço muda, e a fila da Asaas para. Na prova, manter o computador acordado e conferir a fila
> (`interrupted`) antes de cada passo; a URL nova do webhook se troca no painel do sandbox.

> **25/11/2026, noite — a prova EM PRODUÇÃO, com a Asaas do sandbox.** O app de produção recebeu o PR #10
> (a migration 0023 aplicada, com o backup antes), a `ASAAS_API_KEY` do sandbox, sem `ASAAS_AMBIENTE`, e o
> `ASAAS_WEBHOOK_TOKEN`; o webhook do sandbox aponta para o painel de produção. O dono fez, guiado:
>
> | Teste | Resultado |
> |---|---|
> | Cadastro pela landing, no fuso de Manaus (UTC−4) | ✅ |
> | Aviso de cadastro novo ao operador, sem texto digitado | ✅ |
> | Aprovação do site: teste até 02/12, contado dela | ✅ |
> | Cartão no Checkout: `CHECKOUT_PAID` e `SUBSCRIPTION_CREATED`, em dia na volta | ✅ |
> | Cancelar no teste: no ar até 02/12; `SUBSCRIPTION_DELETED` → "nada muda" | ✅ |
> | Reativar: primeira cobrança prometida em 03/12; os eventos chegaram fora de ordem e deram certo | ✅ |
> | O log do app: os cinco eventos com o desfecho certo, nenhum aviso nem erro | ✅ |
> | Notificações da Asaas ao dono: nenhum e-mail dela chegou | ✅ — responde a pergunta de 23/11 |
> | O celular digitado sem o 9 | ❌ virava fixo e outra conta — consertado (`PENDENCIAS-ABERTAS.md` §2.73), **ainda não no ar** |
>
> A volta do Checkout chegou depois da confirmação, então o selo (`&volta=`) não foi visto — a tela nem
> precisa gravar a volta nesse caso.
>
> **O roteiro que ficou para 26/11/2026**, combinado com o dono:
> 1. Uma segunda barbearia de teste ("Teste Fila", outro celular com o 9), aprovada pelo operador.
> 2. O teste dela encerrado há 1 hora — o dono roda no console do Postgres de produção, só nela:
>    `UPDATE tenants SET trial_ends_at = now() - interval '1 hour' WHERE slug = '<slug>' RETURNING id, status, trial_ends_at;`
>    A Assinatura passa a dizer "a mensalidade é cobrada hoje".
> 3. A fila do webhook interrompida no painel do sandbox (Integrações → Webhooks).
> 4. No Checkout, primeiro o cartão que o sandbox recusa (`5184 0197 4037 3151`) — anotar a mensagem —, depois
>    o que passa (`5162 3062 1937 8829`).
> 5. Na volta: o endereço com `&volta=`, "Recebemos o seu cartão", o botão sumido, e a faixa do Início com o dia
>    em que o site sai do ar.
> 6. A fila religada: `CHECKOUT_PAID`, `SUBSCRIPTION_CREATED` e o `PAYMENT_CONFIRMED` da cobrança do dia —
>    a barbearia sai da carência para em dia.
>
> Antes dele: o push da `monorepo` (`c191a99` e `1bbb139`, o celular sem o 9), o PR, o merge e o Implantar do app.

> **07/12/2026 — o roteiro "Teste Fila", em produção com o sandbox.** Uma segunda barbearia (a 5), aprovada,
> com o teste encerrado por SQL; a fila do webhook interrompida no sandbox; o cartão; a fila religada.
>
> | Teste | Resultado |
> |---|---|
> | Carência pelo teste: faixa e Assinatura dizem "cobrada hoje", no ar até 10/12 | ✅ |
> | O Checkout com a primeira cobrança no mesmo dia (07/12) | ✅ — responde a pergunta de 23/11 |
> | O cartão que o sandbox recusa (`5184 0197 4037 3151`): "Pagamento não autorizado. Verifique os dados do cartão de crédito informados e tente novamente." — nada nasce | ✅ |
> | A volta com a fila parada: o selo `&volta=` chegou, `cartao_voltou_em` gravado, botão e faixa sumidos, o endereço limpo, "fale com o suporte até 09/12 às 15:53" | ✅ — prova o conserto de 25/11 |
> | A fila religada: `SUBSCRIPTION_CREATED` e `CHECKOUT_PAID` → em dia, a volta apagada | ✅ |
> | O `PAYMENT_CONFIRMED` da mensalidade do dia chegou ANTES dos outros dois: "sem barbearia" | ❌ consertado no mesmo dia — o pagamento traz o `checkoutSession` (conferido no evento), e a busca passou a usá-lo |
>
> E, sem ninguém mexer: a barbearia 4 não teve o cartão cobrado no vencimento (03/12) — **o sandbox não cobra a
> assinatura sozinho**, marca a cobrança como vencida. Chegou o `PAYMENT_OVERDUE` (04/12) → "atrasada, começa a
> carência", e o e-mail "a cobrança do cartão não passou" chegou ao dono com a data certa (no ar até 07/12). O
> `PAYMENT_OVERDUE` de 27/11 "sem barbearia" é da assinatura de teste da máquina do dono (23/11): esperado.
>
> **Falta ver:** a barbearia 4 saindo do ar em 08/12 (o e-mail "o site saiu do ar") e, no sandbox, o pagamento
> de uma cobrança vencida tirando do atraso.

> **10/10/2026 — feita no código, NÃO testada no sandbox.** O dono cadastra o cartão no
> Checkout da Asaas pela tela de assinatura, o webhook mantém a barbearia em dia, e o cancelar
> existe. As regras moram em `apps/barbearia/src/lib/cobranca.ts`; a API, em `src/lib/asaas.ts`;
> as rotas, em `src/pages/api/asaas/webhook.ts` e `src/pages/api/admin/assinatura/`; o banco,
> na migration 0010. O desenho como ficou: `ARQUITETURA-COBRANCA-V1.md` §5.3.
>
> ⚠️ **A ordem do §6 foi invertida, por escolha sua em 10/10:** o código veio antes da prova no
> sandbox, que o §6 punha primeiro. Os eventos que o código lê são os dos exemplos da
> documentação; o que o sandbox desmentir volta para o código. Provado sem ele: **65 casos, rodados
> com banco** (`tests/cobranca.test.ts`), **19 defeitos reintroduzidos um por vez, os 19 pegos**, e
> o caminho inteiro contra o build com uma Asaas de mentira que segue a documentação — **36
> conferências**: cadastro, cartão, cancelar, reativar, fora do ar voltando pelo cartão, o
> Checkout pago que não era o último, a cobrança atrasada cancelando. A migration 0010 foi
> aplicada pelo `scripts/startup.mjs` sobre um banco parado na 0009, como o de produção: a
> barbearia que já existia ganha os campos vazios, e rodar de novo não faz nada.
>
> **O ensaio contra o build achou três defeitos que a suíte não pegava** — consertados:
>
> 1. *O mesmo cliente da Asaas em duas barbearias* — o dono com duas, se a Asaas reaproveitar o
>    cliente pelo CPF (não conferido) — quebrava o webhook a cada reentrega; e 15 falhas
>    seguidas interrompem a fila **de todas as barbearias**. Agora o cliente pode repetir; o
>    evento que só traz o cliente, nesse caso, não escolhe nenhuma e fica guardado para tratar à
>    mão; e o erro que se repetiria em toda reentrega é guardado com o motivo e responde 200.
> 2. *O Checkout pago não era o último aberto.* Quem clica duas vezes abre dois, e paga no da
>    aba que ficou na frente: o cartão ficava cadastrado sem barbearia, e o site saía do ar no
>    fim do teste com o dono pagando. A barbearia guarda os últimos 20.
> 3. *Reativar removia de novo a assinatura já removida* no cancelar — erro na Asaas e um alarme
>    falso de "faça no painel" a cada reativação. Agora lê antes, e só remove a que existe.
>
> E um que era regra: **com a cobrança atrasada não dava para cancelar** — a tela dizia que ela
> "se encerra sozinha", e não se encerra: a assinatura atrasada continua viva na Asaas e tenta o
> cartão de novo. Agora cancela, na carência e fora do ar.
>
> **Decidido na implementação — ✅ confirmado por você no mesmo dia, 10/10/2026:**
>
> 1. *Quem cancela em dia* fica no ar até o fim do período pago — o dia da cobrança que não vai
>    haver — e depois sai do ar como quem não pagou, sem carência. Nada é apagado; assinando de
>    novo, volta, e a cobrança nova começa onde a antiga acabaria: o mesmo mês não é cobrado
>    duas vezes.
> 2. *Quem cancela com a cobrança atrasada* fica só o que restava da carência, e a mensalidade
>    que falhou deixa de existir — remover a assinatura na Asaas leva junto as cobranças em
>    aberto (documentação). A dívida não é cobrada.
> 3. *Quem sai do ar pela cobrança e NÃO cancela* continua com a assinatura viva: a Asaas tenta o
>    cartão de novo nos vencimentos seguintes, e se passar o site volta sozinho. É o "pagou,
>    volta" do §1.3 — e também cobra quem foi embora sem avisar. *Rejeitado por você em 10/10:*
>    remover a assinatura depois de 30 dias fora do ar, com um e-mail antes. Fica como está —
>    então o termo tem de dizer, com todas as letras, que sair do ar não cancela (§1.2); e o
>    cancelar abre também fora do ar, para quem quiser parar.
>
> ⚠️ **As notificações da Asaas são desligadas ~~a cada `CHECKOUT_PAID`~~** — *desde 23/11/2026,
> no `SUBSCRIPTION_CREATED` do cliente novo também: o `CHECKOUT_PAID` real vem sem o cliente* — a
> proposta 3 de 10/10, abaixo: quem avisa é o app. Sem o `SMTP_URL` em produção (§4.17), então, ninguém avisa
> o dono por e-mail de cobrança nenhuma; só a faixa do painel. Mais um motivo de o cadastro não
> abrir sem ele (§2.31).
>
> **O que só você faz, nesta ordem — o roteiro da prova:**
>
> 1. **As variáveis**, no app que vai receber o webhook: `ASAAS_API_KEY` (a chave do sandbox),
>    `ASAAS_WEBHOOK_TOKEN` (um segredo longo, inventado por você) e **nada** em
>    `ASAAS_AMBIENTE` — vazio é sandbox, de propósito (`apps/barbearia/.env.example`).
> 2. **Um endereço público para o webhook.** Duas saídas: o painel de produção — exige a
>    `monorepo` na `main` e uma barbearia de teste criada pelo script, com o cadastro fechado —;
>    ou a sua máquina, com `npm run dev` e um túnel (`cloudflared tunnel --url
>    http://localhost:4321` dá um endereço público sem conta; **não testado aqui**). A segunda
>    não mexe em produção. Na primeira, a barbearia de teste e o webhook apontado para a
>    produção têm de sumir antes da migração do Bayron: ela apaga e recria o banco, e a
>    barbearia 1 tem de ser o Bayron (`ROTEIRO-MIGRACAO-PRODUCAO.md` §0.2).
> 3. **O webhook no painel do sandbox** (Integrações → Webhooks): o endereço
>    `<público>/api/asaas/webhook`; o token de autenticação igual ao `ASAAS_WEBHOOK_TOKEN`; envio
>    **sequencial**; e os eventos `CHECKOUT_PAID`, `SUBSCRIPTION_CREATED`,
>    `SUBSCRIPTION_DELETED`, `SUBSCRIPTION_INACTIVATED`, `PAYMENT_CONFIRMED`,
>    `PAYMENT_RECEIVED`, `PAYMENT_OVERDUE`, `PAYMENT_CREDIT_CARD_CAPTURE_REFUSED` e os de estorno
>    e contestação (`PAYMENT_REFUNDED`, `PAYMENT_PARTIALLY_REFUNDED`,
>    `PAYMENT_CHARGEBACK_REQUESTED`, `PAYMENT_CHARGEBACK_DISPUTE`,
>    `PAYMENT_AWAITING_CHARGEBACK_REVERSAL`).
> 4. **O caminho:** uma barbearia no teste → *Cadastrar o cartão* → o cartão de teste da Asaas
>    na página dela → a volta. Depois: cancelar; reativar; e, no painel da Asaas, uma cobrança
>    vencida.
> 5. **Ler o que chegou:** `SELECT event, outcome, payload FROM webhook_events ORDER BY id;` — o
>    evento cru fica guardado, e é ele que responde as perguntas abaixo.
>
> **O que a prova tem de responder** — as três de 27/09, mais as que o código assumiu:
>
> - **Que evento chega no dia do cadastro, se nada é cobrado nele.** O código conta com o
>   `CHECKOUT_PAID` para pôr a barbearia em dia. Se ele só vier no vencimento, a tela fica em
>   *"a confirmação chega em instantes"*, e a barbearia segue no teste até a primeira cobrança.
> - Se o cartão é validado no cadastro, e quais dados a página pede ao titular.
> - Se o `SUBSCRIPTION_CREATED` traz o `checkoutSession` ou o `externalReference` — sem os dois,
>   a assinatura de cliente novo só se liga à barbearia pelo cliente.
> - Se o `CHECKOUT_PAID` traz o `customer`, e se a Asaas reaproveita o cliente pelo CPF.
> - O que o `GET /subscriptions/{id}` devolve de uma assinatura removida — `deleted: true`, ou
>   404: o reativar depende disso para não remover duas vezes.
> - Se o `PUT /customers/{id}` só com `notificationDisabled` desliga as notificações.
> - O endereço do Checkout do sandbox, quando a resposta não traz o `link`
>   (`linkDoCheckout`, em `src/lib/asaas.ts`).
> - *Acrescentadas em 17/10/2026:* no cartão, o `PAYMENT_RECEIVED` chega mesmo ~32 dias depois do
>   `PAYMENT_CONFIRMED`, como a documentação diz (§2.53)? E, logo depois de pagar, a cobrança do mês
>   seguinte já existe, pendente, e o `nextDueDate` da assinatura já é o do mês depois dela (§2.54)?
>
> **Vigiar:** ~~enquanto não houver alerta (§3.4), o evento que falhou de vez e o que não achou
> barbearia só aparecem no log~~ — *desde 12/10 aparecem no Início e na Cobrança do operador ("pede
> olho"), e desde 17/10 também o estorno e a contestação (§2.53). A consulta, para o `psql`:*
> `SELECT received_at, event, outcome FROM webhook_events WHERE outcome LIKE 'erro:%' OR outcome LIKE 'sem barbearia%' OR outcome LIKE 'alerta%' ORDER BY id DESC;`.
> Cada linha é um pagamento que não mudou nada sozinho.

> **Feito em 08/10/2026:** o teste de 7 dias, a carência de 3 dias e o site fora do ar (§1.3 e
> §3.5), com a contagem no painel e a tela de assinatura (`JORNADA-DO-BARBEIRO.md` §2.9 e
> `JORNADA-DO-BARBEIRO.md` §2.10). ~~**Falta a cobrança:** a conta e o Checkout da Asaas, o
> webhook idempotente gravando `active` e `past_due`, e o cancelar~~ — no código desde 10/10,
> acima. ⚠️ **O cadastro não pode abrir antes da prova no sandbox:** sem ela, ninguém sabe se
> alguém consegue pagar, e toda barbearia que se cadastrasse sairia do ar no 11º dia.

> **10/10/2026 — reconferido por outra sessão, na documentação e na conta sandbox da Asaas:**
>
> - O **Checkout** aceita assinatura no cartão com a primeira cobrança numa data futura —
>   `chargeTypes: RECURRENT` com `subscription.nextDueDate`, o cartão digitado na página da
>   Asaas. É o que a leitura de 27/09 já dizia, de novo pela documentação: **o sandbox não foi
>   testado**, e as três perguntas abaixo continuam abertas.
> - A confirmação chega pelos eventos `CHECKOUT_PAID` e `SUBSCRIPTION_CREATED`, nunca pela URL
>   de retorno. Se o `CHECKOUT_PAID` chega num cadastro em que nada é cobrado no dia é
>   justamente a primeira das três perguntas.
> - **O que falta para testar não é o domínio.** A chave do sandbox existe desde 10/10, sem
>   permissão de saque, e já há endereço público com certificado — o do painel — para receber
>   o webhook. Falta a rota do webhook, que não existe no código.
> - O cartão cai na conta em **32 dias**; Pix e boleto, em 1 dia útil. E a taxa do cartão é
>   R$ 3,48 numa mensalidade de R$ 100, não R$ 1,99 (`ARQUITETURA-COBRANCA-V1.md` §4).
> - **A Asaas avisa o cliente sozinha:** oito notificações nascem ligadas em cada cliente,
>   inclusive ligação telefônica na cobrança vencida, e não há chave geral — só por cliente,
>   pela API. Se o app é quem avisa, o código que cria o cliente na Asaas tem que desligá-las;
>   senão o dono recebe dois avisos de cada coisa.
> - Chave de API morre sozinha: desabilitada com 3 meses sem uso, expirada com 6. A do sandbox
>   vence antes de ser usada se o código demorar.
>
> **Três decisões suas, abertas em 10/10/2026 — com a proposta de cada uma:**
>
> 1. *Cartão ou Pix Automático.* Os 32 dias não decidem: atrasam o primeiro mês uma vez, não
>    todo mês. A diferença de tarifa é de R$ 1,49 por cliente por mês. **Proposta: o cartão no
>    lançamento**, como decidido em 24/09 — dois meios são duas costuras para provar, e se o
>    Checkout aceita Pix Automático com a primeira cobrança futura ninguém conferiu.
> 2. *CNPJ antes do primeiro pagante.* **Proposta: sim.** A conta PJ da Asaas exige
>    (`ARQUITETURA-COBRANCA-V1.md` §11), os termos precisam dizer quem responde pelos dados
>    (§1.2), e há a nota fiscal. É conversa com contador — inclusive sobre o MEI, que, pelo que
>    se sabe, não cobre licença de software: confirmar com ele.
> 3. *Quem avisa o dono — o app ou a Asaas.* **Proposta: o app**, que tem os avisos do teste e
>    da cobrança desde 09/10, com as notificações da Asaas desligadas na criação de cada
>    cliente. Depende do e-mail em produção (§4.17).
>
> *10/10/2026: o código seguiu as propostas 1 e 3 — só cartão, e as notificações da Asaas
> desligadas. Decidindo diferente, muda o `apps/barbearia/src/lib/cobranca.ts`.*

> **08/10/2026** (`PLANO-PRODUTIZACAO.md` §13): o cartão é pedido **no fim do teste**, não no
> cadastro; a cobrança mora num **módulo do app da barbearia** (`ARQUITETURA-COBRANCA-V1.md`
> §2); e só há plano mensal no lançamento.

Decidido em 24/09/2026 (`PLANO-PRODUTIZACAO.md` §13). Conferido no código no mesmo dia:

- ~~**Não há data de fim.**~~ ✅ desde 08/10: a barbearia nasce `trial`, com a data gravada;
  a migration 0007 trouxe `trial` e `past_due` e as travas que recusam prazo faltando.
- **Não há cobrança.** O desenho que existe contava com as primeiras assinaturas criadas
  à mão (`ARQUITETURA-COBRANCA-V1.md` §10); agora ela tem que nascer sozinha. A Asaas
  continua sendo o gateway (`ARQUITETURA-COBRANCA-V1.md` §4), e **exige CPF ou CNPJ** do
  dono — o `/cadastrar` não pede.
- **Não há conta na Asaas.** Conta PJ exige CNPJ (`ARQUITETURA-COBRANCA-V1.md` §11).
- **O cartão vem no cadastro** (decisão de 24/09, §1.3), e o número **nunca pode passar
  pelo seu servidor** — receber ou guardar cartão põe você dentro das exigências de
  segurança das bandeiras. O cadastro tem que entregá-lo direto para a Asaas, pela
  página de pagamento dela ou pela tokenização dela. **Conferir na documentação da Asaas
  qual das duas aceita cartão hoje e primeira cobrança daqui a 7 dias**, antes de
  desenhar a tela.
- ~~**Não há suspensão que se veja.**~~ ✅ desde 08/10: o site fora do ar mostra o aviso com o
  WhatsApp da barbearia, com 503 — não 404 (§3.5).

Depende do que acontece no oitavo dia (§1.3).

⚠️ **O webhook precisa de idempotência desde o primeiro cliente**
(`ARQUITETURA-COBRANCA-V1.md` §5.1). A Asaas reenvia o evento quando não recebe resposta,
e processar o mesmo pagamento duas vezes pode reativar uma barbearia suspensa.

~~⚠️ **Ninguém desenhou ainda onde o teste expira.**~~ Resolvido em 08/10: a cobrança é módulo
do app, e o teste expira no banco da barbearia, pelo relógio (`apps/barbearia/src/lib/situacao.ts`).
*Como estava:* o desenho de dois aplicativos
(`ARQUITETURA-COBRANCA-V1.md` §2) continua de pé — a barbearia nunca sabe que dinheiro
existe —, mas quem sabe a data de fim do teste é o banco da barbearia, e quem sabe se
pagou é o outro aplicativo. A costura entre os dois é o primeiro desenho a fazer.

**Conferido na documentação da Asaas em 27/09/2026 — não testado em sandbox**
(`JORNADA-DO-BARBEIRO.md` §2.5):

- O **Checkout**, a página de pagamento hospedada pela Asaas, aceita cartão com cobrança
  recorrente e a primeira cobrança numa data futura — os 7 dias.
- ⚠️ **A tokenização não resolve** o cartão fora do servidor, ao contrário do que o item
  acima supunha: é uma chamada à API com os dados do cartão, autenticada pela chave da
  conta, que não pode ir para o navegador. Sobra o Checkout.
- **Três perguntas que a documentação não responde**, para o sandbox responder antes de
  qualquer tela: que evento chega no dia do cadastro, se nada é cobrado nele; se o cartão
  é validado no cadastro; e quais dados a página pede ao titular.

~~**A costura, proposta em 27/09/2026 e pendente de você**~~ — superada em 08/10: com o cartão
no fim do teste, não há `pending`; a contagem dos dias no painel existe, o botão de cancelar
não. *Como estava* (`JORNADA-DO-BARBEIRO.md` §3.1
e `JORNADA-DO-BARBEIRO.md` §3.2): a barbearia nasce `pending` antes do cartão, o webhook a
passa para `trial` com a data de fim, e uma limpeza devolve o endereço das pendentes com
mais de 24 horas. E a pergunta de onde mora o código da cobrança — o aplicativo separado
do `ARQUITETURA-COBRANCA-V1.md` §2 ou um módulo isolado no app da barbearia; a
recomendação é o módulo, registrando a reversão. Junto com o teste, o painel precisa da
contagem dos dias e do botão de cancelar.

### 4.15 🟠 `[TÉCNICO]` A landing e o `/onboarding` contam a história antiga — o rascunho no código desde 12/10/2026; falta a sua voz

> ✏️ **10/11/2026:** no ar desde 29/10, em `fadeline.com.br`, com o cadastro fechado — os botões no WhatsApp. Em
> 10/11 você decidiu levá-los ao cadastro (§2.31). ⚠️ Conferido de fora às 23h: a landing no ar não recebeu o
> Implantar de 10/11 — o passo 4 ainda diz "No ar, agendando", a frase que o site que espera a aprovação desmente.
>
> **12/10/2026 — o rascunho, no código**, escolhido por você (`apps/vendas/src/pages/index.astro`).
> ⚠️ **É rascunho: o texto é a sua voz.** O site de vendas ainda não está no ar, então nada
> disto foi publicado.
>
> - **A tese:** o site é da barbearia — o nome dela no endereço, a cor dela —, contra a página
>   dentro do aplicativo dos outros (`PLANO-PRODUTIZACAO.md` §4). A tabela ficou com as duas
>   linhas que se sustentam: o endereço (conferido em 01/09/2026, §5) e a página.
> - **O botão principal** leva ao cadastro com `CADASTRO_ABERTO`; sem ela, vira WhatsApp.
>   Embaixo do botão do topo: *"Sem cartão para começar: ele só é pedido no fim do teste."*
> - **O preço:** um plano, R$ 100/mês depois dos 7 dias, cancela pelo painel.
> - **Saíram, e pôr de volta é decisão sua:** o plano anual — o cadastro e a cobrança não o
>   vendem; a recomendação do `JORNADA-DO-BARBEIRO.md` §4 continua, oferecê-lo no painel depois
>   do 8º dia —; o *"Atendimento em Mossoró e região"*; o suporte *"com ajustes pequenos
>   inclusos"*, porque a política (§1.4) não está decidida; e a dor *"Sua barbearia não existe
>   no Google"*, que virou *"não tem um link"* — o site sozinho não põe ninguém no "perto de mim".
> - ⚠️ **Duas frases só valem com a produção configurada:** *"Backup todo dia, fora do
>   servidor"* (o Backblaze, §3.3) e *"No ar, agendando"* (o certificado dos subdomínios,
>   §2.31). O cadastro também não abre antes delas.
> - **O "Como fica"** (`apps/vendas/src/pages/demo.astro`) deixou de pedir as fotos no WhatsApp
>   para alguém montar a página.
> - **O `/acessar`** pedia o endereço do site e levava ao `/admin` dele; agora é um 302 para
>   `URL_PAINEL` (`apps/vendas/src/config.ts`), a tela de entrar do painel central. ⚠️ Em
>   produção, o site de vendas precisa de `URL_PAINEL` e `URL_CADASTRO`: sem elas, os dois
>   apontam para o `localhost`.
> - **O `/onboarding` e o `/envios` continuam.** Conferido em 12/10/2026: o SQLite da sua
>   máquina (`apps/vendas/data/produto.db`) tem 6 envios, de 30 e 31/08, nenhum respondido — 3
>   iguais, do mesmo responsável e do mesmo WhatsApp, em 9 minutos de madrugada: cara de teste
>   seu. E o site de vendas nunca esteve no ar neste projeto. Aposentar é decisão sua.
>   ✅ **26/10/2026: aposentados, por decisão sua** (§2.58).
>
> Conferido no build: as duas larguras sem rolagem de lado, os 4 botões levando ao cadastro (ou
> ao WhatsApp, com o cadastro fechado), nenhum erro de JavaScript e nenhuma das frases da
> montagem na página. O que segue é o diagnóstico de 24/09, que o rascunho responde.

**A landing.** Não é uma frase: é a tese da página. Conferido em 24/09/2026 em
`apps/vendas/src/pages/index.astro`:

| Linha | O que diz |
|---|---|
| `index.astro:93` | *"Pronto, no ar, sem você montar nada."* — no topo |
| `index.astro:168` | *"A diferença não é o site. É quem monta."* — título da comparação |
| `index.astro:185` | Quem monta: concorrente *"você, sozinho, preenchendo formulário"*; aqui *"eu monto inteira"* |
| `index.astro:188` | Se não preencher: concorrente *"fica no ar do jeito que estiver"*; aqui *"não vai para o ar"* |
| `index.astro:48` | Pergunta frequente: montar o site está incluso |
| `index.astro:243` | *"a montagem do seu site está inclusa"* |
| `index.astro:252` | No plano mensal: *"Site montado por mim, do zero"* |
| `index.astro:268` | No plano anual: *"Prioridade na fila de montagem"* |

⚠️ A linha 188 virou o contrário: no autoatendimento, *"fica no ar do jeito que estiver"*
é o que **este** produto faz. A comparação precisa de outro eixo — e o que sobra é o do
`PLANO-PRODUTIZACAO.md` §4: o site dele, com a marca dele, contra a página dentro do
aplicativo dos outros. Mais os 7 dias grátis e os três layouts. O texto é a sua voz; o
rascunho pode ser meu.

**O `/onboarding` e o `/envios`** (app de vendas) saem, para existir um caminho só.
Antes de apagar, conferir se o SQLite dele tem envio de verdade: quem mandou dados e
fotos por ali está esperando resposta.

**Achado em 27/09/2026, desenhando a jornada** (`JORNADA-DO-BARBEIRO.md` §2.1 e
`JORNADA-DO-BARBEIRO.md` §2.7):

- **O cartão de preço também conta outra história:** *"avisando 30 dias"*
  (`index.astro:250`), contra 7 dias grátis e cancelar pelo painel; *"Endereço próprio"*
  (`index.astro:252`), que se lê como domínio dele; e o plano *"Anual, à vista"*
  (`index.astro:262`), que o teste com cartão não comporta sem decisão. Recomendação:
  tirar o anual da primeira versão e oferecê-lo no painel depois do 8º dia.
- **O `/acessar`** (`apps/vendas/src/pages/acessar.astro:31`) pede o endereço do site e
  diz que o painel mora nele — o modelo de um painel por barbearia. Com o painel central,
  vira redirecionamento (`ARQUITETURA-MULTI-TENANT-V1.md` §8).

### 4.16 🟠 `[TÉCNICO]` Endereço escolhido e publicado sem revisão — os reservados FEITOS em 08/10/2026, o tirar do ar em 11/10/2026

No autoatendimento, qualquer um escolhe o endereço e o que escreve, e vai ao ar na hora
sob o seu domínio. Conferido em 24/09/2026: o provisionador só conferia se o endereço é um
rótulo de DNS válido e se já existe (as duas em `provisionarBarbearia`,
`lib/provisionarBarbearia.ts`). Não havia lista de reservados.

- ✅ **Reservar — feito em 08/10/2026.** `lib/enderecosReservados.ts` lista 39: as portas
  do produto (`painel`, `admin`, `www`, `api`, `login`…), os nomes de e-mail e de
  infraestrutura que o domínio vai precisar (`mail`, `postmaster`, `ns1`…), os da cobrança,
  do atendimento e dos ambientes, e o nome do produto — lido de `NOME_PRODUTO`, não escrito
  à mão — mais o antigo, `barbearianoar`. O provisionador recusa antes de tocar o banco
  (`provisionarBarbearia`), com a mensagem no campo do endereço; vale para o
  `/cadastrar` e para o script, que usam a mesma função. `demo` ficou de fora de propósito:
  nome reservado fica proibido para você também. Vale para quem se cadastra daqui em diante
  — não confere as barbearias que já existem. Teste: `tests/enderecos-reservados.test.ts`.

  Antes disso, sem a lista, o primeiro a se cadastrar como `painel` recebia o endereço do
  seu painel.

  Conferido em 25/09/2026 como isso acontece: `resolverHost()` (`lib/tenant.ts:203-205`)
  usa o primeiro rótulo de qualquer endereço como slug, e o middleware embrulha toda
  requisição que resolve. Com uma barbearia `painel` ativa, **a raiz de `painel.<dominio>`
  passa a mostrar o site dela** — no endereço que o dono de cada barbearia digita todo dia.
  A tela de login não muda (não lê marca de barbearia nenhuma) e o login continua
  funcionando: acha o barbeiro pelo telefone, e dali em diante quem decide é a sessão.
- ✅ **Tirar do ar** o que não pode ficar sob o seu domínio — **feito em 11/10/2026**, no
  painel do operador (§3.9): digita-se o endereço da barbearia para confirmar, e o motivo fica
  registrado. *Antes:* o status `suspended` já sumia com o site, mas acioná-lo era abrir o `psql`.
- O primeiro a pegar o nome de uma barbearia de verdade, que ainda nem é cliente, fica
  com ele. Não tem conserto técnico barato; tem que caber no termo de uso (§1.2).
- ✅ **Olhar antes de ir ao ar — feito em 05/11/2026**, decidido por você para os primeiros meses: o site de
  quem se cadastra pela web espera a sua aprovação, com o endereço dizendo "em preparação" (§2.70).

### 4.17 ✅ `[TÉCNICO]` Recuperação de senha — FEITA em 09/10/2026; falta o provedor de envio

> **Decidido em 08/10/2026: e-mail**, pedido no cadastro — um canal só, para a recuperação
> de senha e para os avisos de fim de teste e de cobrança (`PLANO-PRODUTIZACAO.md` §13).
>
> **Feito em 09/10/2026:** o envio (`apps/barbearia/src/lib/email.ts`), o "Esqueci minha
> senha" no login, a troca de senha derrubando as sessões abertas (§2.13), o e-mail na tela da
> equipe, o e-mail de boas-vindas e os avisos do teste e da cobrança. **Falta o provedor de
> envio:** sem ele, em produção, nada sai — e o sistema diz isso em vez de fingir que mandou.

**O que existe:**

- **"Esqueci minha senha"** — o link fica no login e leva a `/admin/esqueci`, que pede o
  WhatsApp de login e manda o link ao e-mail **gravado**. A resposta é a mesma exista o número
  ou não, e nem o tempo de resposta muda: o envio não é esperado
  (`apps/barbearia/src/pages/api/auth/esqueci.ts`). O link vale **1 hora e uma vez**; o banco
  guarda o hash do token, não o token; pedir de novo invalida o anterior; dois cliques no
  mesmo link trocam a senha uma vez só. O endereço do link sai de `PAINEL_URL` ou de
  `painel.<DOMINIO_BASE>`, **nunca do `Host` da requisição** — é o caminho do ataque conhecido
  como *password reset poisoning*, em que o e-mail legítimo leva o dono ao site de quem pediu
  (`apps/barbearia/src/lib/redefinicaoDeSenha.ts`).
- **Trocar a senha derruba as sessões abertas**, pelos três caminhos (§2.13).
- **O e-mail aparece e se troca na tela da equipe** (`/admin/barbeiros`), com aviso para o
  dono que está sem; e a tela de assinatura diz para onde vão os avisos.
- **Boas-vindas:** o cadastro manda o primeiro e-mail na hora, com o painel, o WhatsApp de
  login e o fim do teste — e, desde 05/11/2026, sem o endereço do site (§2.67). É a pista mais
  cedo de um e-mail digitado errado.
- **Os avisos do teste e da cobrança** (`apps/barbearia/src/lib/avisos.ts`): 2 dias antes do
  fim do teste, no começo da carência — teste vencido ou cobrança que falhou — e quando o site
  sai do ar. Sai só o da fase de agora, um por prazo: a trava é a tabela `avisos_enviados`
  (migration 0008). O texto do meio é o mesmo parágrafo da tela de assinatura.
- **O aviso de agenda** (11/10/2026, `apps/barbearia/src/lib/avisoDeAgenda.ts`): o barbeiro do
  horário e o dono recebem um e-mail quando o cliente agenda, desmarca ou remarca pelo site; o
  dono desliga por pessoa na Equipe (§2.33). Sai na hora, pela rota do cliente — não pelo
  daemon abaixo.
- **Quem dispara os avisos** é o `scripts/avisos-daemon.mjs`, de hora em hora, lançado pelo CMD
  do Dockerfile como o daemon de backup. Ele chama `POST /api/tarefas/avisos` pela porta local,
  com um token derivado do `SESSION_SECRET` — variável nenhuma a mais para configurar. Sem o
  token, a rota responde 404.

**O transporte é SMTP, de qualquer provedor** — escolher o provedor não mexe no código. Sem
`SMTP_URL` em produção: o boot mostra o quadro "E-MAIL DESLIGADO" (`scripts/startup.mjs`), o
"Esqueci minha senha" responde que não está funcionando e a tarefa dos avisos recusa com o
motivo. No desenvolvimento, cada e-mail vira um `.txt` em `apps/barbearia/data/emails/`, que o
`.gitignore` deixa de fora — tem link de senha.

**Rejeitados, no disparo dos avisos:** o cron do EasyPanel — para app com Dockerfile ele roda
dentro do container e pede o `crond` no lugar do comando que sobe o servidor (documentação do
EasyPanel, conferida em 09/10/2026) — e um serviço de cron de fora, como o cron-job.org: mais
uma conta, e a tarefa parando sem ninguém ver.

**Escolhido na implementação, não por você — revise se quiser outro:** o aviso sai **2 dias**
antes do fim do teste; o "saiu do ar" não sai para quem está fora do ar há **mais de 7 dias**
(senão, no primeiro dia desta tarefa, toda barbearia abandonada receberia um aviso de semanas
atrás); o link vale **1 hora**; a senha nova pede **8 caracteres**, como o cadastro; e o
barbeiro da equipe também pode pedir a senha nova, se tiver e-mail.

**O que falta, nesta ordem:**

1. **Escolher o provedor de envio** e criar a conta — qualquer um que fale SMTP (Brevo,
   Amazon SES, Resend, Postmark…). Preço e limite de plano grátis **não foram conferidos**:
   olhar na hora de escolher.
2. **Os registros de DNS do envio** — SPF, DKIM e DMARC — no DNS do domínio, o da Cloudflare
   (§0). Sem eles, o e-mail cai no spam ou nem chega.
3. **As variáveis no EasyPanel:** `SMTP_URL` (ex.: `smtps://usuario:senha@smtp.provedor.com:465`)
   e `EMAIL_REMETENTE` (ex.: `Fadeline <nao-responda@fadeline.com.br>`, do domínio verificado
   no provedor). `PAINEL_URL` só se o painel não morar em `painel.<DOMINIO_BASE>`.
   `EMAIL_RESPONDER_PARA` é opcional — sem ela, quem responde o e-mail fala com ninguém.
   *Desde 13/10/2026 as quatro — e todas as outras que o app lê — estão explicadas no
   `apps/barbearia/.env.example`; até então ele não contava sete delas (`DOMINIO_BASE`,
   `PAINEL_URL`, `CADASTRO_ABERTO`, `SMTP_URL`, `EMAIL_REMETENTE`, `EMAIL_RESPONDER_PARA` e
   `EMAIL_PASTA`). `apps/barbearia/tests/env-exemplo.test.ts` reprova variável que o código leia e o
   exemplo não conte.*
4. **Testar de um celular:** pedir a senha nova e ver o e-mail chegar na caixa de entrada,
   não no spam.

**O que ficou de fora — risco aceito, não esquecimento:**

- ~~**Confirmar o e-mail por um link**, recomendado aqui antes. No lugar dele: o e-mail de
  boas-vindas e o e-mail à vista no painel. O que sobra: e-mail digitado errado só aparece
  quando o dono nota que não recebeu nada.~~ ✅ **Feito em 30/10/2026** (§2.64): nada sai para
  e-mail não confirmado — a senha nova inclusive.
- ~~**Avisar o e-mail antigo quando o e-mail muda.** Quem roubar a sessão do dono pode trocar
  o e-mail e, depois, a senha. Hoje a troca de e-mail não avisa ninguém.~~ ✅ **Feito em
  13/10/2026**, escolhido por você. Quando o e-mail de alguém da equipe muda — ou é apagado —, o
  endereço antigo recebe o aviso: quando, por quem (o próprio acesso, ou o nome de quem trocou),
  o novo mascarado (`r***@…`) e o que fazer se não foi ele — o dono entra, põe uma senha nova na
  própria linha da Equipe, o que derruba os outros aparelhos, e volta o e-mail; o barbeiro fala
  com o dono (`apps/barbearia/src/lib/avisoDeEmailTrocado.ts`). Salvar sem mexer no e-mail não
  avisa; quem não tinha e-mail não tem a quem avisar. A Equipe diz, embaixo do campo, que o
  e-mail de agora recebe o aviso. ⚠️ Só sai de verdade com o envio de e-mail ligado — o que falta,
  acima. Visto rodando, com o e-mail em arquivo: trocado pela Equipe, o aviso foi para o
  endereço antigo, com o novo mascarado. Guarda: os casos novos de
  `apps/barbearia/tests/email-da-equipe.test.ts`.
- **Quem não tem e-mail** — o dono do Bayron, e quase toda a equipe — continua dependendo de
  alguém: o barbeiro, do dono, pela tela da equipe; o dono, de você, pelo
  `scripts/set-admin-password.mjs`. ⚠️ A regra manual continua: só troque a senha se o pedido
  vier **do próprio número de login**.

<details><summary>Como estava, até 09/10/2026</summary>

> **Decidido em 08/10/2026: e-mail**, pedido no cadastro — um canal só, para a recuperação
> de senha e para os avisos de fim de teste e de cobrança (`PLANO-PRODUTIZACAO.md` §13).
>
> **O e-mail é pedido desde 08/10/2026**, obrigatório pela web, e gravado em minúsculas em
> `barbers.email` (migration 0006). O resto — o envio, a tela "esqueci minha senha" e a troca
> derrubando as sessões abertas — ainda não existe.

Encontrado em 27/09/2026, desenhando a jornada do barbeiro (`JORNADA-DO-BARBEIRO.md` §2.2).

**Não existe "esqueci minha senha".** Quem troca a senha de um dono hoje é você, rodando
`scripts/set-admin-password.mjs` — o próprio script se apresenta como o caminho de suporte.
~~E o cadastro não pede e-mail~~ — ✅ pede desde 08/10/2026
(`apps/barbearia/src/pages/api/cadastrar.ts:81`). Quem nasceu antes, e quem nasce pelo script
de linha de comando, fica sem: a coluna aceita vazio, e o dono do Bayron é um desses.

No autoatendimento, a senha criada às pressas no cadastro é a que ele esquece, e cada
esquecimento vira um chamado — com o suporte tendo que caber em meia hora por cliente
(§1.4).

⚠️ **Até existir, a regra manual:** só troque a senha se o pedido vier **do próprio número
de login**. Qualquer um pode mandar WhatsApp dizendo ser dono de uma barbearia; o número
de login é a única prova que você tem. E trocar a senha **não derruba a sessão aberta** —
a revogação ficou de sobra da onda 1 (§6).

~~**Falta decidir o canal:**~~ — decidido em 08/10/2026: e-mail (o bloco no topo). As opções,
como estavam:

- **Código pelo WhatsApp** — é o login dele, e ele lê. Exige o serviço de envio que o
  aviso antes de cobrar também exige (§1.3).
- **Link por e-mail** — mais barato de construir, e ele pode nunca abrir. Põe um campo a
  mais no cadastro.

Recomendação: um canal só para as duas coisas, recuperação e aviso de cobrança — um para
construir e manter, não dois.

**O que falta construir, nesta ordem:** o envio de e-mail — o provedor depende do domínio
(§0); a tela "esqueci minha senha", que pede o WhatsApp de login e manda o link ao e-mail
gravado, sem dizer se o número existe; a troca de senha derrubando as sessões abertas; e um
lugar no painel para ver e trocar o e-mail — hoje não há, nem para corrigir um digitado
errado. Recomendo confirmar o e-mail por um link já no primeiro envio: a forma é conferida
no cadastro, a existência não.

</details>

---

## 5. Verificações pendentes

- ✅ **AppBarber e Trinks permitem domínio próprio?** **Não** — verificado em
  01/09/2026: eles oferecem site, mas sempre em **subdomínio deles**. Virou linha na
  tabela comparativa da página de vendas e sustenta o modelo do §1.1.
- **R$ 100/mês vende para barbearia sem sistema?** Continua sendo a maior incerteza do
  projeto inteiro, agora com margem mais apertada para errar. Só 5 conversas respondem.
- **Quantas barbearias o app e o banco aguentam na VPS?** Ela já foi comprada. *Corrigido em
  12/10/2026 — a pergunta era "quantas instâncias cabem", com `docker stats` em 5 containers,
  do desenho de uma instância por barbearia.* Com um app para todas, responde uma carga com
  dezenas de barbearias de mentira, olhando a memória e o tempo de resposta — não feita
  (`ARQUITETURA-PRODUCAO.md` §7).
- ✅ **Restauração de backup** (§3.3) — feita em 06/09 e repetida em 11/09 contra o banco
  com os dados reais do Bayron. As fotos entraram no backup em 11/09 (§3.7), com a
  restauração conferida por comparação de árvore. ⚠️ *05/11/2026:* falta a do arquivo que está FORA da
  VPS, desde 04/11 — o ensaio é o `apps/barbearia/scripts/ensaiar-restauracao.mjs` (§3.3).

---

## 6. Ordem sugerida

> ✏️ **Reescrita em 05/11/2026**, depois da revisão geral de 05/11 — a revisão mora no projeto do claude.ai,
> porque descreve o produto em produção, e este repositório é público. A fila abaixo é a de hoje; o que vem
> depois de "Histórico" é a ordem de setembro e outubro, como registro do que foi feito.

**1. Agora, sem código.**

- **As 5 conversas**, com a demo, e o primeiro teste de verdade feito por você, ~~com o cadastro fechado: o
  "Quero testar" da landing já leva ao seu WhatsApp~~ — ✏️ *em 10/11 o cadastro abriu e a landing passa a levar a ele
  (§2.31): a conversa agora é você chamando quem se cadastrou, pelo WhatsApp da ficha* —, e até a Asaas o operador
  estende o teste. A pergunta que decide se o projeto existe — R$ 100/mês vende para barbearia sem sistema? — está
  aberta desde 01/09 (§5).
- **O termo de uso e o aviso de privacidade**, com um advogado (§1.2): é o que precisa existir antes de
  guardar dado do cliente de outra pessoa. O rascunho, com as perguntas para ele, existe desde 06/11, num documento do claude.ai.

**2. Antes do primeiro cliente de verdade no ar.**

- ~~O merge e o Implantar do que está na `monorepo` desde 05/11, com a migration 0020 (§2.66, §2.67,
  §2.68, §2.69 e §2.70) — o push dos 15 commits até 06/11 já foi feito; o de 10/11 ainda não. Com o
  `OPERADOR_EMAIL` no EasyPanel.~~ ✅ *No ar em 10/11, com a 0020 e o `OPERADOR_EMAIL`.* Falta o de 10/11 à noite —
  o push, o merge e o Implantar, com a migration 0021 (§2.70, §1.2 e §3.3).
- O segundo fator do painel do operador (`npm run operador:segundo-fator`): sem ele, o painel que aprova site e
  mexe na cobrança entra só com a senha — o boot avisa desde 10/11 (§2.70).
- O monitor externo (§3.4).
- ~~O backup das 03:00 visto no armazenamento de fora~~ ✅ *visto em 10/11, os diários de 04 a 10/11* — e o arquivo de
  lá restaurado com o `apps/barbearia/scripts/ensaiar-restauracao.mjs` (§3.3).
- O site antigo do Bayron fora do servidor do produto: ele divide a máquina com o banco de todas (os
  detalhes estão no projeto do claude.ai).

**3. Antes de abrir o cadastro** (§2.31). ✏️ *10/11/2026: o cadastro abriu antes desta lista, por decisão sua; o que
dela falta virou risco aceito — a cobrança, o curinga, o termo e os repositórios.*

- A cobrança provada no sandbox (§4.14).
- O certificado dos subdomínios — o curinga, ou o clique por barbearia na hora de aprovar (§2.70).
- O termo na tela do cadastro (§1.2): o mecanismo existe desde 10/11, desligado — falta o texto do advogado, e
  publicar é um commit.
- ~~O `OPERADOR_EMAIL` configurado, e a tela de Sistema dizendo para onde o aviso de cadastro vai (§2.70).~~ ✅ *Em
  10/11; o lembrete de 20 horas vai para o mesmo endereço.*
- Os repositórios privados e os segredos trocados.

**4. Depois dos primeiros meses:** decidir se a aprovação do site novo continua (`SITE_SEM_APROVACAO`, §2.70).

---

**Histórico — a ordem de setembro e outubro.**

⚠️ **Reordenada de novo em 24/09/2026**, pela decisão do autoatendimento (§4.8 e
`PLANO-PRODUTIZACAO.md` §13). A onda 2 de 15/09 — o fuso — virou a onda 3. A onda 3 de
15/09 — *antes de cobrar* — foi absorvida pela nova onda 2: sem ninguém no caminho,
cobrar é pré-requisito de abrir a porta, não etapa depois dela.

⚠️ **Reordenada em 15/09/2026, depois da auditoria completa.** A lista numerada abaixo é
anterior a ela e continua válida para o que sobrou; estas ondas vêm antes.

**Onda 0 — antes de qualquer deploy. ✅ FEITA em 22/09/2026.**
A data no fuso da barbearia (§2.10), `await` nas duas transações (§2.14) e a trava do backup
pela contagem de tenants (§2.8). Três mudanças minúsculas, três desastres diferentes — e
três guardas novas, porque a lição das três é a mesma: nenhuma delas aparecia em revisão de
código nem na suíte.

**Onda 1 — antes do segundo cliente. ✅ FEITA em 22/09/2026.**
Mídia por tenant (§2.9), papel na busca e revalidação da sessão (§2.13), escapar o JSON-LD
(§2.12), consertar o guarda de escopo (§2.17) — e, junto com o último, escopar as quatro
rotas que ele não enxergava. ~~Sobra do bloco: a revogação de sessão por troca de senha~~ —
✅ feita em 09/10/2026 (§2.13). O §2.7 (foto de produto) foi feito em 24/09, com a galeria.

**Achados de 25/09/2026, ✅ já consertados — eram da onda 0:** a transação dentro da
requisição (§2.19) e a agenda do dia sem resposta (§2.20). Os dois derrubariam o dia da
migração, e nenhum aparecia na suíte. Junto, o guarda de escopo por consulta (§2.18) e a
foto de celular (§2.21). Abertos no mesmo dia, para as ondas abaixo: §2.22, §2.23 e §2.24 —
✅ os três feitos em 09/10/2026.

**Achados de 27/09/2026, no primeiro teste de ponta a ponta na máquina do dono, ✅ já
consertados:** o WhatsApp de toda barbearia nova (§2.25), o nome e o endereço do Bayron
(§2.26), a agenda do dia presa em 08:00–19:00 (§2.27) e três textos falsos (§2.28). Com eles
saíram os centavos (§2.15, do item 1 da onda 2) e os dois `+ 3` da agenda do dia (§2.11).
Os três que ficaram registrados — o `+ 3` do bloqueio, o `-180` da ocupação e o gráfico por
hora do relatório — saíram no mesmo dia, à noite, junto com um sexto lugar da conta, o calendário do
cliente (§2.11), e o ícone do Astro na aba de toda barbearia (`JORNADA-DO-BARBEIRO.md` §2.8).

**Achados de 10/10/2026, no roteiro do dono na máquina dele, ✅ já consertados:** os três links
de mapa vazios, o Instagram e o texto "sobre" sem conteúdo, o menu que levava a "Agenda do
dia" ao resumo, as reservas que não diziam ser de produto e o cadastro sem o aviso do teste
(§2.32). As quatro decisões que ficaram, você tomou em 11/10 — o aviso de agenda por e-mail e a
conferência do mapa, feitos no mesmo dia (§2.33).

**11/10/2026, à noite, o que estava na fila e não dependia de você, ✅ feito:** a exportação dos
dados, também fora do ar (§3.6); o limite por telefone na área do cliente (§2.33); a saúde para o
monitor (§3.4); a imagem sem as dependências de desenvolvimento (§3.12); e a troca do superusuário
do banco, pronta para rodar (§3.10). Achados no caminho, ✅ consertados: o backup que voltava sem as
permissões do app (§3.11), o provisionador que nunca rodou no container (§3.12) e o rodapé de
Configurações que mentia (§2.35).

**Achado de 11/10/2026, no mesmo roteiro, ✅ já consertado:** o portal de toda barbearia dizia
"Portal Bayron" (§2.34). E, pedido por você no mesmo dia, o painel do operador — ver e operar
as barbearias sem `psql` (§3.9).

**12/10/2026, escolhidos por você na véspera, ✅ feitos:** o fuso de cada barbearia — pelo
estado, editável em Configurações (§2.1), o que fecha a onda 3 abaixo —, e os documentos que
ainda descreviam uma instância por barbearia: o `ARQUITETURA-PRODUCAO.md`, reescrito, e os
§3.1, §3.2 e §3.3 deste. A exclusão do cliente a pedido, decidida na mesma conversa —
anonimizar os agendamentos dele —, ficou para depois e **não está feita** (§1.2).

**12/10/2026, pedido por você no mesmo dia, ✅ feito:** o painel do operador em seis telas, como o
do barbeiro, com as anotações na ficha (§3.9). Achado no caminho, ✅ consertado: o JSON que ia ao
banco como texto — o corpo dos eventos da Asaas e o registro do "tirar do ar" (§2.36).

**12/10/2026, escolhidos por você no mesmo dia, ✅ feitos:** o backup saindo da VPS em partes
(§3.3) — falta ligar em produção, que é seu —; o banco recusando horário duplo, o passo 7 que
faltava (§2.37); e a limpeza: as entregas antigas e os scripts da época do SQLite fora (§4.6 e
§3.12), o teste que mantém a cobrança num canto só (`ARQUITETURA-COBRANCA-V1.md` §2) e "Mover
horário" só com os horários livres (§2.27).

**12/10/2026, à noite, escolhidos por você depois da vasculhada geral, ✅ feitos:** o conferidor
de tipos zerado e no CI (§2.29); estender a carência pelo painel do operador (§3.9); e o
rascunho da landing, com o `/acessar` levando ao painel central (§4.15). O botão de apagar o
cliente a pedido (§1.2) saiu da lista, por decisão sua: *"ninguém pede isso"*.

**13/10/2026, escolhidos por você depois da explicação detalhada, ✅ feitos:** as quatro travas
pequenas — o dia da semana sem o fuso do servidor (§2.1), o `.env.example` completo (§4.17), a
sobra das 08:00–19:00 na agenda do dia (§2.27) e a nota "0,0" (§4.11) —; o aviso ao e-mail antigo
(§4.17); o conferidor no site de vendas (§2.29); as cores da logo (§4.2); o código de 6 dígitos
no painel do operador (§3.9); e o ensaio da migração do Bayron com as 17 migrations
(`ROTEIRO-MIGRACAO-PRODUCAO.md` §0.2). Achado no caminho, ✅ consertado: o encaixe manual e a
comanda no painel central (§2.38). O teste de carga ficou de fora, por escolha sua (§5).

**13/10/2026, depois, pedido por você, ✅ feito:** uma área principal por tela — duas, uma
dentro da outra, em treze telas do painel do dono, e nenhuma nas quatro de entrar (§2.39). E, em
seguida, o site: o topo de cinco telas e o botão do WhatsApp fora de qualquer área (§2.40). E
depois os três que ficaram vistos: o horário que o site dizia ao Google, o menu do celular e o
carrossel dos depoimentos (§2.41).

**15/10/2026, pedido por você, ✅ feito:** o servidor de desenvolvimento diz quando o banco está
atrás do código, em vez de "Failed query" em toda página (§2.42).

**15/10/2026, achado por você testando, ✅ feito:** o atendimento fechado com extras, com o mesmo
valor na linha da agenda, no detalhe, na comanda, na ficha do cliente e no Início (§2.43). Depois,
pedido por você, a área do cliente com o total de cada visita (§2.43); e, achadas no caminho, as
datas em português (§2.44). E Configurações em abas, como você escolheu (§2.45), e a barra lateral
presa na tela, pedida por você (§2.46).

**25 e 26/10/2026, ✅ feitos:** o primeiro push depois de 17/10 provou a imagem do Docker no
GitHub (§3.2) — e achou a suíte vermelha sozinha: um teste de `tests/senha-nova.test.ts` dava à
barbearia de teste um prazo cravado em 14/10 e usava o relógio de verdade; vencido o prazo, a sessão
caía. Consertado em `deda22c`. **Procurados os outros:** a suíte inteira rodou com o relógio do app
e o do banco adiantados 30 e 180 dias — nenhum outro teste vence; as quatro falhas que aparecem são
do próprio experimento (a retenção do backup compara a data do arquivo, que o relógio adiantado não
alcança). E as dependências com falha publicada depois de 09/10, nos dois apps (§2.29).

**18/10/2026, as sete decisões suas sobre o que a revisão deixou, ✅ feitas no mesmo dia (§2.55):**
cada barbearia independente no cancelar, o mês grátis do cancelar, o telefone evitável (migration
0017), o cadastro que não revela telefone, a sessão do cliente por barbearia, desligar derrubando as
sessões e o link travando no início do horário.

**17/10/2026, a segunda revisão, pedida por você — os escolhidos, ✅ consertados:** o painel só no
endereço do painel, sem moldura (§2.49); o link de senha nova que sobrevivia e o login por conta
(§2.50); a agenda que não via o link, o barbeiro desligado, as vagas, o combo e o e-mail (§2.51); o
domínio próprio fora do ar (§2.52); o pagamento antigo que tirava do atraso e o que pede mão chegando
ao operador (§2.53); e a imagem do Docker provada no CI (§3.2). **Esperando você:** os dois do
cancelar (§2.54) — decididos e feitos em 18/10 (§2.55).

**16/10/2026, a revisão do projeto, pedida por você; 17/10, os achados dela, ✅ consertados:** o
backup antes das migrations (§3.2), a fila do webhook parada visível no operador (§3.13), o rodapé
que não acendia o dia (§2.47) e a raiz do painel em 404 (§2.48); e os documentos que diziam o que
não é — o CI "que nunca rodou", o produção sem dizer que roda o código de 10/10. **O que ela deixou
com você, e trava tudo:** levar a `monorepo` para a `main` com o banco vazio (§3.2), as senhas e o
segundo fator do GitHub e do EasyPanel, e os repositórios ainda públicos (conferido em 16/10).

**Onda 2 — antes de abrir o cadastro público.**

> ⚠️ **10/10/2026:** o app está no ar, com o cadastro fechado. Abrir é o fim desta onda, não o
> começo — o que falta está no §2.31.

> ⚠️ **08/10/2026:** o desenho mudou (`PLANO-PRODUTIZACAO.md` §13). Os itens 4 e 5 abaixo
> valem com um layout, a cor e o e-mail no cadastro, e o cartão no fim do teste.
No autoatendimento a porta abre sem ninguém olhando, então nada aqui é opcional.

*Decisões suas, que o código não substitui:* o termo aceito no cadastro, com a cláusula
da cobrança do cartão (§1.2); ~~o que acontece quando o cartão recusa (§1.3)~~; a política
de suporte escrita na tela (§1.4); o domínio (§0); ~~quantas cores o dono escolhe, e se o
fundo é dele ou do layout (§4.13)~~; e ~~o canal da recuperação de senha (§4.17)~~. Propostas
em 27/09, também suas: ~~o cartão antes de a barbearia existir, e onde mora o código da
cobrança (§4.14)~~. Os riscados foram decididos em 08/10/2026 (`PLANO-PRODUTIZACAO.md` §13);
o teste que acaba sem cartão segue os mesmos 3 dias — confirmado no mesmo dia (§1.3).
~~*Acrescentadas em 10/10/2026:* como o barbeiro fica sabendo de agendamento novo, e se a data
de nascimento continua sendo a senha do cliente~~ — decididas em 11/10/2026: e-mail, feito; e a
data de nascimento fica, e vai no termo (§2.33 e §1.2).

*Código, nesta ordem* — detalhada pelo caminho do barbeiro em
`JORNADA-DO-BARBEIRO.md` §5:

0. **Acrescentado em 27/09/2026:** a conta na Asaas e a prova no sandbox, antes de
   qualquer código da onda. É o único ponto que pode desmentir o desenho do cartão
   (`JORNADA-DO-BARBEIRO.md` §2.5). E abrir a conta não depende de código: se exigir CNPJ,
   é prazo que corre por fora (`ARQUITETURA-COBRANCA-V1.md` §11) — melhor começar já.
   *10/10/2026: a chave do sandbox existe; a prova não foi feita (§4.14). E o código da
   cobrança veio antes dela, por escolha sua no mesmo dia — o que o sandbox desmentir volta
   para o código.*
1. ~~Os dois que já mordem hoje e tinham ficado fora de todas as ondas de 15/09: os centavos
   do preço (§2.15) e o combo em qualquer dia (§2.16). Junto, os três de 25/09 que são uma
   linha cada: a semana do painel (§2.22), o login só com JSON (§2.23) e o resumo do combo
   (§2.24)~~ — ✅ os centavos em 27/09; o resto em 09/10/2026.
2. ~~O que todo cadastro encontra no primeiro minuto: a tela de agendar vazia (§4.9) e o
   passo inútil do barbeiro único (§2.2)~~ — ✅ feitos em 09/10/2026, com o hover do botão
   padrão (§4.12).
   - ~~**2b. Acrescentado em 09/10/2026:** o CSRF entre subdomínios (§2.30). Com o cadastro
     aberto, qualquer pessoa cria um subdomínio — e um XSS em qualquer um deles alcança o painel
     de todas as barbearias~~ — ✅ fechado no mesmo dia.
3. ~~Endereços reservados~~ — ✅ feitos em 08/10/2026 — ~~e um jeito de tirar do ar (§4.16)~~ —
   ✅ o painel do operador, em 11/10/2026 (§3.9).
4. ~~Os três layouts, com as cores do dono (§4.13)~~ — ✅ feito em 08/10/2026, no desenho
   do mesmo dia: um layout, com a cor e a frase do topo escolhidas no cadastro e a tela
   "o seu site está no ar" no fim (`JORNADA-DO-BARBEIRO.md` §2.4 e `JORNADA-DO-BARBEIRO.md` §2.8).
5. ~~O teste de 7 dias~~ e ~~a página de suspensão~~ — ✅ feitos em 08/10/2026, com a
   contagem dos dias no painel —, ~~a cobrança (§4.14 e §3.5) e o botão de cancelar~~ — no
   código em 10/10/2026, sem a prova no sandbox (§4.14). O cadastro não abre sem ela.
   - **5c. Acrescentado em 10/10/2026:** a tela de fim do cadastro dizia *"o seu site está no
     ar"* sem saber — ✅ agora confere antes (`JORNADA-DO-BARBEIRO.md` §2.8). E o CI, com a
     `main` indo para produção (§3.8).
   - **5b.** ~~A recuperação de senha (§4.17) e o aviso antes de cobrar (§1.3), que usam o
     mesmo canal~~ — ✅ feitos em 09/10/2026, pelo e-mail. Falta o provedor de envio, que
     depende do domínio (§4.17).
6. A landing, o `/acessar` e a aposentadoria do `/onboarding` (§4.15) — por último de
   propósito: ela descreve o produto pronto. *O rascunho e o `/acessar`, em 12/10/2026; falta
   a sua voz no texto e a decisão de aposentar o `/onboarding`.*
7. ~~A página "Como fica" (§4.10) — as imagens têm que mostrar os três layouts, então vem
   depois deles~~ — ✅ feita em 09/10/2026, com um layout só. O print do site sai sem foto, e
   o texto ao lado promete fotos: entra na landing nova (item 6).

**Onda 3 — antes do primeiro cliente fora do UTC-3. ✅ FEITA em 12/10/2026.** *(Era a onda 2
em 15/09.)* ~~As contas de offset (§2.11) e o teste de fuso passando a pegá-las~~ — ✅ feitos
em 27/09. ~~Sobra a coluna `timezone` por barbearia (§2.1)~~ — ✅ feita em 12/10/2026, em
`tenants`, pelo estado do cadastro e editável em Configurações.


0. ~~**Limpar o seed das migrations** (`PENDENCIAS-ABERTAS.md` §4.6)~~ — **sem objeto desde
   13/09/2026.** As migrations de SQLite que plantavam o nome, o endereço, os produtos e as
   227 avaliações do Bayron não existem mais no repositório; ver
   `PENDENCIAS-ABERTAS.md` §4.6. Sobrou o discriminador `shortName === "Bayron"`, que virou
   `PENDENCIAS-ABERTAS.md` §4.7 — ✅ trocado pelo endereço em 09/10/2026.
1. ~~**Decidir o login do painel** (§1.5)~~ — decidido e implementado em 09/09.
   Falta cadastrar o telefone dos barbeiros do Bayron antes do segundo cliente.
2. ~~**As duas minas** (§2.1, §2.2)~~ — o fuso (§2.1) foi centralizado em 10/09 e
   está com guarda-corpo; ~~sobrou o fuso por barbearia, que só morde no passo 6~~ — ✅ feito
   em 12/10/2026.
   ~~**Falta o wizard (§2.2)**~~ — ✅ feito em 09/10/2026.
3. ~~**Registrar o domínio** (`PENDENCIAS-ABERTAS.md` §0)~~ — **adiado em 11/09**
   (`PLANO-PRODUTIZACAO.md` §12): o nome ainda não está escolhido.
4. ~~**Tela sem fotos** (§4.1)~~ — feita em 06/09/2026, topo e resto da página.
   A cor de destaque (§4.2) já estava feita.
4b. ~~**Política de suporte** (`PENDENCIAS-ABERTAS.md` §1.4)~~ — **adiada em 11/09**
   (`PLANO-PRODUTIZACAO.md` §12). O medidor de completude, que era a outra metade deste
   item, foi feito em 10/09 (`PENDENCIAS-ABERTAS.md` §4.4).
5. **Contrato e política de inadimplência** (`PENDENCIAS-ABERTAS.md` §1.2 e
   `PENDENCIAS-ABERTAS.md` §1.3). **Adiado em 11/09, mas com prazo duro: antes da
   primeira venda a terceiro.** Ver `PLANO-PRODUTIZACAO.md` §12.
6. Operação (§3.x) — pode esperar o **segundo** cliente, não o décimo.
