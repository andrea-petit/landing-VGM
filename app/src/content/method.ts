import type { Localized } from './types';

export type MethodStep = {
  id: string;
  title: Localized;
  description: Localized;
  deliverables: Localized<string[]>;
};

export const methodSteps: MethodStep[] = [
  {
    id: 'levantamiento',
    title: { es: 'Levantamiento', en: 'Discovery' },
    description: {
      es: 'Revisión de antecedentes, visita técnica y definición del alcance con el cliente.',
      en: 'Document review, site visit and scope definition with the client.',
    },
    deliverables: {
      es: ['Alcance y criterios', 'Lista de antecedentes'],
      en: ['Scope and criteria', 'Document checklist'],
    },
  },
  {
    id: 'calculo',
    title: { es: 'Cálculo y diseño', en: 'Calculation and design' },
    description: {
      es: 'Dimensionamiento de sistemas, selección de equipos y verificación normativa.',
      en: 'System sizing, equipment selection and code verification.',
    },
    deliverables: {
      es: ['Memoria de cálculo', 'Selección de equipos'],
      en: ['Calculation report', 'Equipment selection'],
    },
  },
  {
    id: 'planos',
    title: { es: 'Planos y especificaciones', en: 'Drawings and specifications' },
    description: {
      es: 'Planos de planta, isométricos, detalles y especificaciones técnicas.',
      en: 'Floor plans, isometrics, details and technical specifications.',
    },
    deliverables: {
      es: ['Juego de planos', 'Especificaciones técnicas'],
      en: ['Drawing set', 'Technical specifications'],
    },
  },
  {
    id: 'coordinacion',
    title: { es: 'Coordinación y permisología', en: 'Coordination and permitting' },
    description: {
      es: 'Integración con arquitectura, estructura y otras especialidades; apoyo en la revisión municipal.',
      en: 'Integration with architecture, structure and other disciplines; support during municipal review.',
    },
    deliverables: {
      es: ['Planos coordinados', 'Respuesta a observaciones'],
      en: ['Coordinated drawings', 'Response to comments'],
    },
  },
  {
    id: 'supervision',
    title: { es: 'Supervisión y recepción', en: 'Supervision and handover' },
    description: {
      es: 'Acompañamiento en obra, revisión de montaje y protocolos de pruebas.',
      en: 'On-site support, installation review and testing protocols.',
    },
    deliverables: {
      es: ['Informes de visita', 'Protocolos y cierre'],
      en: ['Site visit reports', 'Protocols and handover'],
    },
  },
];
