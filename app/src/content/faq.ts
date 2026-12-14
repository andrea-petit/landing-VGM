import type { Localized } from './types';

export type FaqItem = {
  id: string;
  question: Localized;
  answer: Localized;
};

export const faq: FaqItem[] = [
  {
    id: 'servicios',
    question: {
      es: '¿Qué servicios puedo solicitar?',
      en: 'What services can I request?',
    },
    answer: {
      es: 'Diseño, cálculo y supervisión de climatización HVAC, protección contra incendios, redes de gas y piping. También realizo auditorías técnicas de instalaciones existentes.',
      en: 'Design, calculation and supervision of HVAC, fire protection, gas networks and piping. I also carry out technical assessments of existing systems.',
    },
  },
  {
    id: 'cobertura',
    question: {
      es: '¿Trabajas fuera de Santiago?',
      en: 'Do you work outside Santiago?',
    },
    answer: {
      es: 'Trabajo desde Santiago de Chile. Evalúo proyectos en otras regiones según el alcance y la necesidad de visitas a terreno.',
      en: 'I work from Santiago, Chile. I evaluate projects in other regions depending on scope and site visit requirements.',
    },
  },
  {
    id: 'cotizacion',
    question: {
      es: '¿Cómo se cotiza un proyecto?',
      en: 'How is a project quoted?',
    },
    answer: {
      es: 'Según especialidad, superficie, entregables y etapas. Cada proyecto es distinto, por eso no publico valores: escríbeme con los antecedentes y te respondo con una propuesta.',
      en: 'Based on specialty, floor area, deliverables and stages. Every project is different, so prices are not published: send me the background information and I will reply with a proposal.',
    },
  },
  {
    id: 'permisologia',
    question: {
      es: '¿Entregas documentación para permisología?',
      en: 'Do you provide permit documentation?',
    },
    answer: {
      es: 'Sí. Entrego memorias, planos y especificaciones alineados con la OGUC y las normas aplicables, y apoyo la respuesta a observaciones.',
      en: 'Yes. I provide calculation reports, drawings and specifications aligned with the Chilean building code (OGUC) and applicable standards, and support responses to comments.',
    },
  },
  {
    id: 'plazos',
    question: {
      es: '¿Cuánto demora un proyecto?',
      en: 'How long does a project take?',
    },
    answer: {
      es: 'Depende del alcance y de la disponibilidad de antecedentes. Al inicio se acuerdan hitos, entregables y plazos por etapa.',
      en: 'It depends on scope and on the availability of documentation. Milestones, deliverables and deadlines are agreed at the start.',
    },
  },
  {
    id: 'revision',
    question: {
      es: '¿Puedes revisar un proyecto de otro proveedor?',
      en: 'Can you review a project from another provider?',
    },
    answer: {
      es: 'Sí. Realizo revisión técnica independiente para detectar errores de dimensionamiento, incumplimientos normativos o riesgos en obra.',
      en: 'Yes. I provide independent technical reviews to identify sizing errors, code non-compliance or on-site risks.',
    },
  },
  {
    id: 'confidencialidad',
    question: {
      es: '¿Cómo manejas la confidencialidad?',
      en: 'How do you handle confidentiality?',
    },
    answer: {
      es: 'Firmo acuerdos de confidencialidad (NDA) cuando el proyecto lo requiere y puedo compartir referencias o alcances similares en una conversación.',
      en: 'I sign non-disclosure agreements (NDA) when a project requires it, and I can share references or comparable scopes in a conversation.',
    },
  },
];
