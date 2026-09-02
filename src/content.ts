export const about = {
  lead: "No hago demos. Hago sistemas que se quedan corriendo.",
  body: [
    "Empecé por curiosidad, automatizando tareas repetitivas de mi propia rutina, y terminó siendo a lo que le dedico la mayor parte del tiempo. Hoy combino eso con la carrera: curso la Licenciatura en Sistemas mientras trabajo full-time diseñando agentes de IA y automatización para negocios reales.",
  ],
  quote: "Me importa más que un agente siga funcionando a las tres de la mañana sin que nadie lo esté mirando, que que se vea bien en una demo.",
  chips: ["Full-time en IA", "Lic. en Sistemas (en curso)", "Despliegue en contenedores propios"],
};

export const specialties: { title: string; span?: 1 | 2 }[] = [
  { title: "Agentes conversacionales para atención, ventas y soporte sobre canales de mensajería", span: 2 },
  { title: "Integración de agentes con sistemas de gestión de clientes" },
  { title: "Automatización de workflows de negocio" },
  { title: "Arquitectura multi-tenant en contenedores, sobre servidores propios" },
  { title: "Modelos de lenguaje como motor de razonamiento" },
  { title: "Prospección y generación automatizada de leads" },
  { title: "Reporting y dashboards generados con IA" },
];

export interface Project {
  title: string;
  description: string;
  tag: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Prospección automatizada por nicho y ubicación",
    description:
      "Scraper de mapas segmentado por nicho y zona, combinado con outreach por email conducido por un agente conversacional. Incluye panel web para configurar campañas y ver leads en tiempo real.",
    tag: "Generación de demanda",
    featured: true,
  },
  {
    title: "Acompañamiento en procesos de selección",
    description:
      "Agente conversacional integrado a un sistema de gestión de clientes para reclutamiento internacional: acompaña a cada candidato durante toda la postulación para reducir el abandono, más un segundo agente de atención en redes sociales.",
    tag: "Recursos humanos",
  },
  {
    title: "Onboarding automático de clientes nuevos",
    description:
      "Al cerrarse un cliente nuevo, se crean solos el proyecto, las tareas y la documentación inicial. Sin pasos manuales.",
    tag: "Operaciones de servicios",
  },
  {
    title: "Filtrado inteligente mayorista/minorista",
    description:
      "Agente que clasifica leads entrantes por tipo de comprador y deriva al equipo comercial solo los calificados, con un dashboard de conversaciones para seguimiento.",
    tag: "Indumentaria",
  },
  {
    title: "Agentes de ventas y atención por mensajería",
    description:
      "Para PyMEs de salud, energía y educación: manejan historial conversacional completo y derivan a un humano según reglas propias de cada rubro.",
    tag: "PyMEs multi-rubro",
  },
  {
    title: "Reporting comercial con IA",
    description:
      "Transforma datos crudos de ventas del sector inmobiliario en informes de nivel directivo, con métricas derivadas y proyecciones automáticas.",
    tag: "Inmobiliario",
    featured: true,
  },
];
