export const transition = [
  { year: 2026, hours: 48 },
  { year: 2027, hours: 46 },
  { year: 2028, hours: 44 },
  { year: 2029, hours: 42 },
  { year: 2030, hours: 40 },
];
export const officialSource = "https://dof.gob.mx/nota_detalle_popup.php?codigo=5786537";
export const plans = ["Cuadrilla", "Obra", "Constructora", "Profesional", "Corporativo"].map(
  (name) => ({ name, price: null, workers: null, centers: null, admins: null, entities: null }),
);
export const pages = {
  checador: {
    title: "Checador Acerca",
    eyebrow: "EL TRABAJO REAL, CONECTADO",
    headline: "Tu equipo se mueve. Tu información también.",
    description:
      "Una próxima solución para organizar trabajadores, centros y jornadas, sin depender de un reloj instalado en una sola pared.",
    kind: "product",
    points: [
      "Identidad y relaciones laborales organizadas",
      "Marcajes por QR, NFC o terminal · Próximamente",
      "Jornadas revisables por empresa y trabajador · Prototipo",
    ],
  },
  constructoras: {
    title: "Checador para constructoras",
    eyebrow: "DE UNA OBRA A OTRA",
    headline: "Muchas obras. Un mismo control.",
    description:
      "Obras temporales, cuadrillas móviles y residentes: la próxima generación de asistencia está pensada para la realidad de la construcción.",
    kind: "construction",
    points: [
      "Centros permanentes y temporales",
      "Traslados entre obras sin cerrar automáticamente la jornada",
      "Terminal portátil y captura asistida · Próximamente",
      "Offline autorizado y previamente preparado · Prototipo",
    ],
  },
  restaurantes: {
    title: "Checador para restaurantes",
    eyebrow: "DEL PRIMER TURNO A LA ÚLTIMA MESA",
    headline: "Un equipo organizado. Una mejor experiencia.",
    description:
      "Conecta la operación de tu equipo con menú digital, fidelización, micrositios y reseñas. Sin sustituir obligatoriamente tu punto de venta.",
    kind: "restaurant",
    points: [
      "Turnos y descansos · Checador en desarrollo",
      "Un menú que acompaña cada mesa",
      "Fidelización para que tus clientes regresen",
      "Presencia digital y reseñas en una plataforma modular",
    ],
  },
  "oficinas-y-comercios": {
    title: "Checador para oficinas y comercios",
    eyebrow: "LA OPERACIÓN, EN ORDEN",
    headline: "Menos información dispersa. Más claridad para tu equipo.",
    description:
      "Organiza horarios, descansos e incidencias y proyecta una administración más sencilla de tus centros de trabajo.",
    kind: "office",
    points: [
      "Personas y centros en un mismo lugar",
      "Descansos y jornadas incompletas · Prototipo",
      "Reportes revisables · Próximamente",
    ],
  },
  "reforma-laboral": {
    title: "Reforma laboral y registro electrónico",
    eyebrow: "CONTEXTO LABORAL · MÉXICO",
    headline: "La jornada está cambiando. La información importa.",
    description:
      "Una lectura clara del calendario de transición y de la obligación de registrar electrónicamente el inicio y la finalización de las jornadas.",
    kind: "legal",
    points: [
      "Decreto con entrada en vigor el 1 de mayo de 2026",
      "Reducción gradual de la jornada ordinaria máxima semanal",
      "Disposiciones generales previstas para el 1 de enero de 2027",
    ],
  },
  soluciones: {
    title: "Soluciones de Acerca",
    eyebrow: "UNA PLATAFORMA, MUCHAS CONEXIONES",
    headline: "Organiza tu equipo. Conecta tu negocio.",
    description:
      "Desde que te encuentran hasta que regresan: herramientas modulares para acompañar las distintas etapas de tu negocio.",
    kind: "ecosystem",
    points: [
      "Adquisición: presencia digital y reseñas",
      "Conversión: menú digital y agenda",
      "Retención: fidelización",
      "Operación: Checador Acerca en desarrollo",
    ],
  },
  "menu-digital": {
    title: "Menú digital",
    eyebrow: "CONVERSIÓN",
    headline: "Tu menú. Siempre a la mesa.",
    description:
      "Una experiencia clara para descubrir platillos, categorías y propuestas de temporada desde un código QR.",
    kind: "menu",
    points: [
      "Categorías fáciles de explorar",
      "Presentación visual de platillos",
      "Código digital independiente del display físico",
    ],
  },
  fidelizacion: {
    title: "Fidelización",
    eyebrow: "RETENCIÓN",
    headline: "Que una buena visita sea la primera de muchas.",
    description:
      "Una propuesta de recompensas que conecta las visitas de tus clientes con motivos para volver.",
    kind: "loyalty",
    points: [
      "Una experiencia de visitas y recompensas",
      "Programas adaptados a cada negocio",
      "Tarjetas digitales y soportes físicos diferenciados",
    ],
  },
  agenda: {
    title: "Agenda",
    eyebrow: "CONVERSIÓN",
    headline: "Más citas en orden. Más tiempo para atender.",
    description:
      "Una propuesta para barberías, consultorios y profesionales que necesitan conectar disponibilidad y atención.",
    kind: "agenda",
    points: [
      "Servicios presentados con claridad",
      "Disponibilidad fácil de consultar",
      "Una experiencia de reserva sin pagos reales en este prototipo",
    ],
  },
  micrositios: {
    title: "Micrositios",
    eyebrow: "ADQUISICIÓN",
    headline: "Tu negocio merece un lugar propio.",
    description:
      "Reúne lo esencial de tu negocio en una presencia digital clara y fácil de compartir.",
    kind: "solution",
    points: [
      "Identidad y oferta del negocio",
      "Información de contacto y ubicación",
      "Conexiones con otras herramientas de Acerca",
    ],
  },
  "fichas-de-producto": {
    title: "Fichas de producto",
    eyebrow: "ADQUISICIÓN",
    headline: "Cada producto tiene algo que contar.",
    description:
      "Presenta imágenes, características y detalles de tus productos en una experiencia digital enfocada.",
    kind: "solution",
    points: [
      "Información organizada y legible",
      "Imágenes y características en contexto",
      "Una ficha fácil de compartir",
    ],
  },
  "smart-links": {
    title: "Smart Links",
    eyebrow: "ADQUISICIÓN",
    headline: "Un enlace. Todas las formas de conectar.",
    description:
      "Agrupa los destinos importantes de tu negocio para acompañar a cada visitante a su siguiente paso.",
    kind: "links",
    points: [
      "Enlaces importantes en un mismo lugar",
      "Identidad coherente con tu negocio",
      "Acceso desde códigos QR y canales digitales",
    ],
  },
  "resenas-nfc-qr": {
    title: "Reseñas NFC y QR",
    eyebrow: "ADQUISICIÓN",
    headline: "Una buena experiencia merece ser compartida.",
    description:
      "Acerca el acceso a tus reseñas mediante códigos QR y soportes NFC, sin inventar ni automatizar opiniones.",
    kind: "reviews",
    points: [
      "El cliente decide qué experiencia compartir",
      "QR digitales y tarjetas físicas diferenciadas",
      "Un punto de contacto después de la visita",
    ],
  },
  planes: {
    title: "Planes y precios",
    eyebrow: "CRECE A TU RITMO",
    headline: "La configuración que tu negocio necesita.",
    description:
      "Estamos investigando el modelo comercial de Checador Acerca. Conoce las configuraciones propuestas, sin precios ni límites definitivos.",
    kind: "plans",
    points: [],
  },
  demostraciones: {
    title: "Demostraciones",
    eyebrow: "PRUÉBALO, SIN DATOS REALES",
    headline: "Así podría verse tu próxima jornada.",
    description:
      "Explora un prototipo de marcajes, descansos, sincronización y reportes. Todas las personas y registros son ficticios.",
    kind: "demo",
    points: [],
  },
  "preguntas-frecuentes": {
    title: "Preguntas frecuentes",
    eyebrow: "HABLEMOS CON CLARIDAD",
    headline: "Las preguntas importantes, sin letra pequeña.",
    description:
      "Qué está en desarrollo, qué está previsto y qué necesitas saber antes de preparar tu operación.",
    kind: "faq",
    points: [],
  },
  nosotros: {
    title: "Nosotros",
    eyebrow: "TECNOLOGÍA MEXICANA, TRABAJO REAL",
    headline: "Acercamos lo digital a lo cotidiano.",
    description:
      "ACERCA conecta negocios, personas y espacios físicos con herramientas que acompañan la operación y la relación con los clientes.",
    kind: "about",
    points: [
      "Una plataforma SaaS mexicana modular",
      "Herramientas para negocios de diferentes sectores",
      "Checador Acerca: nuestro próximo paso estratégico",
    ],
  },
  contacto: {
    title: "Contacto",
    eyebrow: "CONVERSEMOS",
    headline: "El siguiente paso empieza con tu negocio.",
    description:
      "Cuéntanos qué necesitas organizar. Este formulario es una demostración y no envía información a un servidor.",
    kind: "contact",
    points: [],
  },
} as const;
export type PageKey = keyof typeof pages;
export const solutionKeys: PageKey[] = [
  "menu-digital",
  "fidelizacion",
  "agenda",
  "micrositios",
  "fichas-de-producto",
  "smart-links",
  "resenas-nfc-qr",
];
export const navigation: { label: string; items: PageKey[] }[] = [
  { label: "Soluciones", items: ["soluciones", ...solutionKeys] },
  { label: "Sectores", items: ["constructoras", "restaurantes", "oficinas-y-comercios"] },
  {
    label: "Recursos",
    items: ["reforma-laboral", "demostraciones", "preguntas-frecuentes", "nosotros", "contacto"],
  },
];
export const faqs = [
  [
    "¿Necesito comprar un reloj checador?",
    "La propuesta contempla registros desde teléfono, QR, NFC o terminal. Las modalidades de marcaje aún están en desarrollo; los soportes físicos y códigos digitales son conceptos comerciales diferentes.",
  ],
  [
    "¿Puedo utilizar mi teléfono?",
    "Sí, el prototipo contempla identificar al trabajador y vincular su navegador previamente. No implica una aplicación nativa publicada.",
  ],
  [
    "¿Qué pasa si no hay Internet?",
    "El modo offline es una capacidad prevista, no disponible comercialmente. Requiere preparar previamente el dispositivo y autorización de la empresa. Un comprobante local no es un registro recibido por el servidor.",
  ],
  [
    "¿Puedo administrar varias obras?",
    "La propuesta incluye centros permanentes y temporales, y traslados entre obras sin cerrar automáticamente la jornada.",
  ],
  [
    "¿Qué ocurre si un trabajador no tiene correo?",
    "La incorporación sin correo y la captura asistida están contempladas en la propuesta; su disponibilidad comercial deberá confirmarse.",
  ],
  [
    "¿Cómo se registran los descansos?",
    "El prototipo distingue el inicio y la finalización del descanso. Estas acciones se muestran con datos ficticios.",
  ],
  [
    "¿Qué sucede si alguien olvida registrar su salida?",
    "Se contempla señalar la jornada incompleta y documentar una corrección con motivo, responsable e historial, sin borrar el marcaje original.",
  ],
  [
    "¿Los trabajadores podrán consultar sus reportes?",
    "Se prevé consulta, revisión y manifestaciones independientes del trabajador y del empleador. Los reportes definitivos están en desarrollo.",
  ],
  [
    "¿Checador Acerca garantiza el cumplimiento legal?",
    "No. La propuesta busca facilitar la organización y el registro; no está certificada ni avalada por la STPS y no garantiza cumplimiento legal ni evitar multas. Consulta la normativa vigente y asesoría especializada.",
  ],
  [
    "¿Cuándo estará disponible?",
    "Checador Acerca está en desarrollo y no tiene una fecha de lanzamiento comercial confirmada. Tampoco se han aprobado tarifas ni límites definitivos.",
  ],
];
export function pageHead(key: PageKey) {
  const p = pages[key];
  return {
    meta: [
      { title: `${p.title} | ACERCA` },
      { name: "description", content: p.description },
      { property: "og:title", content: `${p.title} | ACERCA` },
      { property: "og:description", content: p.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
