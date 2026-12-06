// Fuente única de los proyectos del portfolio.
// Para agregar o editar un proyecto, tocá solo este archivo: la card de la home
// y la página /proyectos/<slug>/ se generan a partir de acá.
// El orden del array es el orden en que aparecen.

export const site = {
  name: "Sebastián Deya",
  role: "AI Solutions Engineer",
  email: "sebastiandeya88@gmail.com",
  // Dominio público, sin barra final (ej: "https://sebastiandeya.com").
  // Si queda vacío, en Vercel se usa automáticamente el dominio de producción.
  url: "",
  defaultOgImage: "/og/home.png",
};

export interface ProjectLink {
  label: string;
  href: string;
  /** Aclaración corta que se muestra junto al link (ej: "requiere login"). */
  note?: string;
}

export interface ProjectImage {
  /** Ruta dentro de /public, sin extensión de tamaño: se esperan <src>-900.webp y <src>-1600.webp. */
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ChatMessage {
  from: "user" | "agent" | "event";
  text: string;
}

export interface SubProject {
  title: string;
  description: string;
  tags?: string[];
  demo?: ProjectLink;
  /** Conversación de ejemplo. Se muestra siempre rotulada como simulada. */
  chat?: { channel: string; messages: ChatMessage[] };
}

export interface Project {
  slug: string;
  title: string;
  /** Rubro, se muestra como etiqueta arriba del título. */
  sector: string;
  /** Resumen de 1–2 líneas para la card de la home. */
  summary: string;
  problem: string[];
  /** Párrafo introductorio de "Qué construí". */
  solution: string;
  features: string[];
  /** Bloque opcional con más contexto técnico o de producto. */
  extra?: { title: string; paragraphs: string[] };
  subprojects?: SubProject[];
  stack: string[];
  role: string;
  demo?: ProjectLink;
  /** Texto a mostrar cuando no hay demo pública. */
  noDemoNote?: string;
  images?: ProjectImage[];
  /** Ocupa el ancho completo en la grilla de la home (desktop). */
  wide?: boolean;
  seo: { title: string; description: string; ogImage?: string };
}

export const projects: Project[] = [
  {
    slug: "beacon-ai-crm",
    title: "Beacon AI CRM",
    sector: "Inmobiliaria · Loteo",
    summary:
      "CRM para el lanzamiento de un loteo: reúne la información de cada consulta, la deriva sola al vendedor que corresponde y evita que un lote se reserve dos veces.",
    problem: [
      "Una inmobiliaria lanza un desarrollo de terrenos y las consultas tienen que repartirse entre varios vendedores.",
      "Necesitaba ordenar esos leads, saber en qué etapa está cada uno, que ninguno quede sin atender y controlar qué lotes siguen disponibles mientras varios vendedores trabajan al mismo tiempo.",
    ],
    solution:
      "Un CRM a medida con dos niveles de acceso, donde las reglas importantes (quién ve qué, reservas y reasignaciones) se resuelven en la base de datos y no en el navegador.",
    features: [
      "Derivación automática: reúne la información del interesado y asigna el lead al vendedor que corresponde, sin intervención manual.",
      "Vista por vendedor: cada uno ve únicamente sus leads. Vista de administrador con todos los leads y vendedores, y asignación masiva.",
      "Pipeline por etapas, con días en cada etapa, temperatura del lead (caliente, tibio, frío), fuente de origen y etiquetas.",
      "Reserva de lotes sin doble reserva.",
      "Reasignación automática cuando un lead no se atiende a tiempo.",
      "Actualización en tiempo real: los cambios se ven sin recargar.",
      "Bandeja de chats, tareas y una vista \"Mi día\" para cada vendedor.",
      "Dashboard comercial: embudo de conversión por etapa, tiempo hasta la primera respuesta, leads sin contacto, evolución semanal, leads por fuente y motivos de pérdida.",
      "Preparado para sumar un agente de IA que responda consultas y reparta leads según la carga de cada vendedor.",
    ],
    extra: {
      title: "Cómo está armado",
      paragraphs: [
        "Next.js en Vercel para la interfaz. Supabase como backend: Auth para los usuarios, Row Level Security para aislar los datos de cada vendedor, Realtime para las actualizaciones en vivo, funciones Postgres para las operaciones sensibles y pg_cron para los procesos programados.",
      ],
    },
    stack: ["Next.js", "Supabase", "PostgreSQL", "Row Level Security", "Realtime", "pg_cron", "Vercel"],
    role: "Diseño y desarrollo completo: modelo de datos, reglas de acceso, lógica de reservas y reasignación, interfaz y despliegue.",
    demo: {
      label: "Ver demo",
      href: "https://crm-loteo.vercel.app/",
      note: "Tiene login: escribime y te paso un usuario de prueba.",
    },
    images: [
      {
        src: "/proyectos/beacon-ai-crm/leads",
        alt: "Listado de leads de Beacon AI CRM con etapa, temperatura, valor, fuente y vendedor asignado, filtros y asignación masiva.",
        caption: "Leads: filtros por etapa, temperatura y vendedor, y asignación masiva desde la vista de administrador. Datos de prueba.",
        width: 1600,
        height: 853,
      },
      {
        src: "/proyectos/beacon-ai-crm/pipeline",
        alt: "Pipeline de Beacon AI CRM en columnas por etapa, con días en la etapa y vendedor de cada lead.",
        caption: "Pipeline por etapas con días en cada etapa y alertas de chats nuevos. Datos de prueba.",
        width: 1600,
        height: 856,
      },
      {
        src: "/proyectos/beacon-ai-crm/dashboard",
        alt: "Dashboard de Beacon AI CRM con indicadores comerciales, embudo de conversión y evolución semanal de leads nuevos.",
        caption: "Dashboard comercial: embudo de conversión, primera respuesta y evolución semanal. Datos de prueba.",
        width: 1600,
        height: 857,
      },
    ],
    wide: true,
    seo: {
      title: "Beacon AI CRM: asignación inteligente de leads para un loteo",
      description:
        "CRM para una inmobiliaria: deriva cada consulta al vendedor que corresponde, vistas por vendedor y administrador, pipeline, reserva de lotes sin doble reserva y dashboard. Next.js + Supabase.",
      ogImage: "/og/beacon-ai-crm.png",
    },
  },
  {
    slug: "escala",
    title: "Escala: SaaS para una mentoría de e-commerce",
    sector: "E-commerce · Educación",
    summary:
      "Plataforma para los alumnos de una mentoría de e-commerce. Arrancó por un estudio que crea y edita anuncios en video con IA, sin que el alumno sepa editar.",
    problem: [
      "Los alumnos de una empresa de mentorías de e-commerce necesitan contenido en video para vender en sus tiendas, pero la mayoría no sabe editar.",
    ],
    solution:
      "Una plataforma SaaS por módulos. El primero fue el de mayor valor para el alumno: creación y edición de videos con IA, con un sistema de créditos que cobra cada uso con margen.",
    features: [
      "A partir de un video de referencia, replica el formato con el producto del alumno.",
      "Proceso por etapas: análisis de escenas y cámara, guion en español rioplatense, elección de persona y voz, escenas con el producto, piloto de voz y sincronización de labios, y video final con subtítulos y música.",
      "Editor con timeline por pistas (escenas, voz, subtítulos y música) y guion editable escena por escena.",
      "Agente creativo para pedir cambios en lenguaje natural: un hook más agresivo, un tono más natural, un cierre con envío gratis.",
      "Worker en Python que procesa las generaciones contra las APIs de video de fal.ai.",
      "Sistema de créditos: cada generación descuenta créditos con un margen sobre el costo de uso.",
    ],
    extra: {
      title: "La plataforma",
      paragraphs: [
        "Escala está organizada en tres áreas. Workspace: alumnos, ventas, finanzas, métricas e inventario. Growth: anuncios, creatividades, imágenes, optimizaciones, productos ganadores y competencia. Academia: cursos, módulos y contenidos.",
        "Finanzas incluye calculadoras encadenadas de costeo y break even, rentabilidad diaria, caja y reparto, y reposición de stock. Métricas cruza la facturación de la tienda con el gasto en publicidad.",
      ],
    },
    stack: ["Next.js", "Python", "fal.ai", "IA generativa de video"],
    role: "Desarrollo de la plataforma: arquitectura, estudio de video con IA, worker de procesamiento y sistema de créditos.",
    noDemoNote: "Plataforma privada para alumnos: no tiene demo pública. Abajo hay capturas.",
    images: [
      {
        src: "/proyectos/escala/estudio-video",
        alt: "Estudio de video con IA de Escala: timeline con pistas de escenas, voz, subtítulos y música, guion editable y panel del agente creativo.",
        caption: "Estudio de video: timeline por pistas, guion por escena y agente creativo con las etapas de procesamiento.",
        width: 1600,
        height: 847,
      },
      {
        src: "/proyectos/escala/metricas",
        alt: "Módulo de métricas de Escala: gráfico de ventas y gasto en publicidad de los últimos 12 meses.",
        caption: "Métricas: ventas de la tienda y gasto en publicidad por período.",
        width: 1600,
        height: 846,
      },
      {
        src: "/proyectos/escala/finanzas",
        alt: "Módulo de finanzas de Escala: guía paso a paso y calculadora de costeo y break even con varias ofertas.",
        caption: "Finanzas: calculadora de costeo y break even por oferta, con guía paso a paso.",
        width: 1600,
        height: 842,
      },
    ],
    seo: {
      title: "Escala: SaaS con estudio de video con IA para una mentoría de e-commerce",
      description:
        "Plataforma SaaS para alumnos de e-commerce: estudio de anuncios en video con IA, editor por timeline, agente creativo y sistema de créditos. Next.js, Python y fal.ai.",
      ogImage: "/og/escala.png",
    },
  },
  {
    slug: "cabanas",
    title: "Plataforma de administración de cabañas",
    sector: "Turismo · Alojamiento",
    summary:
      "Reservas, ingresos, gastos, ocupación e inversiones de un complejo de cabañas en un solo lugar, con la rentabilidad de cada unidad mes a mes.",
    problem: [
      "Un complejo de cabañas necesita controlar las reservas y la facturación de cada unidad, y saber cuánto rinde cada cabaña a lo largo de las temporadas.",
    ],
    solution:
      "Una plataforma de administración que centraliza la operación del complejo y la cruza con sus números, filtrable por año y por cabaña.",
    features: [
      "Resumen anual: ingresos, egresos, saldo neto y margen, noches vendidas, precio promedio por noche, ocupación por cabaña y pendiente de cobro.",
      "Ingresos por mes y por cabaña. Las reservas que toman varias cabañas se reparten en partes iguales.",
      "Comparación mes a mes contra años anteriores, para ver si una temporada viene mejor que la anterior.",
      "Egresos fijos y variables, carga de los gastos fijos del mes con un clic y gasto acumulado contra el año anterior.",
      "Gasto por categoría, para ver en qué se va la plata.",
      "Calendario de reservas, registro de huéspedes e inversiones.",
    ],
    // TODO: completar el stack (se muestra como tags).
    stack: [],
    role: "Diseño y desarrollo de la plataforma.",
    noDemoNote: "Herramienta interna del complejo: el acceso es privado. Abajo hay capturas.",
    images: [
      {
        src: "/proyectos/cabanas/resumen",
        alt: "Resumen anual de la plataforma de cabañas: ingresos, egresos, saldo neto, noches vendidas, ocupación y gráficos de ingresos por mes y por cabaña.",
        caption: "Resumen anual: indicadores del año e ingresos por mes y por cabaña.",
        width: 1600,
        height: 857,
      },
      {
        src: "/proyectos/cabanas/egresos",
        alt: "Sección de egresos de la plataforma de cabañas: gastos fijos y variables, gasto acumulado contra el año anterior y gasto por categoría.",
        caption: "Egresos: fijos y variables, acumulado contra el año anterior y gasto por categoría.",
        width: 1600,
        height: 866,
      },
    ],
    seo: {
      title: "Plataforma de administración de cabañas",
      description:
        "Plataforma para un complejo de cabañas: reservas, ingresos y egresos, ocupación por unidad, comparación entre temporadas y rentabilidad por cabaña.",
      ogImage: "/og/cabanas.png",
    },
  },
  {
    slug: "agentes-ia",
    title: "Agentes de IA conversacionales",
    sector: "Ventas y atención · Varios rubros",
    summary:
      "Agentes de ventas y atención para distintos rubros sobre una misma arquitectura: un contenedor por cliente, historial por conversación e integración con el CRM de cada uno.",
    problem: [
      "Negocios de rubros muy distintos reciben consultas por WhatsApp, Instagram, Messenger y mail. Hay que responderlas rápido, calificarlas y pasarlas al equipo comercial, y cada negocio trabaja con su propio CRM.",
    ],
    solution:
      "Una arquitectura común que se adapta a cada cliente, en lugar de un desarrollo nuevo por proyecto.",
    features: [
      "Agentes en Node.js sobre la API de Anthropic (Claude).",
      "Multi-tenant: un contenedor Docker por cliente, desplegado en VPS.",
      "Historial por conversación.",
      "Prompt caching para bajar costo y latencia en conversaciones largas.",
      "Integración con CRMs: GoHighLevel, Cliengo, Kommo y HubSpot.",
    ],
    subprojects: [
      {
        title: "Ventas para una empresa de energía solar",
        description:
          "Agente por WhatsApp, Instagram y Messenger que califica leads, cotiza según el tipo de instalación y deriva a los vendedores.",
        tags: ["WhatsApp", "Instagram", "Messenger"],
        chat: {
          channel: "WhatsApp",
          messages: [
            { from: "user", text: "Hola, quería saber cuánto sale poner paneles en mi casa." },
            { from: "agent", text: "¡Hola! Te ayudo con eso. ¿La instalación sería para una casa o para un comercio?" },
            { from: "user", text: "Para una casa." },
            {
              from: "agent",
              text: "Perfecto. ¿Cuánto pagás de luz por bimestre, más o menos? Con eso estimo el tamaño del equipo.",
            },
            { from: "user", text: "Unos 90 mil. Y se corta bastante seguido." },
            {
              from: "agent",
              text: "Entonces te conviene un sistema híbrido con baterías, que te cubre durante los cortes. Te paso con un asesor de tu zona para coordinar la visita técnica y la cotización final.",
            },
            { from: "event", text: "Lead calificado · Híbrido con baterías · Asignado a un vendedor" },
          ],
        },
      },
      {
        title: "Pastelería y servicio de lunch",
        description:
          "Agente integrado con GoHighLevel por webhooks. Los precios se leen en vivo desde una Google Sheet que edita el cliente.",
        tags: ["GoHighLevel", "Webhooks", "Google Sheets"],
        demo: { label: "Ver demo", href: "http://2.25.139.127:3005" },
      },
      {
        title: "Cotizador de fletes internacionales",
        description:
          "Para un freight forwarder: cotiza el envío y un agente contacta al prospecto por mail y WhatsApp.",
        tags: ["Email", "WhatsApp"],
        chat: {
          channel: "WhatsApp",
          messages: [
            {
              from: "agent",
              text: "Hola Martín, soy el asistente de cotizaciones. Vi que cotizaste un envío de Shanghái a Buenos Aires: 2 pallets, 850 kg. ¿Seguís evaluando el embarque?",
            },
            { from: "user", text: "Sí, pero necesito que llegue antes de fin de mes." },
            {
              from: "agent",
              text: "Entendido. Para esa fecha conviene la opción aérea. ¿Tenés la factura proforma para ajustar la cotización?",
            },
            { from: "user", text: "Sí, te la mando por mail." },
            {
              from: "agent",
              text: "Perfecto, respondé al mail que te envié y un ejecutivo te confirma la cotización final.",
            },
            { from: "event", text: "Prospecto respondió · Derivado a un ejecutivo comercial" },
          ],
        },
      },
      {
        title: "Automatización documental para una agencia de marketing",
        description:
          "A partir de las transcripciones de reuniones genera briefs, planes de acción y documentos del cliente en Google Drive.",
        tags: ["Google Drive"],
      },
    ],
    stack: ["Node.js", "Claude API", "Docker", "VPS", "GoHighLevel", "Kommo", "HubSpot", "Cliengo"],
    role: "Arquitectura y desarrollo de los agentes, integración con el CRM de cada cliente y despliegue en VPS.",
    wide: true,
    seo: {
      title: "Agentes de IA conversacionales multi-cliente",
      description:
        "Agentes de ventas y atención por WhatsApp, Instagram, Messenger y mail. Node.js sobre Claude, un contenedor Docker por cliente e integración con GoHighLevel, Kommo, HubSpot y Cliengo.",
      ogImage: "/og/agentes-ia.png",
    },
  },
];
