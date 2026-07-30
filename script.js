const EN = {
  "hero.kicker": "Portfolio — Rio de Janeiro, Brazil",
  "hero.script": "fullstack &amp; ai",
  "hero.h1": "DEVELOPER<br>&amp;&nbsp;AUTOMATION",
  "hero.sub": "Fullstack · AI &amp; Automation — 20 years old, production systems used by real companies every day.",
  "hero.spec": "I build automations that find and monitor opportunities on the web — leads, public tenders, grants and funding calls — before everyone else.",
  "hero.cta": "Talk to me on WhatsApp&nbsp;→",
  "p1.tag": "Real Estate CRM",
  "p1.desc": "Fullstack development of a complete CRM — clients, properties and sales funnels. In production at 2 real estate agencies.",
  "p1.link": "See it live →",
  "p2.tag": "Premier — iFood franchises",
  "p2.desc": "Developer of the system running iFood franchisees' operations — clients, billing and tracking, in production with real franchises.",
  "p2.link": "See it live →",
  "p3.name": "AI SUPPORT BOTS",
  "p3.tag": "Automated support",
  "p3.desc": "2 bots in production — the AI understands, replies on WhatsApp and logs everything on its own, right on schedule.",
  "p3.link": "See architecture →",
  "p4.tag": "Opportunity-hunting bot",
  "p4.desc": "Automation that sweeps web sources, extracts and structures business opportunities automatically — qualified leads delivered with zero human touch, for e-commerce.",
  "p5.name": "AI AGENT ON VMs",
  "p5.tag": "Original solution",
  "p5.desc": "Agent that runs research and monitoring tasks inside virtual machines — ~70% more effective than a conventional AI.",
  "p5.stack": "Original architecture · VMs",
  "skills.kicker": "what I master",
  "skills.title": "SKILLS",
  "contact.kicker": "let's build something",
  "contact.title": "LET'S TALK?"
};

const PT = {};
let lang = "pt";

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
});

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
