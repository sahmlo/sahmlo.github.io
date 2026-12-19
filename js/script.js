const body = document.body;

// MODO CLARO E ESCURO
const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  body.classList.add("light-theme");
}

function updateThemeIcon() {
  themeToggle.textContent = body.classList.contains("light-theme") ? "☾" : "☼";
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-theme");

  const currentTheme = body.classList.contains("light-theme") ? "light" : "dark";

  localStorage.setItem("portfolio-theme", currentTheme);
  updateThemeIcon();
});

// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");

  menuToggle.textContent = navigation.classList.contains("open") ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", navigation.classList.contains("open"));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ANIMAÇÃO DE ENTRADA DAS SEÇÕES
const animatedElements = document.querySelectorAll(
  ".section-title, .about-main, .mini-card, .service-card, .skills-note, .skill-category, .project-card, .timeline-item"
);

animatedElements.forEach((element) => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

animatedElements.forEach((element) => observer.observe(element));

// BOTÃO VOLTAR AO TOPO
const backTop = document.getElementById("back-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 450) {
    backTop.classList.add("visible");
  } else {
    backTop.classList.remove("visible");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const character = document.querySelector(".character");
const showCharacter = () => character.parentElement.classList.add("has-character");
if (character.complete && character.naturalWidth) showCharacter();
else character.addEventListener("load", showCharacter);
character.addEventListener("error", () => character.remove());

const progress = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
}, { passive: true });

// INTERAÇÕES COM O MOUSE 
const allowMotion = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches;

if (allowMotion) {
  const blobs = document.querySelectorAll(".blob");
  const visual = document.querySelector(".hero-visual");
  let frame;

  window.addEventListener("pointermove", ({ clientX, clientY }) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const x = clientX / innerWidth - 0.5;
      const y = clientY / innerHeight - 0.5;
      blobs.forEach((blob) => {
        const depth = Number(blob.dataset.depth);
        blob.style.translate = `${x * depth}px ${y * depth}px`;
      });
      visual.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${y * -8}deg)`;
      visual.style.setProperty("--eye-x", `${x * 10}px`);
      visual.style.setProperty("--eye-y", `${y * 8}px`);
    });
  });

  // Brilho que acompanha o cursor em botões e projetos
  document.querySelectorAll(".button, .project-card").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const box = element.getBoundingClientRect();
      element.style.setProperty("--x", `${event.clientX - box.left}px`);
      element.style.setProperty("--y", `${event.clientY - box.top}px`);
    });
  });
}