const EN = {
  "hero.kicker": "Portfolio — Rio de Janeiro, Brazil",
  "hero.script": "fullstack &amp; ai",
  "hero.h1": "DEVELOPER<br>&amp;&nbsp;AUTOMATION",
  "hero.sub": "Fullstack · AI &amp; Automation — 20 years old, production systems used by real companies every day.",
  "hero.spec": "Building things with code since I was a kid. Now 3 years into tech — DevOps, automation, fullstack and AWS — studying Systems Analysis (3rd term) at UVA, with Machine Learning training from Sibéria IA.",
  "hero.cta": "Talk to me on WhatsApp&nbsp;→",
  "p1.tag": "AI-first Real Estate CRM",
  "p1.desc": "CRM designed to centralize everything brokers, managers and agency owners need — market studies, legal panel, client management, marketing and AI agents. AI-first architecture: Lia, the built-in agent, talks to clients coming from every real-estate portal.",
  "p1.dev": "Sep 2025 → Mar 2026",
  "p1.prod": "<strong>2</strong> real estate agencies",
  "p1.link": "See it live →",
  "p2.tag": "Premier — iFood franchises",
  "p2.desc": "Developer of the system running iFood franchisees' operations — clients, billing and tracking, in production with real franchises.",
  "p2.backend": "<strong>76</strong> edge functions",
  "p2.integr": "Asaas · Official WhatsApp API · Meta",
  "p2.link": "See it live →",
  "p3.tag": "Real-estate AI agent",
  "p3.desc": "AI agent that handles leads from every real-estate portal — an original formula using machine learning instead of off-the-shelf LLMs, running research and monitoring tasks inside virtual machines on AWS. From first contact to the scheduled visit.",
  "p3.conv": "vs the main rival's 12%",
  "p3.eff": "vs a conventional AI",
  "p3.dev": "1 month",
  "p3.stack": "Original architecture · Machine learning · VMs · AWS EC2 · S3 · Cognito",
  "p3.link": "See architecture →",
  "p4.tag": "Opportunity-hunting bot",
  "p4.desc": "Automation that builds cold lead lists for the e-commerce to prospect: it sweeps the web and machine learning filters only stores with the right profile. Delivers each partner's name, phone and e-mail — 100% legal, through government APIs.",
  "p4.vol": "<strong>~1,000</strong> leads/week",
  "p4.dev": "1 month",
  "spec.dev": "Development",
  "spec.stack": "Stack",
  "spec.prod": "In production",
  "spec.comp": "Companies on the platform",
  "spec.backend": "Backend",
  "spec.integr": "Integrations",
  "spec.vol": "Volume",
  "spec.conv": "Visit conversion",
  "spec.eff": "Effectiveness",
  "skills.kicker": "what I master",
  "skills.title": "SKILLS",
  "contact.kicker": "let's build something",
  "contact.title": "LET'S TALK?"
};

const PT = {};
let lang = "pt";

// tema claro/escuro (escuro é o padrão; escolha fica salva)
if (localStorage.getItem("theme") === "light") {
  document.documentElement.dataset.theme = "light";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme === "light";
  if (isLight) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.dataset.theme = "light";
    localStorage.setItem("theme", "light");
  }
});

document.querySelectorAll("[data-i18n]").forEach(el => {
  PT[el.dataset.i18n] = el.innerHTML;
});

document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "pt" ? "en" : "pt";
  const dict = lang === "pt" ? PT : EN;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    if (dict[el.dataset.i18n] !== undefined) el.innerHTML = dict[el.dataset.i18n];
  });
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.getElementById("lang-toggle").textContent = lang === "pt" ? "EN" : "PT";
  renderAllGalleries();
});

// visualizadores de telas (um por projeto) + lightbox compartilhado
const GALLERIES = {
  octo: {
    name: "Octo Dash",
    shots: [
      { src: "assets/shots/octodash-1.jpg", pt: "Início — visão geral da operação", en: "Home — operations overview" },
      { src: "assets/shots/octodash-2.jpg", pt: "Gestão de clientes — Kanban de leads", en: "Client management — leads Kanban" },
      { src: "assets/shots/octodash-3.jpg", pt: "Funil e conversão em tempo real", en: "Real-time funnel & conversion" },
      { src: "assets/shots/octodash-4.jpg", pt: "Estudo de mercado — avaliação de imóveis", en: "Market study — property valuation" }
    ]
  },
  premier: {
    name: "Inside Delivery",
    shots: [
      { src: "assets/shots/premier-1.jpg", pt: "CRM Comercial — Kanban de leads da rede", en: "Sales CRM — network-wide leads Kanban" },
      { src: "assets/shots/premier-2.jpg", pt: "Módulos da franqueadora", en: "Franchisor modules" },
      { src: "assets/shots/premier-3.jpg", pt: "Onboarding de lojas — acompanhamento por gestor", en: "Store onboarding — per-manager tracking" }
    ]
  }
};

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
let activeGallery = null;

Object.keys(GALLERIES).forEach(key => { GALLERIES[key].idx = 0; });

function renderGallery(key) {
  const g = GALLERIES[key];
  const fig = document.querySelector('[data-gallery="' + key + '"]');
  const s = g.shots[g.idx];
  const caption = lang === "pt" ? s.pt : s.en;
  const img = fig.querySelector(".shot-img");
  img.src = s.src;
  img.alt = g.name + " — " + caption;
  fig.querySelector(".shot-caption").textContent = caption;
  fig.querySelector(".shot-count").textContent = (g.idx + 1) + "/" + g.shots.length;
  if (activeGallery === key) {
    lbImg.src = s.src;
    lbImg.alt = img.alt;
    document.getElementById("lb-caption").textContent = caption;
  }
}

function renderAllGalleries() {
  Object.keys(GALLERIES).forEach(renderGallery);
}

function moveShot(key, delta) {
  const g = GALLERIES[key];
  g.idx = (g.idx + delta + g.shots.length) % g.shots.length;
  renderGallery(key);
}

document.querySelectorAll(".browser").forEach(fig => {
  const key = fig.dataset.gallery;
  fig.querySelector(".shot-prev").addEventListener("click", () => moveShot(key, -1));
  fig.querySelector(".shot-next").addEventListener("click", () => moveShot(key, 1));
  fig.querySelector(".shot-img").addEventListener("click", () => {
    activeGallery = key;
    renderGallery(key);
    lightbox.hidden = false;
  });
});

lightbox.querySelector(".shot-prev").addEventListener("click", () => moveShot(activeGallery, -1));
lightbox.querySelector(".shot-next").addEventListener("click", () => moveShot(activeGallery, 1));
document.querySelector(".lb-close").addEventListener("click", () => { lightbox.hidden = true; });
lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.hidden = true; });

document.addEventListener("keydown", e => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") lightbox.hidden = true;
  if (e.key === "ArrowLeft") { e.preventDefault(); moveShot(activeGallery, -1); }
  if (e.key === "ArrowRight") { e.preventDefault(); moveShot(activeGallery, 1); }
});

renderAllGalleries();

// bolinha ativa acompanha o slide visível
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dots a")];

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const i = slides.indexOf(entry.target);
      dots.forEach((d, j) => d.classList.toggle("active", i === j));
    }
  });
}, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });

slides.forEach(s => observer.observe(s));
