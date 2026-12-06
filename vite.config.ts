import { defineConfig, type Plugin, type ResolvedConfig } from "vite";
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as render from "./src/project-render.ts";

type RenderModule = typeof render;
const ROOT = fileURLToPath(new URL(".", import.meta.url));

const TEMPLATE = "proyecto.html";

// Dominio público para canonical y og:image (las redes exigen URLs absolutas).
// Prioridad: site.url en src/data/projects.ts > SITE_URL > dominio de producción de Vercel.
function resolveSiteUrl(fromData: string): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = fromData || process.env.SITE_URL || (vercel ? `https://${vercel}` : "");
  return url.replace(/\/$/, "");
}

function fillTemplate(html: string, mod: RenderModule, slug: string): string | null {
  const project = mod.projects.find((p) => p.slug === slug);
  if (!project) return null;
  const siteUrl = resolveSiteUrl(mod.site.url);
  return html
    .replace("<!--project-head-->", mod.renderProjectHead(project, siteUrl))
    .replace("<!--project-body-->", mod.renderProjectDetail(project));
}

/** Genera una página estática por proyecto: /proyectos/<slug>/index.html */
function projectPages(): Plugin {
  let config: ResolvedConfig;

  return {
    name: "project-pages",
    configResolved(resolved) {
      config = resolved;
    },

    // Open Graph de la home.
    transformIndexHtml(_html, ctx) {
      if (resolve(ctx.filename) !== resolve(config.root, "index.html")) return;
      const { site } = render;
      const siteUrl = resolveSiteUrl(site.url);
      const title = `${site.name} · ${site.role}`;
      const description =
        "Diseño y despliego agentes de IA y sistemas de automatización para operaciones de negocio. Proyectos, stack y contacto.";
      const meta = (property: string, content: string) => ({
        tag: "meta",
        attrs: { property, content },
        injectTo: "head" as const,
      });
      return [
        ...(siteUrl ? [{ tag: "link", attrs: { rel: "canonical", href: `${siteUrl}/` }, injectTo: "head" as const }] : []),
        meta("og:type", "website"),
        meta("og:locale", "es_AR"),
        meta("og:title", title),
        meta("og:description", description),
        meta("og:url", `${siteUrl}/`),
        meta("og:image", `${siteUrl}${site.defaultOgImage}`),
        meta("og:image:width", "1200"),
        meta("og:image:height", "630"),
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" }, injectTo: "head" as const },
      ];
    },

    // Dev: sirve /proyectos/<slug>/ desde el template, con datos frescos en cada request.
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^\/proyectos\/([\w-]+)\/?(?:[?#].*)?$/);
        if (!match) return next();
        try {
          const mod = (await server.ssrLoadModule("/src/project-render.ts")) as RenderModule;
          const template = readFileSync(resolve(config.root, TEMPLATE), "utf-8");
          const filled = fillTemplate(template, mod, match[1]);
          if (!filled) return next();
          const html = await server.transformIndexHtml(req.url!, filled);
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(html);
        } catch (err) {
          next(err);
        }
      });
    },

    // Build: el template sale compilado (con los assets con hash) y se clona por proyecto.
    writeBundle() {
      const mod = render;
      const outDir = resolve(config.root, config.build.outDir);
      const templatePath = resolve(outDir, TEMPLATE);
      const template = readFileSync(templatePath, "utf-8");

      for (const project of mod.projects) {
        const dir = resolve(outDir, "proyectos", project.slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(resolve(dir, "index.html"), fillTemplate(template, mod, project.slug)!);
      }
      rmSync(templatePath);
    },
  };
}

export default defineConfig({
  plugins: [projectPages()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(ROOT, "index.html"),
        proyecto: resolve(ROOT, TEMPLATE),
      },
    },
  },
});
