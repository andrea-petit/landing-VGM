export const site = {
  name: 'VGM Engineering & Consulting',
  shortName: 'VGM',
  owner: 'Viktor Miquilena',
  role: 'Ingeniero Mecánico',
  email: 'viktorgmc@gmail.com',
  domain: 'vgm-engineering.com',
  url: 'https://vgm-engineering.com',
  linkedin: 'https://www.linkedin.com/in/viktorgmc210197/',
  city: 'Santiago',
  country: 'Chile',
  countryCode: 'CL',
  locale: 'es-CL',
  experienceYears: 7,
} as const;

export const mailto = (subject?: string) => {
  const base = `mailto:${site.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
};
