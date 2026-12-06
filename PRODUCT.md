# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + TypeScript (vanilla, no framework), Three.js for the 3D orb, GSAP + ScrollTrigger for scroll orchestration. Static site, no backend/CMS. Project detail pages (/proyectos/<slug>/) are pre-rendered at build time by a small Vite plugin in vite.config.ts from src/data/projects.ts. Decided in conversation: chosen over React/Next because the site is a single scrolling page with no client-side state complexity.

## Users

Recruiters, hiring managers, and potential clients/collaborators scanning a portfolio to evaluate a solo AI Solutions Engineer's real project experience before reaching out.

## Product Purpose

Personal portfolio for Sebastian, an AI Solutions Engineer who designs and deploys conversational AI agents and business-automation systems. Exists to demonstrate real, shipped work and specialties so a visitor decides to make contact.

## Positioning

Not an agency or company site — strictly personal. Differentiates on demonstrated breadth (agents across messaging, CRM integration, lead gen, multi-tenant containerized deployment, LLM-driven reporting) rather than a single tool or niche.

## Operating Context

Scrolling home: Hero, Sobre mí, Especialidades, Proyectos, Contacto. Plus one static detail page per project (problema, qué construí, rol, stack, demo o capturas, CTA de contacto). Sent in job applications, so many visits come from mobile. No forms beyond a contact link/email. No blog, no CMS.

## Capabilities and Constraints

- No employer or client names in copy. Exception approved by the user (2026-12-06): the product name "Escala".
- Since 2026-12-06 the user wants named stack and integrations (Next.js, Supabase, Claude, GoHighLevel, Kommo, HubSpot, etc.) in project tags and descriptions. Specialties and About copy still describe by category.
- Education is "Licenciatura en Sistemas" (not "Ingeniería") — must be exact.
- Full-time dedication to AI agent development/automation in parallel with studies.
- Project case studies live in src/data/projects.ts (single source; edit there, not in components), described by industry/problem, never by client name. No invented metrics, testimonials or results.

## Brand Commitments

None pre-existing — this is a from-scratch personal brand. No existing logo, palette, or name identity to preserve.

## Evidence on Hand

Real screenshots (WebP 900/1600 in public/proyectos/<slug>/) exist for Escala, Beacon AI CRM (demo data) and Cabañas. The agents project uses HTML chat mockups requested by the user (2026-12-06), always labeled "Simulación" with a caption saying they are not real client conversations — never present simulated material as real. No metrics or testimonials. Open Graph cards (public/og/) are generic branded cards, not product screenshots.

## Product Principles

1. Reads as one individual's real work, never as a templated agency/SaaS landing page.
2. Technical credibility over marketing gloss — precise language about agents, automation, and architecture.
3. The animated companion object (neural orb) is the single most distinctive element and must feel deliberate, not decorative filler.
4. Restraint on color and layout tricks; let the scroll-companion motion be the showcase moment.

## Accessibility & Inclusion

Standard web accessibility: reduced-motion fallback for the orb and scroll animations, sufficient color contrast for the amber-on-near-black palette, keyboard-navigable nav/links.
