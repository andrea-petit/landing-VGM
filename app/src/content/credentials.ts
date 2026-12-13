import type { Localized } from './types';

export type Credential = {
  id: string;
  kind: 'degree' | 'diploma';
  title: Localized;
  institution: Localized;
  period: string;
  note?: Localized;
};

export const credentials: Credential[] = [
  {
    id: 'unefm',
    kind: 'degree',
    title: {
      es: 'Ingeniería Mecánica',
      en: 'Mechanical Engineering',
    },
    institution: {
      es: 'Universidad Nacional Experimental Francisco de Miranda (UNEFM)',
      en: 'Universidad Nacional Experimental Francisco de Miranda (UNEFM)',
    },
    period: '2013 – 2018',
    note: { es: 'Nota 15,29', en: 'Grade 15.29' },
  },
  {
    id: 'unab',
    kind: 'diploma',
    title: {
      es: 'Diplomado en Proyectos de Climatización en Edificación Sustentable',
      en: 'Diploma in HVAC Projects for Sustainable Buildings',
    },
    institution: {
      es: 'Universidad Andrés Bello (UNAB)',
      en: 'Universidad Andrés Bello (UNAB)',
    },
    period: '2022 – 2023',
  },
];
