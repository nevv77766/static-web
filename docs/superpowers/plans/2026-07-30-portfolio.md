# Portfólio Gabriel Silva de Ana — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Portfólio one-page estático (PT/EN) estilo revista suíça, com 5 projetos como faixas editoriais.

**Architecture:** 3 arquivos vanilla (`index.html`, `styles.css`, `script.js`), zero dependências, sem build. i18n via atributos `data-i18n` + dicionário JS. Deploy depois (fora deste plano).

**Tech Stack:** HTML semântico, CSS custom properties, JS vanilla. Fonte display "Archivo Black" (Google Fonts, preload) + corpo em stack nativa Helvetica/Arial.

## Global Constraints

- Zero dependências npm; nenhum framework
- Responsivo 320–1920, sem overflow horizontal
- Máx. 2 famílias de fonte; `font-display: swap`
- `prefers-reduced-motion` respeitado
- Tema único claro (sem dark mode) — decisão deliberada do spec
- Copy EXATA da tabela de conteúdo abaixo (PT e EN)
- Curso de ML fica FORA do site (grafia não confirmada)

## Tokens de design

```css
--bg: #F5F2EB;        /* creme */
--ink: #141414;       /* quase-preto */
--accent: #E0281B;    /* vermelho suíço */
--rule: #141414;      /* linhas divisórias 1-2px sólidas */
```

Tipografia display: Archivo Black, uppercase, tracking apertado, clamp() gigante no hero (`clamp(2.6rem, 9vw, 7.5rem)`). Corpo: Helvetica Neue/Arial.

## Conteúdo (copy canônica PT / EN)

| chave | PT | EN |
|---|---|---|
| nome | GABRIEL SILVA DE ANA | GABRIEL SILVA DE ANA |
| hero.kicker | Portfólio — Rio de Janeiro, Brasil | Portfolio — Rio de Janeiro, Brazil |
| hero.h1 | DESENVOLVO SISTEMAS QUE RODAM DE VERDADE. | I BUILD SYSTEMS THAT ACTUALLY RUN. |
| hero.sub | Fullstack · IA & Automação — 20 anos, sistemas em produção usados por empresas reais todos os dias. | Fullstack · AI & Automation — 20 years old, production systems used by real companies every day. |
| hero.spec | Crio automações que buscam e monitoram oportunidades na web — leads, editais, licitações e financiamentos — antes de todo mundo. | I build automations that find and monitor opportunities on the web — leads, public tenders, grants and funding calls — before everyone else. |
| hero.cta | Fale comigo no WhatsApp → | Talk to me on WhatsApp → |
| proj.title | PROJETOS | PROJECTS |
| p1.name | OCTO DASH | OCTO DASH |
| p1.tag | CRM Imobiliário | Real Estate CRM |
| p1.desc | Desenvolvimento fullstack do CRM completo — gestão de clientes, imóveis e funis de venda. Em produção em 2 imobiliárias. | Fullstack development of a complete CRM — clients, properties and sales funnels. In production at 2 real estate agencies. |
| p1.stack | Postgres · Supabase · AWS Cognito | (igual) |
| p1.link | Ver ao vivo → | See it live → |
| p2.name | INSIDE DELIVERY | INSIDE DELIVERY |
| p2.tag | Premier — franquias iFood | Premier — iFood franchises |
| p2.desc | Programador do sistema que roda a operação de franqueados iFood — clientes, cobranças e acompanhamento, em produção com franquias reais. | Developer of the system running iFood franchisees' operations — clients, billing and tracking, in production with real franchises. |
| p2.stack | React · Vite · Supabase | (igual) |
| p2.link | Ver ao vivo → | See it live → |
| p3.name | BOTS DE ATENDIMENTO IA | AI SUPPORT BOTS |
| p3.tag | Atendimento automatizado | Automated support |
| p3.desc | 2 bots em produção — a IA entende, responde no WhatsApp e registra tudo sozinha, no horário certo. | 2 bots in production — the AI understands, replies on WhatsApp and logs everything on its own, right on schedule. |
| p3.stack | AWS Bedrock · WhatsApp | (igual) |
| p3.link | Ver arquitetura → | See architecture → |
| p4.name | PANDORIUM | PANDORIUM |
| p4.tag | Robô de busca de oportunidades | Opportunity-hunting bot |
| p4.desc | Automação que varre fontes na web, extrai e estrutura oportunidades comerciais automaticamente — leads qualificados entregues sem toque humano, para e-commerce. | Automation that sweeps web sources, extracts and structures business opportunities automatically — qualified leads delivered with zero human touch, for e-commerce. |
| p4.stack | Puppeteer · Playwright · Node.js | (igual) |
| p5.name | AGENTE DE IA EM VMs | AI AGENT ON VMs |
| p5.tag | Solução própria | Original solution |
| p5.desc | Agente que executa tarefas de pesquisa e monitoramento dentro de máquinas virtuais — ~70% mais eficaz que uma IA convencional. | Agent that runs research and monitoring tasks inside virtual machines — ~70% more effective than a conventional AI. |
| p5.stack | Arquitetura própria · VMs | Original architecture · VMs |
| skills.title | HABILIDADES | SKILLS |
| skills.list | React · Node.js · TypeScript · Postgres / Supabase · AWS Bedrock & Cognito · n8n · Puppeteer / Playwright · Machine Learning | (igual) |
| contact.title | VAMOS CONVERSAR? | LET'S TALK? |
| contact.wa | WhatsApp +55 21 99661-7668 | (igual) |
| contact.email | gabrielsilvadeana@gmail.com | (igual) |

Links: p1 → `https://octodash-octo-dash.fltgo5.easypanel.host/` · p2 → `https://inside.premierdelivery.com.br/` · p3 → `https://conversas.octoia.org/docs/fluxo-canvas.html` · CTA/WhatsApp → `https://wa.me/5521996617668` · email → `mailto:gabrielsilvadeana@gmail.com`. Todos externos com `target="_blank" rel="noopener"`.

---

### Task 1: index.html — estrutura + copy PT

**Files:** Create: `index.html`

**Interfaces — Produces:** todo texto traduzível tem `data-i18n="<chave>"` (chaves da tabela acima); toggle é `<button id="lang-toggle">`; html semântico: `header > nav`, `main > section#hero, section#projetos, section#habilidades`, `footer#contato`.

- [ ] **Step 1:** Escrever `index.html` completo com a copy PT da tabela, seções na ordem do spec, faixas de projeto como `<article class="proj">` contendo número (`<span class="num">01</span>`), wordmark (`<h3>`), tag, descrição, stack e link. Preload da fonte Archivo Black. Título da aba: `Gabriel Silva de Ana — Fullstack · IA & Automação`. Meta description PT.
- [ ] **Step 2:** Verificar: abrir no navegador — todo o conteúdo presente e legível mesmo sem CSS (HTML semântico puro).
- [ ] **Step 3:** Commit: `git add index.html && git commit -m "feat: estrutura HTML com conteúdo PT"`

### Task 2: styles.css — visual Swiss editorial

**Files:** Create: `styles.css` · Modify: `index.html` (link do CSS já presente da Task 1)

**Interfaces — Consumes:** classes/ids da Task 1.

- [ ] **Step 1:** Escrever `styles.css`: tokens acima, reset mínimo, grid com linhas divisórias (`border-top: 2px solid var(--ink)` entre seções), hero com h1 em clamp gigante, faixas de projeto full-width com wordmark enorme à esquerda e serviços/stack à direita (grid 2 colunas → empilha em <768px), número em vermelho, hover dos links com sublinhado grosso vermelho, footer preto invertido (creme sobre preto) para fechar a "revista". `@media (prefers-reduced-motion: reduce)` desliga transições.
- [ ] **Step 2:** Verificar com screenshots Playwright em 320 e 1440: sem overflow horizontal, hierarquia clara.
- [ ] **Step 3:** Commit: `git commit -m "feat: estilo editorial suíço"`

### Task 3: script.js — toggle PT/EN

**Files:** Create: `script.js` · Modify: `index.html` (script tag já presente)

**Interfaces — Consumes:** `data-i18n` e `#lang-toggle` da Task 1.

- [ ] **Step 1:** Escrever `script.js`:

```js
const EN = { "hero.h1": "I BUILD SYSTEMS THAT ACTUALLY RUN.", /* ...todas as chaves EN da tabela... */ };
const PT = {}; // preenchido na carga com os textos originais do HTML
let lang = "pt";
document.querySelectorAll("[data-i18n]").forEach(el => { PT[el.dataset.i18n] = el.innerHTML; });
document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "pt" ? "en" : "pt";
  const dict = lang === "pt" ? PT : EN;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (dict[el.dataset.i18n] !== undefined) el.innerHTML = dict[el.dataset.i18n];
  });
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.getElementById("lang-toggle").textContent = lang === "pt" ? "EN" : "PT";
});
```

PT capturado do próprio HTML na carga (fonte única de verdade = HTML; EN é o único dicionário mantido à mão).

- [ ] **Step 2:** Verificar via Playwright: clicar no toggle → h1 vira "I BUILD SYSTEMS THAT ACTUALLY RUN."; clicar de novo → volta ao PT.
- [ ] **Step 3:** Commit: `git commit -m "feat: toggle PT/EN"`

### Task 4: QA final

**Files:** nenhum novo (correções pontuais se QA achar problema)

- [ ] **Step 1:** Screenshots Playwright em 320, 768 e 1440 (PT e EN) — checar overflow, hierarquia, quebras de texto feias no h1.
- [ ] **Step 2:** Conferir todos os 5 links externos abrem certo (`wa.me`, projetos, mailto).
- [ ] **Step 3:** Corrigir o que aparecer; commit final `git commit -m "fix: ajustes de QA responsivo"`.

## Self-review

- Spec coverage: header/hero/5 projetos/habilidades/contato ✓ · PT+EN ✓ · faixa editorial c/ wordmark ✓ · linha estratégica de editais ✓ · pendências (curso, logo Pandorium, cidade) respeitadas ✓
- Sem placeholders: copy completa na tabela ✓
- Consistência: chaves `data-i18n` da Task 1 = chaves da tabela = dicionário EN da Task 3 ✓
