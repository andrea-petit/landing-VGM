import type { Dictionary } from './i18n';

export type SectionId =
  | 'inicio'
  | 'servicios'
  | 'experiencia'
  | 'metodologia'
  | 'nosotros'
  | 'faq'
  | 'contacto';

export type NavItem = {
  id: SectionId;
  labelKey: keyof Dictionary['nav'];
};

export const navigation: NavItem[] = [
  { id: 'inicio', labelKey: 'home' },
  { id: 'servicios', labelKey: 'services' },
  { id: 'experiencia', labelKey: 'experience' },
  { id: 'metodologia', labelKey: 'method' },
  { id: 'nosotros', labelKey: 'about' },
  { id: 'faq', labelKey: 'faq' },
  { id: 'contacto', labelKey: 'contact' },
];

export const sectionIds = navigation.map((item) => item.id);
