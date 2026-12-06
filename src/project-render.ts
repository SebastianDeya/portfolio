// Funciones puras que devuelven HTML como string.
// Las usa main.ts (cards de la home, en el navegador) y vite.config.ts
// (páginas de detalle pre-renderizadas en el build, para SEO y Open Graph).
import { projects, site, type Project, type ProjectImage, type ProjectLink, type SubProject } from "./data/projects.ts";

export { projects, site };

const MAX_CARD_TAGS = 6;

export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function projectPath(project: Project): string {
  return `/proyectos/${project.slug}/`;
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function tagList(tags: string[], extraClass = "", limit = Infinity): string {
  if (!tags.length) return "";
  const shown = tags.slice(0, limit);
  const rest = tags.length - shown.length;
  return `<ul class="tag-list ${extraClass}" aria-label="Stack">${shown
    .map((t) => `<li class="tag">${esc(t)}</li>`)
    .join("")}${rest > 0 ? `<li class="tag tag--more">+${rest}</li>` : ""}</ul>`;
}

function externalLink(link: ProjectLink, className: string): string {
  return `<a class="${className}" href="${esc(link.href)}" target="_blank" rel="noopener noreferrer">${esc(
    link.label
  )}<span aria-hidden="true"> ↗</span><span class="sr-only"> (se abre en otra pestaña)</span></a>`;
}

/* ---------- home ---------- */

export function renderProjectCard(project: Project, index: number): string {
  const subs = project.subprojects?.length
    ? `<ul class="project-subs">${project.subprojects
        .map((s) => `<li>${esc(s.title)}</li>`)
        .join("")}</ul>`
    : "";

  return `
    <li class="project-item${project.wide ? " project-item--featured" : ""}">
      <div class="project-top">
        <span class="project-index">${pad(index + 1)}</span>
        <span class="project-tag">${esc(project.sector)}</span>
      </div>
      <h3 class="project-title">
        <a class="project-link" href="${projectPath(project)}">${esc(project.title)}</a>
      </h3>
      <p class="project-desc">${esc(project.summary)}</p>
      ${subs}
      ${tagList(project.stack, "project-tags", MAX_CARD_TAGS)}
      <div class="project-foot">
        <span class="project-more" aria-hidden="true">Ver proyecto <span class="arrow">→</span></span>
        ${project.demo ? externalLink(project.demo, "project-demo") : ""}
      </div>
    </li>`;
}

/* ---------- detalle ---------- */

function figure(image: ProjectImage): string {
  const caption = image.caption ? `<figcaption>${esc(image.caption)}</figcaption>` : "";
  return `
    <figure class="case-figure">
      <a href="${esc(image.src)}-1600.webp" target="_blank" rel="noopener" class="case-figure-link">
        <img
          src="${esc(image.src)}-1600.webp"
          srcset="${esc(image.src)}-900.webp 900w, ${esc(image.src)}-1600.webp 1600w"
          sizes="(min-width: 1180px) 1052px, 100vw"
          width="${image.width}" height="${image.height}"
          alt="${esc(image.alt)}" loading="lazy" decoding="async" />
      </a>
      ${caption}
    </figure>`;
}

function chat(c: NonNullable<SubProject["chat"]>): string {
  return `
    <figure class="chat">
      <div class="chat-head">
        <span class="chat-dot" aria-hidden="true"></span>
        <span>${esc(c.channel)}</span>
        <span class="chat-badge">Simulación</span>
      </div>
      <ol class="chat-log">
        ${c.messages
          .map((m) =>
            m.from === "event"
              ? `<li class="chat-event">${esc(m.text)}</li>`
              : `<li class="chat-msg chat-msg--${m.from}"><span class="sr-only">${
                  m.from === "agent" ? "Agente" : "Cliente"
                }: </span>${esc(m.text)}</li>`
          )
          .join("")}
      </ol>
      <figcaption>Conversación de ejemplo para mostrar el flujo. No es una conversación real de un cliente.</figcaption>
    </figure>`;
}

export function renderProjectDetail(project: Project): string {
  const index = projects.indexOf(project);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  const demoBlock = project.demo
    ? `<div class="case-links">
        ${externalLink(project.demo, "btn btn-primary")}
        ${project.demo.note ? `<p class="case-note">${esc(project.demo.note)}</p>` : ""}
      </div>`
    : project.noDemoNote
      ? `<p class="case-note">${esc(project.noDemoNote)}</p>`
      : "";

  const gallery = project.images?.length
    ? `<section class="case-gallery">
        <h2 class="case-h2">Capturas</h2>
        ${project.images.map(figure).join("")}
      </section>`
    : "";

  const extra = project.extra
    ? `<section class="case-block">
        <h2 class="case-h2">${esc(project.extra.title)}</h2>
        ${project.extra.paragraphs.map((p) => `<p class="case-p">${esc(p)}</p>`).join("")}
      </section>`
    : "";

  const subprojects = project.subprojects?.length
    ? `<section class="case-block">
        <h2 class="case-h2">Implementaciones</h2>
        <ol class="case-subs">
          ${project.subprojects
            .map(
              (s, i) => `
            <li class="case-sub">
              <span class="case-sub-index">${pad(i + 1)}</span>
              <div>
                <h3 class="case-sub-title">${esc(s.title)}</h3>
                <p class="case-p">${esc(s.description)}</p>
                ${s.tags ? tagList(s.tags, "tag-list--small") : ""}
                ${s.demo ? externalLink(s.demo, "case-sub-demo") : ""}
                ${s.chat ? chat(s.chat) : ""}
              </div>
            </li>`
            )
            .join("")}
        </ol>
      </section>`
    : "";

  const stack = project.stack.length
    ? `<div class="case-meta-item">
        <h2 class="case-meta-label">Stack</h2>
        ${tagList(project.stack)}
      </div>`
    : "";

  return `
  <article class="case">
    <div class="section-inner case-inner">
      <a class="case-back" href="/#proyectos"><span aria-hidden="true">←</span> Todos los proyectos</a>

      <header class="case-head">
        <p class="case-kicker"><span class="project-index">${pad(index + 1)}</span> ${esc(project.sector)}</p>
        <h1 class="case-title">${esc(project.title)}</h1>
        <p class="case-lead">${esc(project.summary)}</p>
        ${demoBlock}
      </header>

      <div class="case-layout">
        <aside class="case-meta">
          <div class="case-meta-item">
            <h2 class="case-meta-label">Mi rol</h2>
            <p class="case-meta-text">${esc(project.role)}</p>
          </div>
          ${stack}
        </aside>

        <div class="case-content">
          <section class="case-block">
            <h2 class="case-h2">El problema</h2>
            ${project.problem.map((p) => `<p class="case-p">${esc(p)}</p>`).join("")}
          </section>

          <section class="case-block">
            <h2 class="case-h2">Qué construí</h2>
            <p class="case-p">${esc(project.solution)}</p>
            <ul class="case-list">
              ${project.features.map((f) => `<li>${esc(f)}</li>`).join("")}
            </ul>
          </section>

          ${subprojects}
          ${extra}
        </div>
      </div>

      ${gallery}

      <nav class="case-pager" aria-label="Otros proyectos">
        <a href="${projectPath(prev)}" class="case-pager-link">
          <span class="case-pager-dir"><span aria-hidden="true">←</span> Anterior</span>
          <span class="case-pager-title">${esc(prev.title)}</span>
        </a>
        <a href="${projectPath(next)}" class="case-pager-link case-pager-link--next">
          <span class="case-pager-dir">Siguiente <span aria-hidden="true">→</span></span>
          <span class="case-pager-title">${esc(next.title)}</span>
        </a>
      </nav>
    </div>
  </article>`;
}

/* ---------- SEO ---------- */

export function renderProjectHead(project: Project, siteUrl: string): string {
  const title = `${project.seo.title} | ${site.name}`;
  const url = `${siteUrl}${projectPath(project)}`;
  const image = `${siteUrl}${project.seo.ogImage ?? site.defaultOgImage}`;
  return `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(project.seo.description)}" />
    <link rel="canonical" href="${esc(url)}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:site_name" content="${esc(`${site.name} · ${site.role}`)}" />
    <meta property="og:title" content="${esc(project.seo.title)}" />
    <meta property="og:description" content="${esc(project.seo.description)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`;
}
