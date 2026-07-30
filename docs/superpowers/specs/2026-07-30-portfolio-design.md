# Portfólio profissional — Gabriel Silva de Ana

**Data:** 2026-07-30 · **Status:** aprovado por Gabriel (com pendências marcadas)

## Objetivo

Site portfólio one-page para conseguir vaga CLT/PJ. Público: recrutadores e tech leads.
Deve responder em 30 segundos: quem é, o que faz, prova de trabalho real, como contatar.

## Posicionamento

**Fullstack · IA & Automação.** Diferencial: sistemas em produção com usuários reais aos 20 anos.

**Leitor-alvo secundário (estratégico):** o diretor do trabalho do Gabriel procura alguém
para desenvolver busca automatizada de editais e oportunidades de financiamento.
O portfólio deve dar a entender que Gabriel é o ideal, sem ser explícito:

- Projeto 04 reenquadrado como "robô de busca de oportunidades" (varre fontes na web,
  extrai e estrutura dados, filtra oportunidades) — mesma tecnologia de busca de editais
- Linha de especialidade: "Crio automações que buscam e monitoram oportunidades na web —
  leads, editais, licitações e financiamentos — antes de todo mundo."
- Projeto 05 (agente IA) enquadrado como executor de tarefas de pesquisa e monitoramento

## Direção visual

**Capa dark barroca + páginas editoriais claras (Swiss / revista).**

**Hero (revisão 30/07, por referência visual do Gabriel):** seção full-viewport escura
com pintura barroca de fundo (Rubens, "A Queda dos Danados", domínio público,
`assets/hero.jpg`, overlay escuro), título condensado gigante em Anton
("DESENVOLVEDOR / & AUTOMAÇÕES"), acento script itálico vermelho em Playfair Display
("fullstack & ia"), texto e CTA fantasma à direita, header sobreposto transparente.
O restante da página permanece no estilo editorial claro original.

- Fundo creme/branco, texto preto, acento único vermelho suíço (links, toggle, números)
- Tipografia gigante estilo capa de revista; grid rígido com linhas divisórias finas
- Sem foto pessoal — design 100% tipográfico
- Tema único claro (decisão deliberada, não tem dark mode)
- **Conceito central (pedido do Gabriel):** cada projeto é uma "matéria de revista" —
  faixa de largura total com o wordmark/logo do cliente grande e, ao lado, os
  serviços prestados + stack. Referência explícita: faixa da Pandorium com logo
  preto e branco grande + serviços ao lado.

## Estrutura da página (uma página só)

1. **Header** — nome + toggle PT|EN
2. **Hero** — "DESENVOLVO SISTEMAS QUE RODAM DE VERDADE." · subtítulo
   *Fullstack · IA & Automação* · Rio de Janeiro, Brasil · CTA WhatsApp
3. **Projetos** — 5 faixas editoriais numeradas, cada uma: número, wordmark grande,
   problema/serviços prestados, stack, link vivo
4. **Habilidades** — lista tipográfica
5. **Contato** — WhatsApp (21) 99661-7668 · gabrielsilvadeana@gmail.com

## Conteúdo dos projetos (dados reais)

| # | Projeto | Descrição | Stack | Link |
|---|---------|-----------|-------|------|
| 01 | Octo Dash | CRM imobiliário completo, em produção em 2 imobiliárias | Postgres, Supabase, AWS Cognito | https://octodash-octo-dash.fltgo5.easypanel.host/ |
| 02 | Inside Delivery (Premier) | Sistema para franqueados iFood, em produção com franquias reais | React, Vite, Supabase | https://inside.premierdelivery.com.br/ |
| 03 | Bots de atendimento IA | 2 bots de atendimento em produção | AWS Bedrock, WhatsApp | https://conversas.octoia.org/docs/fluxo-canvas.html (arquitetura) |
| 04 | Gerador de leads — Pandorium | Geração de leads para e-commerce via automação de navegador | Puppeteer, Playwright, Node | — |
| 05 | Agente de IA em VMs | Solução própria de agente com execução em máquinas virtuais, ~70% mais eficaz que abordagem convencional | — | — |

Habilidades: React, Node.js, TypeScript, Postgres/Supabase, AWS (Bedrock, Cognito),
n8n, Puppeteer/Playwright, Machine Learning.

## Idioma

PT-BR + EN com toggle no header. Dicionário JS simples (`data-i18n`), sem duplicar página.

## Técnico

- `index.html` + `styles.css` + `script.js` — vanilla, zero dependências, sem build
- Responsivo 320–1920, carregamento < 2s, HTML semântico, `prefers-reduced-motion` respeitado
- Fontes: no máximo 2 famílias (display pesada + texto), `font-display: swap`
- Deploy: decidir depois (Vercel gratuito ou EasyPanel do Gabriel)

## Pendências (não travam a construção)

- **Nome do curso de ML** — grafia não confirmada ("sibeira ia"); fica FORA do site até confirmar
- **Logo Pandorium** — arquivo não disponível; usar wordmark tipográfico "PANDORIUM" até receber
- **Métrica do agente 70%** — 70% melhor *em quê*; texto fica genérico até Gabriel detalhar
- **Cidade** — assumido Rio de Janeiro pelo DDD 21; confirmar
- **GitHub/LinkedIn** — não existem ainda; sem links sociais na v1

## Fora de escopo (v1)

Blog, CMS, dark mode, analytics, formulário de contato (WhatsApp/email resolvem), versão EN de páginas separadas.
