import type { Localized } from './types';

export type ExperienceItem = {
  id: string;
  tag: Localized;
  title: Localized;
  scope: Localized<string[]>;
  standards: string[];
};

/**
 * Tipos de proyecto y alcances. No incluye clientes, direcciones, planos ni
 * métricas: los proyectos fueron desarrollados bajo otra empresa y son
 * confidenciales.
 */
export const experience: ExperienceItem[] = [
  {
    id: 'oficinas',
    tag: { es: 'HVAC', en: 'HVAC' },
    title: {
      es: 'Climatización de oficinas y locales comerciales',
      en: 'HVAC for offices and retail spaces',
    },
    scope: {
      es: [
        'Cálculo de cargas y renovaciones de aire',
        'Ductería, difusión y retorno',
        'Selección de equipos y control',
      ],
      en: [
        'Load and outdoor air calculations',
        'Ductwork, supply and return',
        'Equipment and control selection',
      ],
    },
    standards: ['ASHRAE 55', 'ASHRAE 62.1'],
  },
  {
    id: 'cocinas',
    tag: { es: 'HVAC · PCI', en: 'HVAC · FP' },
    title: {
      es: 'Ventilación y extracción de cocinas',
      en: 'Kitchen ventilation and exhaust',
    },
    scope: {
      es: [
        'Campanas y ductos de extracción',
        'Reposición de aire',
        'Protección de ductos',
      ],
      en: ['Hoods and exhaust ducts', 'Make-up air', 'Duct protection'],
    },
    standards: ['NFPA 96', 'ASHRAE 62.1'],
  },
  {
    id: 'rociadores',
    tag: { es: 'Contra incendios', en: 'Fire protection' },
    title: {
      es: 'Redes de rociadores y mangueras',
      en: 'Sprinkler and standpipe networks',
    },
    scope: {
      es: ['Cálculo hidráulico', 'Trazado y planos', 'Bombas y abastecimiento'],
      en: ['Hydraulic calculations', 'Routing and drawings', 'Pumps and water supply'],
    },
    standards: ['NFPA 13', 'NFPA 14', 'NFPA 20'],
  },
  {
    id: 'gas-edificios',
    tag: { es: 'Gas', en: 'Gas' },
    title: {
      es: 'Redes de gas en edificios y locales',
      en: 'Gas networks for buildings and premises',
    },
    scope: {
      es: [
        'Dimensionamiento de redes',
        'Regulación y medición',
        'Ventilación y seguridad',
      ],
      en: ['Network sizing', 'Regulation and metering', 'Ventilation and safety'],
    },
    standards: ['NCh 2120', 'Normativa SEC'],
  },
  {
    id: 'piping',
    tag: { es: 'Piping', en: 'Piping' },
    title: {
      es: 'Piping de servicios industriales',
      en: 'Industrial services piping',
    },
    scope: {
      es: [
        'Trazado e isométricos',
        'Materiales y soportes',
        'Especificaciones de montaje',
      ],
      en: [
        'Routing and isometrics',
        'Materials and supports',
        'Installation specifications',
      ],
    },
    standards: ['ASME B31.3', 'ASME B31.9'],
  },
  {
    id: 'auditoria',
    tag: { es: 'Auditoría', en: 'Assessment' },
    title: {
      es: 'Auditoría técnica de instalaciones existentes',
      en: 'Technical assessment of existing systems',
    },
    scope: {
      es: ['Diagnóstico en terreno', 'Informe de hallazgos', 'Priorización de mejoras'],
      en: ['On-site diagnosis', 'Findings report', 'Improvement priorities'],
    },
    standards: ['OGUC', 'Normas aplicables'],
  },
];
