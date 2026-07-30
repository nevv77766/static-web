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

// visualizadores de telas (um por projeto) + lightbox compartilhado
const GALLERIES = {
  octo: {
    name: "Octo Dash",
    shots: [
      { src: "assets/shots/octodash-1.jpg", pt: "Início — visão geral da operação" },
      { src: "assets/shots/octodash-2.jpg", pt: "Gestão de clientes — Kanban de leads" },
      { src: "assets/shots/octodash-3.jpg", pt: "Funil e conversão em tempo real" },
      { src: "assets/shots/octodash-4.jpg", pt: "Estudo de mercado — avaliação de imóveis" }
    ]
  },
  premier: {
    name: "Inside Delivery",
    shots: [
      { src: "assets/shots/premier-1.jpg", pt: "CRM Comercial — Kanban de leads da rede" },
      { src: "assets/shots/premier-2.jpg", pt: "Módulos da franqueadora" },
      { src: "assets/shots/premier-3.jpg", pt: "Onboarding de lojas — acompanhamento por gestor" }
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
  const caption = s.pt;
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
