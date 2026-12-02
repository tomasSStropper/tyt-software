import {
  Backpack,
  Banknote,
  Bike,
  CircleParking,
  Coffee,
  CreditCard,
  Droplets,
  Footprints,
  ShoppingBag,
  ShowerHead,
  Smartphone,
  Sun,
  Utensils,
  Wifi,
  type LucideIcon,
} from 'lucide-react'
import type { PreviewFamily } from '../lib/sitePreview'

export interface PreviewTheme {
  bg: string
  surface: string
  tint: string
  ink: string
  soft: string
  line: string
  accent: string
  heroFrom: string
  heroTo: string
  glow: string
  serif: boolean
}

interface SectionBase {
  id: string
  nav: string
  title: string
  slot: string
}

export type PreviewSection =
  | (SectionBase & { kind: 'cards'; items: string[]; facts: string[]; action: string; hint: string })
  | (SectionBase & { kind: 'menu'; groups: { name: string; rows: string[] }[]; price: string; action: string; hint: string })
  | (SectionBase & { kind: 'steps'; steps: string[] })
  | (SectionBase & { kind: 'chips'; chips: { icon: LucideIcon; label: string }[] })
  | (SectionBase & { kind: 'hours'; rows: string[]; value: string })
  | (SectionBase & { kind: 'map' })
  | (SectionBase & { kind: 'photos'; slots: string[] })
  | (SectionBase & { kind: 'faq'; questions: string[] })

export interface PreviewContent {
  label: string
  theme: PreviewTheme
  phrase: string
  cta: string
  second: string
  secondTarget: string
  sections: PreviewSection[]
}

export const PREVIEW_TEXT = {
  strip: (name: string) => `Demo de referencia hecha por TyT para ${name}. Es genérica: tu sitio final se diseña con vos.`,
  notice: (name: string) => `Esto es una demo genérica de referencia, hecha por TyT para ${name}. No es el sitio del negocio ni el producto final. Sirve para que veás una idea: tu sitio real se diseña con vos.`,
  tag: 'Ejemplo',
  photo: 'Tu foto',
  ctaHint: 'Botón de ejemplo. En tu sitio abre tu WhatsApp con el mensaje ya escrito.',
  mapHint: 'Botón de ejemplo. En tu sitio abre tu ubicación en el mapa.',
  waze: 'Abrir en Waze',
  maps: 'Abrir en Google Maps',
  zone: (zone: string) => `Zona: ${zone}`,
  answer: 'Acá va tu respuesta.',
  footer: 'Acá van tu teléfono, tu correo y tus redes.',
  ownerLabel: 'TyT Software & Solutions',
  ownerTitle: '¿Te gusta?',
  ownerText: 'Lo dejamos con tus fotos, tus precios y tu información real.',
  ownerCall: 'En una llamada de 20 minutos vemos qué lleva tu sitio. Sin compromiso.',
  agenda: 'Agendar una llamada',
  whatsapp: 'Escribirnos por WhatsApp',
  whatsappText: (name: string) => `Hola. Vi la muestra del sitio de ${name} y quiero saber más.`,
  signature: 'Tomás Tropper, TyT Software & Solutions',
  honest:
    'De tu negocio, esta página solo usa el nombre, el rubro y la zona. Todo lo marcado como ejemplo se cambia por tu información.',
  privacy:
    'Esta muestra es privada: solo la ve quien tiene el enlace y no aparece en buscadores. Si preferís que la borremos, respondé ese mensaje de WhatsApp y la borramos.',
  loading: 'Cargando la muestra…',
  missingTitle: 'Esta muestra no está disponible',
  missingText: 'Puede que el enlace esté incompleto o que ya la hayamos borrado.',
  errorTitle: 'No se pudo cargar la muestra',
  errorText: 'Probá de nuevo en un minuto. Si sigue igual, escribinos a tomas@tytsoftware.com.',
  home: 'Ir a tytsoftware.com',
}

const FAQ_SLOT = 'Preguntas de ejemplo. Las respuestas las escribís vos.'
const HOURS_SLOT = 'Acá va tu horario real.'

export const PREVIEWS: Record<PreviewFamily, PreviewContent> = {
  hospedaje: {
    label: 'Hospedaje',
    theme: {
      bg: '#f5f1e8',
      surface: '#ffffff',
      tint: '#e4eee7',
      ink: '#1d2a23',
      soft: '#4c5c53',
      line: '#d9d1bf',
      accent: '#1f5c45',
      heroFrom: '#143a2d',
      heroTo: '#2c7355',
      glow: '#f6c66a',
      serif: true,
    },
    phrase: 'Acá va tu frase de bienvenida: qué hace especial tu lugar.',
    cta: 'Reservá por WhatsApp',
    second: 'Ver habitaciones',
    secondTarget: 'habitaciones',
    sections: [
      {
        kind: 'cards',
        id: 'habitaciones',
        nav: 'Habitaciones',
        title: 'Habitaciones',
        slot: 'Acá van tus habitaciones, con tus fotos y tus precios.',
        items: ['Habitación de ejemplo 1', 'Habitación de ejemplo 2', 'Habitación de ejemplo 3'],
        facts: ['Para cuántas personas', 'Tipo de cama', 'Tu precio por noche'],
        action: 'Consultar disponibilidad',
        hint: 'Botón de ejemplo. En tu sitio abre tu WhatsApp con el nombre de la habitación ya escrito.',
      },
      {
        kind: 'chips',
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Lo que incluye tu estadía',
        slot: 'Ejemplos de lo que puede incluir una estadía. Cambialos por lo tuyo.',
        chips: [
          { icon: Wifi, label: 'Wifi' },
          { icon: CircleParking, label: 'Parqueo' },
          { icon: Coffee, label: 'Desayuno' },
          { icon: ShowerHead, label: 'Agua caliente' },
        ],
      },
      {
        kind: 'photos',
        id: 'fotos',
        nav: 'Fotos',
        title: 'Fotos',
        slot: 'Acá van tus fotos.',
        slots: ['Tu fachada', 'Tus habitaciones', 'Tus áreas comunes', 'Tus alrededores'],
      },
      {
        kind: 'map',
        id: 'llegar',
        nav: 'Cómo llegar',
        title: 'Cómo llegar',
        slot: 'Acá van tus señas y tu mapa.',
      },
      {
        kind: 'hours',
        id: 'recepcion',
        nav: 'Recepción',
        title: 'Horario de recepción',
        slot: HOURS_SLOT,
        rows: ['Entrada', 'Salida', 'Recepción'],
        value: 'Tu horario',
      },
      {
        kind: 'faq',
        id: 'preguntas',
        nav: 'Preguntas',
        title: 'Preguntas frecuentes',
        slot: FAQ_SLOT,
        questions: [
          '¿Cómo hago una reserva?',
          '¿A qué hora es la entrada y la salida?',
          '¿Aceptan mascotas?',
          '¿Tienen parqueo?',
          '¿Qué formas de pago aceptan?',
        ],
      },
    ],
  },
  tours: {
    label: 'Tours',
    theme: {
      bg: '#f1f7f9',
      surface: '#ffffff',
      tint: '#dff0f4',
      ink: '#0e2a38',
      soft: '#48626f',
      line: '#cfe0e6',
      accent: '#0a6a85',
      heroFrom: '#083f55',
      heroTo: '#0e7f94',
      glow: '#ffb454',
      serif: false,
    },
    phrase: 'Acá va tu frase: qué se vive en tus tours.',
    cta: 'Reservá tu tour por WhatsApp',
    second: 'Ver los tours',
    secondTarget: 'tours',
    sections: [
      {
        kind: 'cards',
        id: 'tours',
        nav: 'Tours',
        title: 'Tours',
        slot: 'Acá van tus tours, con tus fotos y tus precios.',
        items: ['Tour de ejemplo 1', 'Tour de ejemplo 2', 'Tour de ejemplo 3'],
        facts: ['Cuánto dura', 'Qué incluye', 'Tu precio por persona'],
        action: 'Reservar este tour',
        hint: 'Botón de ejemplo. En tu sitio abre tu WhatsApp con el nombre del tour ya escrito.',
      },
      {
        kind: 'steps',
        id: 'reservar',
        nav: 'Cómo reservar',
        title: 'Cómo reservar',
        slot: 'Así reservaría una persona en tu sitio. Lo ajustamos a cómo trabajás.',
        steps: [
          'Elegís el tour que te gusta.',
          'Tocás el botón y se abre WhatsApp con el tour ya escrito.',
          'Coordinás la fecha y cuántas personas van.',
        ],
      },
      {
        kind: 'chips',
        id: 'llevar',
        nav: 'Qué llevar',
        title: 'Qué llevar',
        slot: 'Ejemplos de lo que puede llevar quien hace un tour. Cambialos por lo tuyo.',
        chips: [
          { icon: Footprints, label: 'Zapatos cerrados' },
          { icon: Droplets, label: 'Agua' },
          { icon: Sun, label: 'Bloqueador' },
          { icon: Backpack, label: 'Ropa de cambio' },
        ],
      },
      {
        kind: 'map',
        id: 'encuentro',
        nav: 'Punto de encuentro',
        title: 'Punto de encuentro',
        slot: 'Acá va tu punto de encuentro y tu mapa.',
      },
      {
        kind: 'hours',
        id: 'salidas',
        nav: 'Salidas',
        title: 'Horarios de salida',
        slot: 'Acá van tus días y tus horas de salida.',
        rows: ['Días de salida', 'Primera salida', 'Última salida'],
        value: 'Tu horario',
      },
      {
        kind: 'photos',
        id: 'fotos',
        nav: 'Fotos',
        title: 'Fotos',
        slot: 'Acá van tus fotos.',
        slots: ['Tus tours', 'Tus paisajes', 'Tus guías', 'Tu equipo'],
      },
      {
        kind: 'faq',
        id: 'preguntas',
        nav: 'Preguntas',
        title: 'Preguntas frecuentes',
        slot: FAQ_SLOT,
        questions: [
          '¿Qué pasa si llueve?',
          '¿Hay edad mínima?',
          '¿Cómo se paga?',
          '¿Puedo cambiar la fecha?',
          '¿El tour se da en inglés?',
        ],
      },
    ],
  },
  comida: {
    label: 'Comida',
    theme: {
      bg: '#fbf4ea',
      surface: '#ffffff',
      tint: '#f7e3d6',
      ink: '#2b1c13',
      soft: '#665041',
      line: '#e6d3bb',
      accent: '#a83a1b',
      heroFrom: '#6f2511',
      heroTo: '#bd5327',
      glow: '#ffd27a',
      serif: true,
    },
    phrase: 'Acá va tu frase: qué se come rico en tu local.',
    cta: 'Pedí por WhatsApp',
    second: 'Ver el menú',
    secondTarget: 'menu',
    sections: [
      {
        kind: 'menu',
        id: 'menu',
        nav: 'Menú',
        title: 'Menú',
        slot: 'Acá va tu menú, con tus platos y tus precios.',
        groups: [
          { name: 'Platos', rows: ['Nombre del plato', 'Nombre del plato', 'Nombre del plato'] },
          { name: 'Bebidas', rows: ['Nombre de la bebida', 'Nombre de la bebida'] },
        ],
        price: 'Tu precio',
        action: 'Pedir por WhatsApp',
        hint: 'Botón de ejemplo. En tu sitio abre tu WhatsApp con el pedido ya escrito.',
      },
      {
        kind: 'chips',
        id: 'pedidos',
        nav: 'Cómo pedir',
        title: 'Cómo pedir',
        slot: 'Ejemplos de cómo puede pedir un cliente. Cambialos por los tuyos.',
        chips: [
          { icon: Utensils, label: 'En el local' },
          { icon: ShoppingBag, label: 'Para llevar' },
          { icon: Bike, label: 'Express' },
        ],
      },
      {
        kind: 'hours',
        id: 'horario',
        nav: 'Horario',
        title: 'Horario',
        slot: HOURS_SLOT,
        rows: ['Lunes a viernes', 'Sábado', 'Domingo'],
        value: 'Tu horario',
      },
      {
        kind: 'map',
        id: 'llegar',
        nav: 'Cómo llegar',
        title: 'Cómo llegar',
        slot: 'Acá van tus señas y tu mapa.',
      },
      {
        kind: 'photos',
        id: 'fotos',
        nav: 'Fotos',
        title: 'Fotos',
        slot: 'Acá van tus fotos.',
        slots: ['Tus platos', 'Tu local', 'Tus especiales', 'Tu gente'],
      },
      {
        kind: 'faq',
        id: 'preguntas',
        nav: 'Preguntas',
        title: 'Preguntas frecuentes',
        slot: FAQ_SLOT,
        questions: [
          '¿Tienen servicio express?',
          '¿Aceptan tarjeta y SINPE Móvil?',
          '¿Hay parqueo?',
          '¿Tienen opciones vegetarianas?',
          '¿Reciben grupos?',
        ],
      },
    ],
  },
  comercio: {
    label: 'Negocio',
    theme: {
      bg: '#f3f4f7',
      surface: '#ffffff',
      tint: '#e3e8f1',
      ink: '#151c2a',
      soft: '#4c576d',
      line: '#d3d8e3',
      accent: '#1f3352',
      heroFrom: '#141e31',
      heroTo: '#2b4368',
      glow: '#f4a81d',
      serif: false,
    },
    phrase: 'Acá va tu frase: qué resolvés y para quién.',
    cta: 'Consultá por WhatsApp',
    second: 'Ver productos y servicios',
    secondTarget: 'catalogo',
    sections: [
      {
        kind: 'cards',
        id: 'catalogo',
        nav: 'Productos y servicios',
        title: 'Productos y servicios',
        slot: 'Acá van tus productos o tus servicios, con tus fotos y tus precios.',
        items: [
          'Producto o servicio de ejemplo 1',
          'Producto o servicio de ejemplo 2',
          'Producto o servicio de ejemplo 3',
        ],
        facts: ['Descripción corta', 'Tu precio, o el botón para cotizar'],
        action: 'Consultar',
        hint: 'Botón de ejemplo. En tu sitio abre tu WhatsApp con el producto o el servicio ya escrito.',
      },
      {
        kind: 'steps',
        id: 'cotizar',
        nav: 'Cómo cotizar',
        title: 'Cómo pedir o cotizar',
        slot: 'Así consultaría una persona en tu sitio. Lo ajustamos a cómo trabajás.',
        steps: [
          'Elegís lo que necesitás.',
          'Tocás el botón y se abre WhatsApp con tu consulta ya escrita.',
          'Coordinás la entrega, la visita o la cita.',
        ],
      },
      {
        kind: 'chips',
        id: 'pagos',
        nav: 'Formas de pago',
        title: 'Formas de pago',
        slot: 'Ejemplos de formas de pago. Cambialas por las que aceptés.',
        chips: [
          { icon: Banknote, label: 'Efectivo' },
          { icon: CreditCard, label: 'Tarjeta' },
          { icon: Smartphone, label: 'SINPE Móvil' },
        ],
      },
      {
        kind: 'hours',
        id: 'horario',
        nav: 'Horario',
        title: 'Horario',
        slot: HOURS_SLOT,
        rows: ['Lunes a viernes', 'Sábado', 'Domingo'],
        value: 'Tu horario',
      },
      {
        kind: 'map',
        id: 'llegar',
        nav: 'Cómo llegar',
        title: 'Cómo llegar',
        slot: 'Acá van tus señas y tu mapa.',
      },
      {
        kind: 'photos',
        id: 'fotos',
        nav: 'Fotos',
        title: 'Fotos',
        slot: 'Acá van tus fotos.',
        slots: ['Tu local', 'Tus productos', 'Tus trabajos', 'Tu equipo'],
      },
      {
        kind: 'faq',
        id: 'preguntas',
        nav: 'Preguntas',
        title: 'Preguntas frecuentes',
        slot: FAQ_SLOT,
        questions: [
          '¿Hacen entregas a domicilio?',
          '¿Dan garantía?',
          '¿Cómo pido una cotización?',
          '¿Atienden los fines de semana?',
          '¿Tienen parqueo?',
        ],
      },
    ],
  },
}
