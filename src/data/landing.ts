// =============================================================================
// Capa de datos tipados (TypeScript puro)
// Separar los datos del HTML es una práctica estándar en equipos profesionales:
// si mañana cambia un texto o agregas un servicio, solo editas este archivo.
// =============================================================================

export interface TrustHighlight {
  icon: string;
  title: string;
  subtitle: string;
}

export interface Service {
  title: string;
  spec: string;
  icon: string;
  description: string;
  footerTag: string;
  servicePick: string;
  // Un servicio puede mostrar una foto O el diagrama SVG animado de detección de fugas
  visualType: 'image' | 'schematic';
  imageUrl?: string;
  imageAlt?: string;
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  servicePick: string;
  // Cada proyecto tiene un efecto interactivo distinto al pasar el mouse (hover)
  effect: 'light-switch' | 'circuit-border' | 'oscilloscope' | 'day-night';
  badgeIdle: string;
  badgeHover: string;
  badgeIcon?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ProcessStep {
  number: number;
  tag: string;
  title: string;
  description: string;
}

export const trustHighlights: TrustHighlight[] = [
  {
    icon: 'verified_user',
    title: 'Normativa vigente',
    subtitle: 'Protección diferencial y térmica certificada',
  },
  {
    icon: 'schedule',
    title: 'Presupuesto en el día',
    subtitle: 'Detalle claro de mano de obra y materiales',
  },
  {
    icon: 'home_repair_service',
    title: 'Trabajo limpio en tu hogar',
    subtitle: 'Cuidado de paredes, muebles y terminaciones',
  },
];

export const services: Service[] = [
  {
    title: 'Tableros y protecciones',
    spec: '220V · DISYUNTORES Y TÉRMICAS',
    icon: 'electrical_services',
    visualType: 'image',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrANz0YVCGSNW4IKgFlghK2oMo6sEjZijM6-u-eoP6YR6WnUjmxa3KFRNPecdo1cNV9BwUa9F6jzluSPgsDN3zzWsJBpHS6a0X4gIkGX_B8g2_FLBbgw4TTM8MkljYKa1zU_SC7PIYusZliF0MTGdfTL35lS8-DYG_kbAsJZQDPU3H2IIL3jkgbrEG1JWE7GDIYwc26Xj9NqbnfalBaxWFdP8KCkbdgkvmibL4QssrSuqEu-a3Zxmkjo-fKkH8S_w_E',
    imageAlt:
      'Tablero eléctrico residencial moderno con térmicas y disyuntores ordenados',
    description:
      'Reemplazo de tableros antiguos, sectorización de circuitos de aire acondicionado y protección contra cortocircuitos.',
    footerTag: 'INSTALACIÓN EN 1 DÍA',
    servicePick: 'Tableros y protecciones',
  },
  {
    title: 'Iluminación LED hogar',
    spec: 'INTERIOR · EXTERIOR · DIMMERS',
    icon: 'lightbulb',
    visualType: 'image',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDkYWtzlJvqc_rwB3Ea_LbBghcZsGQAOM8bFVNx6NhnXYeEqnc-eOq6JvdxA7DGZTqv1lhrHcXHjw-D5xZnpPJBd7Jzy7CIYj1Pr_S0h2Va_EWhLvOebJRsvsZKR6QykXpQT2zHaOJD0Po5khiduYn-bFxOdbGR_pW3Azft7IUQBdU0t00ZINdHv8Sx5wWlq0rjmowhh3WVY2DZ9OjjbuoigjkzvnD9VT5nP--RgsCFvrR1oIsuNIOrh1hHJzr-',
    imageAlt: 'Sala residencial moderna con iluminación LED empotrada cálida',
    description:
      'Colocación de luminarias, tiras LED, sensores de movimiento para accesos y cambio de llaves y tomas de diseño.',
    footerTag: 'AHORRO ENERGÉTICO',
    servicePick: 'Iluminación LED hogar',
  },
  {
    title: 'Puesta a tierra y fallas',
    spec: 'TELURÍMETRO · < 10 OHM',
    icon: 'sensors',
    visualType: 'schematic',
    description:
      'Localización de cortes o fugas a tierra sin picar de más, instalación de jabalina de cobre y recableado seguro.',
    footerTag: 'DIAGNÓSTICO PRECISO',
    servicePick: 'Puesta a tierra y fallas',
  },
];

export const projects: Project[] = [
  {
    title: 'Iluminación residencial y LED',
    subtitle: 'CASA UNIFAMILIAR · 18 CIRCUITOS DIMERIZABLES',
    description:
      'Encendido limpio por escenas para cocina y living con luminarias colgantes, tiras LED y llaves de corte unificadas.',
    servicePick: 'Iluminación LED hogar',
    effect: 'light-switch',
    badgeIcon: 'lightbulb',
    badgeIdle: 'OFF',
    badgeHover: 'ON',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAYtMTK-UfmryerOfKuIc25bbh4vr0DzrKXTT7peGwmZ8L55T71YjlfBMXgG5vGbvuTTUJpYO7JFVZEI0dajQqUpgDoS8dLvsgh6K-evfR4OY_Dj4VuEWwY05ZIXdlcMMz5BeZgqnHxVpvNye65M9LSfRYfybqTZPFTk3PALCEx69kTPhYjlaEdSSY69Pao45vXFQHC7QqNWt7kCCDTCo-iSE2EmbUNrT-t-bGw15ZiZEgkgoSymeBE9K5CBxXF',
    imageAlt: 'Cocina y comedor residencial con luminarias colgantes cálidas',
  },
  {
    title: 'Tableros y protecciones',
    subtitle: 'DEPARTAMENTO · PROTECCIÓN DIFERENCIAL',
    description:
      'Adecuación integral de tablero seccional con protector de alta y baja tensión para heladera, caldera y equipos de trabajo.',
    servicePick: 'Tableros y protecciones',
    effect: 'circuit-border',
    badgeIdle: '63A · 220V',
    badgeHover: 'CIRCUITO PROTEGIDO · OK',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrANz0YVCGSNW4IKgFlghK2oMo6sEjZijM6-u-eoP6YR6WnUjmxa3KFRNPecdo1cNV9BwUa9F6jzluSPgsDN3zzWsJBpHS6a0X4gIkGX_B8g2_FLBbgw4TTM8MkljYKa1zU_SC7PIYusZliF0MTGdfTL35lS8-DYG_kbAsJZQDPU3H2IIL3jkgbrEG1JWE7GDIYwc26Xj9NqbnfalBaxWFdP8KCkbdgkvmibL4QssrSuqEu-a3Zxmkjo-fKkH8S_w_E',
    imageAlt: 'Tablero eléctrico residencial ordenado con térmicas y disyuntores',
  },
  {
    title: 'Puesta a tierra y detección de fallas',
    subtitle: 'PROTOCOLO TELURÍMETRO · JABALINA COBRE',
    description:
      'Medición de resistencia a tierra y diagnóstico de descargas o disparos intempestivos sin picar paredes de más.',
    servicePick: 'Puesta a tierra y fallas',
    effect: 'oscilloscope',
    badgeIdle: 'ESPERA · 0.0 Ω',
    badgeHover: '4.2 Ω · ESTABLE',
  },
  {
    title: 'Iluminación exterior con fotocélula',
    subtitle: 'EXTERIOR · IP65 · SENSOR CREPUSCULAR',
    description:
      'Circuito independiente para jardín y cochera con encendido automático al caer la tarde y cañería sellada contra humedad.',
    servicePick: 'Iluminación LED hogar',
    effect: 'day-night',
    badgeIcon: 'wb_twilight',
    badgeIdle: 'DÍA · ESPERA',
    badgeHover: 'FOTOCÉLULA · ON',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDByvgxLA1-pO1PVhDzNyNUXVznsG0askBIrVZf5lFhaPiigyeCUOzqPbIddvuz-1r7ggN583GV5RwdrMl9MXv8nUu_DoUwE0JQj4IY6WbN2PzSq9igOxwICRF5zdIMWkFzQ1GU_i1n64k5aEfnrMOtz-WrDm7HSqrWy4xhSqzBSFKqqhaMHdN7a4kEJHghd1QQT70zYiHvuZI9mioPZjpoLtVXTrtWUCYLs98buZ50gqEH4F7dhKA9a3J-uQRkEL24tz4j',
    imageAlt: 'Fachada residencial y sendero de jardín con apliques exteriores',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    tag: 'MISMO DÍA',
    title: 'Diagnóstico o visita',
    description:
      'Nos cuentas qué necesitas o agendamos una visita técnica para medir cargas y revisar el estado real de la instalación.',
  },
  {
    number: 2,
    tag: 'SIN SORPRESAS',
    title: 'Presupuesto cerrado',
    description:
      'Recibes un detalle por escrito con materiales normalizados, plazo de obra y valor final antes de empezar.',
  },
  {
    number: 3,
    tag: 'GARANTÍA 24M',
    title: 'Ejecución y prueba',
    description:
      'Realizamos la instalación, probamos disyuntores y puesta a tierra delante tuyo y entregamos garantía escrita.',
  },
];
