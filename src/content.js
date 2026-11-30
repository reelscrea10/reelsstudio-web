// ============================================================
// CONTENIDO EDITABLE — REELS STUDIO
// Cambia textos, imágenes, servicios, portafolio y datos de
// contacto desde este único archivo. No hace falta tocar los
// componentes.
// ============================================================

export const SITE = {
  nombre: "Reels Studio",
  claim: "Tu marca, en movimiento.",
  descripcion:
    "Estudio creativo de marketing digital y producción audiovisual para emprendedores, pymes y marcas que están creciendo.",
  email: "reels.crea10@gmail.com",
  telefono: "+503 7355 9118",
  whatsapp: "50373559118", // ← solo dígitos con código de país
  whatsappMensaje:
    "Hola Reels Studio, quiero cotizar un proyecto para mi marca.",
  ubicacion: "San Salvador, El Salvador",
  disponibilidad: "Disponibles para nuevos proyectos",
  instagram: "https://www.instagram.com/reels__studio10/",
  tiktok: "https://www.tiktok.com/@reels_studio10",
  instagramUsuario: "@reels_studio10",
  tiktokUsuario: "@reels_studio10",
};

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Estudio", href: "#estudio" },
  { label: "Trabajo", href: "#trabajo" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
];

export const HERO = {
  eyebrow: "Estudio creativo — San Salvador, El Salvador",
  lineas: ["TU MARCA,", "EN", "MOVIMIENTO."],
  parrafo:
    "Marketing digital y producción audiovisual hechos con criterio para marcas que quieren crecer en serio.",
  ctaPrimario: { label: "Iniciemos tu proyecto", href: "#contacto" },
  ctaSecundario: { label: "Ver trabajos", href: "#trabajo" },
  imagen:
    "https://images.unsplash.com/photo-1664817559603-3831ba34c112?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHw0fHxjcmVhdGl2ZSUyMGFnZW5jeSUyMHBvcnRmb2xpbyUyMHBob3RvZ3JhcGh5fGVufDB8fHx8MTc5NTg5NjY0NHww&ixlib=rb-4.1.0&q=85",
};

export const MARQUEE_ITEMS = [
  "Producción audiovisual",
  "Marketing digital",
  "Fotografía",
  "Redes sociales",
  "Diseño gráfico",
  "Cobertura de eventos",
];

export const SERVICIOS = [
  {
    numero: "01",
    titulo: "Gestión de redes sociales",
    descripcion:
      "Estrategia, contenido y comunidad para que tu marca hable todos los días con voz propia.",
    icono: "share",
  },
  {
    numero: "02",
    titulo: "Cobertura de eventos",
    descripcion:
      "Foto y video que capturan la energía de tu evento: en vivo para redes, y para siempre en archivo.",
    icono: "clapperboard",
  },
  {
    numero: "03",
    titulo: "Fotografía de producto",
    descripcion:
      "Imágenes con dirección de arte que hacen que tu producto se vea tan bien como es.",
    icono: "camera",
  },
  {
    numero: "04",
    titulo: "Sesiones fotográficas",
    descripcion:
      "Retratos, lifestyle y campañas con dirección creativa de principio a fin.",
    icono: "aperture",
  },
  {
    numero: "05",
    titulo: "Marketing digital",
    descripcion:
      "Campañas y pauta pensadas para crecer y vender, no solo para aparecer.",
    icono: "trending",
  },
  {
    numero: "06",
    titulo: "Diseño gráfico",
    descripcion:
      "Identidad visual y piezas gráficas con carácter: tu marca reconocible en cualquier formato.",
    icono: "pentool",
  },
];

export const ESTUDIO = {
  tituloA: "Un estudio joven,",
  tituloB: "con hambre de crear.",
  parrafos: [
    "Nacimos en San Salvador con una convicción simple: las marcas que están creciendo merecen contenido bien pensado.",
    "Somos un equipo pequeño a propósito. Cada proyecto lo trabajamos de cerca, con oficio artesanal y obsesión por el detalle: desde la primera idea hasta la última exportación.",
  ],
  principios: [
    { titulo: "Cercanía", texto: "Trato directo con quienes crean tu contenido." },
    { titulo: "Oficio", texto: "Técnica, luz y composición cuidadas en cada entrega." },
    { titulo: "Movimiento", texto: "Contenido pensado para vivir —y rendir— en redes." },
  ],
  imagen:
    "https://images.unsplash.com/photo-1545242640-7c9e9cc07d23?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwyfHxwcm9kdWN0JTIwcGhvdG9ncmFwaHklMjBzdHVkaW8lMjBsaWdodGluZ3xlbnwwfHx8fDE3OTU4OTY2NDR8MA&ixlib=rb-4.1.0&q=85",
};

export const PORTAFOLIO = {
  titulo: "Trabajo seleccionado",
  nota: "Proyectos reales producidos por Reels Studio. Cada pieza se reemplaza fácilmente con trabajo nuevo.",
  items: [
    {
      titulo: "TOTO TYRES",
      categoria: "Gestión de redes · Contenido de alto impacto",
      tipo: "video",
      video:
        "https://customer-assets-gfyr7b9c.emergentagent.net/job_reelsstudio-web--8o4852k6/artifacts/c537a60aec809089_reel_toto_tyres.mp4",
    },
    {
      titulo: "VESTIRTE",
      categoria: "Gestión de redes · Contenido de alto impacto",
      tipo: "video",
      video:
        "https://customer-assets-gfyr7b9c.emergentagent.net/job_reelsstudio-web--8o4852k6/artifacts/1c9a5ef0b42b0e5d_reel_vestirte.mp4",
    },
    {
      titulo: "DR.PC+",
      categoria: "Gestión de redes · Contenido de alto impacto",
      tipo: "video",
      video:
        "https://customer-assets-gfyr7b9c.emergentagent.net/job_reelsstudio-web--8o4852k6/artifacts/582d2f2c09db2d5c_reel_dr.pc.mp4",
    },
    {
      titulo: "UNIVERSIDAD ZAMORANO",
      categoria: "Cobertura de evento y Fotografía",
      tipo: "video",
      video:
        "https://customer-assets-gfyr7b9c.emergentagent.net/job_reelsstudio-web--8o4852k6/artifacts/be09585d5ccea514_reel_zamorano.mp4",
    },
  ],
};

export const PROCESO = {
  titulo: "Nuestro enfoque",
  pasos: [
    {
      numero: "01",
      titulo: "Escuchar",
      texto:
        "Todo empieza entendiendo tu marca, tu gente y tus metas. Sin plantillas: primero la conversación.",
    },
    {
      numero: "02",
      titulo: "Conceptualizar",
      texto:
        "Convertimos lo que aprendimos en una idea clara y un plan concreto: qué hacemos, dónde y para qué.",
    },
    {
      numero: "03",
      titulo: "Producir",
      texto:
        "Cámaras, luces y diseño. Creamos el contenido con cuidado artesanal y dirección de arte.",
    },
    {
      numero: "04",
      titulo: "Impulsar",
      texto:
        "Publicamos, medimos y ajustamos. El contenido no se entrega y muere: trabaja para tu marca.",
    },
  ],
};

export const CONTACTO = {
  titulo: "Hablemos.",
  parrafo:
    "Cuéntanos qué quieres crear. Respondemos en menos de 24 horas hábiles con una propuesta clara y sin compromiso.",
  serviciosOpciones: [
    "Gestión de redes sociales",
    "Cobertura de eventos",
    "Fotografía de producto",
    "Sesión fotográfica",
    "Marketing digital",
    "Diseño gráfico",
    "Otro / aún no lo sé",
  ],
};
