import "./style.css";
import { about, specialties, projects } from "./content";
import { initOrb } from "./orb";
import { initScrollCompanion } from "./scroll-companion";
import { initHeroPullback } from "./hero-pullback";

function renderAbout() {
  document.getElementById("about-lead")!.textContent = about.lead;
  document.getElementById("about-body")!.innerHTML = about.body
    .map((p) => `<p class="about-body-p">${p}</p>`)
    .join("");
  document.getElementById("about-quote")!.textContent = about.quote;
  document.getElementById("about-chips")!.innerHTML = about.chips
    .map((chip) => `<li class="about-chip">${chip}</li>`)
    .join("");
}

function renderSpecialties() {
  const list = document.getElementById("specialty-list")!;
  list.innerHTML = specialties
    .map(
      (item, i) => `
      <li class="specialty-item${item.span === 2 ? " specialty-item--wide" : ""}">
        <span class="specialty-index">${String(i + 1).padStart(2, "0")}</span>
        <span class="specialty-text">${item.title}</span>
      </li>`
    )
    .join("");
}

function renderProjects() {
  const list = document.getElementById("project-list")!;
  list.innerHTML = projects
    .map(
      (project, i) => `
      <li class="project-item${project.featured ? " project-item--featured" : ""}">
        <span class="project-index">${String(i + 1).padStart(2, "0")}</span>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <span class="project-tag">${project.tag}</span>
        </div>
      </li>`
    )
    .join("");
}

function initRevealOnScroll() {
  const items = document.querySelectorAll(".specialty-item, .project-item, .about-quote, .about-chip");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          window.setTimeout(() => el.classList.add("is-visible"), i * 40);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((item) => observer.observe(item));
}

function initSmoothNav() {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href")!.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function bootstrap() {
  renderAbout();
  renderSpecialties();
  renderProjects();
  initRevealOnScroll();
  initSmoothNav();

  const orbRoot = document.getElementById("orb-root")!;
  const canvas = document.getElementById("orb-canvas") as HTMLCanvasElement;
  const orb = initOrb(canvas);
  initScrollCompanion(orbRoot, orb);
  initHeroPullback();
}

bootstrap();
