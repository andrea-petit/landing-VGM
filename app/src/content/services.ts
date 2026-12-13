import type { Localized } from './types';

export type ServiceId = 'hvac' | 'pci' | 'gas' | 'piping';
export type ServiceIcon = 'airflow' | 'shield' | 'gauge' | 'pipe';

/** Solicitud de cotización: incluye un contador para reaccionar a clics repetidos. */
export type ServiceRequest = { id: ServiceId; nonce: number };

export type Service = {
  id: ServiceId;
  icon: ServiceIcon;
  title: Localized;
  summary: Localized;
  scope: Localized<string[]>;
  standards: string[];
};

export const services: Service[] = [
  {
    id: 'hvac',
    icon: 'airflow',
    title: { es: 'Climatización HVAC', en: 'HVAC systems' },
    summary: {
      es: 'Diseño y cálculo de sistemas de climatización, ventilación y extracción para confort, calidad de aire y eficiencia energética.',
      en: 'Design and calculation of heating, ventilation and air-conditioning systems for comfort, air quality and energy efficiency.',
    },
    scope: {
      es: [
        'Cálculo de cargas térmicas y caudales',
        'Selección de equipos y ductería',
        'Planos, detalles y especificaciones',
        'Ventilación y presurización',
      ],
      en: [
        'Heating and cooling load calculations',
        'Equipment and ductwork selection',
        'Drawings, details and specifications',
        'Ventilation and pressurization',
      ],
    },
    standards: ['ASHRAE 55', 'ASHRAE 62.1', 'ASHRAE 90.1'],
  },
  {
    id: 'pci',
    icon: 'shield',
    title: { es: 'Protección contra incendios', en: 'Fire protection' },
    summary: {
      es: 'Diseño de redes y sistemas contra incendios: rociadores, mangueras, bombas y detección, con criterio normativo y coordinación de especialidades.',
      en: 'Design of fire protection systems: sprinklers, standpipes, pumps and detection, with code-driven criteria and cross-discipline coordination.',
    },
    scope: {
      es: [
        'Redes de rociadores y mangueras',
        'Cálculo hidráulico y bombas',
        'Detección y alarma',
        'Coordinación con arquitectura y estructuras',
      ],
      en: [
        'Sprinkler and standpipe networks',
        'Hydraulic calculations and pumps',
        'Detection and alarm',
        'Coordination with architecture and structure',
      ],
    },
    standards: ['NFPA 13', 'NFPA 14', 'NFPA 20', 'NFPA 72'],
  },
  {
    id: 'gas',
    icon: 'gauge',
    title: { es: 'Redes de gas', en: 'Gas networks' },
    summary: {
      es: 'Trazado y cálculo de redes de gas para uso residencial, comercial e industrial, con regulación, ventilación y seguridad de la instalación.',
      en: 'Gas network layout and calculation for residential, commercial and industrial use, including regulation, ventilation and installation safety.',
    },
    scope: {
      es: [
        'Trazado y dimensionamiento de redes',
        'Cálculo de reguladores y medidores',
        'Ventilación de recintos',
        'Planos y memoria técnica',
      ],
      en: [
        'Network layout and sizing',
        'Regulator and meter calculations',
        'Room ventilation',
        'Drawings and technical report',
      ],
    },
    standards: ['NCh 2120', 'Normativa SEC', 'OGUC'],
  },
  {
    id: 'piping',
    icon: 'pipe',
    title: { es: 'Piping industrial', en: 'Industrial piping' },
    summary: {
      es: 'Diseño y trazado de tuberías para servicios industriales, agua, aire y fluidos, considerando materiales, soportes y expansión.',
      en: 'Piping design and routing for industrial services, water, air and fluids, considering materials, supports and expansion.',
    },
    scope: {
      es: [
        'Trazado e isométricos',
        'Cálculo de diámetros y materiales',
        'Soportes y dilataciones',
        'Especificaciones de montaje',
      ],
      en: [
        'Routing and isometrics',
        'Diameter and material calculations',
        'Supports and expansion',
        'Installation specifications',
      ],
    },
    standards: ['ASME B31.3', 'ASME B31.9'],
  },
];
