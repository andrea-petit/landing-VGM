import { dictionaries, type Lang } from '@/content/i18n';
import { site } from '@/content/site';

/** URL canónica del sitio, sin barra final. */
export const SITE_URL = site.url;
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const JSON_LD_ID = 'vgm-jsonld';

/** Ruta pública de cada idioma (es-CL en `/`, inglés en `/en/`). */
export function langPath(lang: Lang): string {
  return lang === 'en' ? '/en/' : '/';
}

/** Idioma implícito en la ruta, o `null` si es la raíz. */
export function langFromPath(pathname: string): Lang | null {
  return /^\/en(\/|$)/i.test(pathname) ? 'en' : null;
}

export function absoluteUrl(lang: Lang): string {
  return `${SITE_URL}${langPath(lang)}`;
}

/**
 * Datos estructurados ProfessionalService (playbook §13.2).
 * Se mantienen estables entre idiomas salvo los textos descriptivos.
 */
export function buildJsonLd(lang: Lang) {
  const t = dictionaries[lang];

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#organization`,
    name: site.name,
    alternateName: 'VGM Engineering',
    description: t.meta.description,
    url: absoluteUrl(lang),
    image: OG_IMAGE,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    email: site.email,
    founder: {
      '@type': 'Person',
      name: site.owner,
      jobTitle: lang === 'en' ? 'Mechanical Engineer' : 'Ingeniero Mecánico',
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'Universidad Nacional Experimental Francisco de Miranda',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'Universidad Andrés Bello',
        },
      ],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name:
          lang === 'en'
            ? 'Diploma in HVAC Projects for Sustainable Buildings'
            : 'Diplomado en Proyectos de Climatización en Edificación Sustentable',
        credentialCategory: 'diploma',
        recognizedBy: {
          '@type': 'EducationalOrganization',
          name: 'Universidad Andrés Bello',
        },
      },
    },
    areaServed: { '@type': 'City', name: 'Santiago', addressCountry: site.countryCode },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Santiago',
      addressCountry: site.countryCode,
    },
    sameAs: [site.linkedin],
    knowsAbout:
      lang === 'en'
        ? ['HVAC', 'Fire protection systems', 'Gas networks', 'Piping']
        : [
            'HVAC',
            'Climatización',
            'Protección contra incendios',
            'Redes de gas',
            'Piping',
          ],
  };
}

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.append(element);
  }
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const selector = extra?.hreflang
    ? `link[rel="${rel}"][hreflang="${extra.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.append(element);
  }
  element.href = href;
  for (const [name, value] of Object.entries(extra ?? {})) {
    element.setAttribute(name, value);
  }
}

/**
 * Sincroniza título, metadatos sociales, canonical y JSON-LD con el idioma
 * activo. Se ejecuta en cliente al cambiar de idioma (playbook §12 y §13).
 */
export function applySeo(lang: Lang) {
  if (typeof document === 'undefined') return;

  const t = dictionaries[lang];
  const canonical = absoluteUrl(lang);
  const locale = lang === 'es' ? 'es_CL' : 'en_US';
  const alternateLocale = lang === 'es' ? 'en_US' : 'es_CL';

  document.documentElement.lang = lang === 'es' ? 'es-CL' : 'en';
  document.title = t.meta.title;

  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: t.meta.description,
  });

  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: t.meta.title,
  });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: t.meta.description,
  });
  upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: locale });
  upsertMeta('meta[property="og:locale:alternate"]', {
    property: 'og:locale:alternate',
    content: alternateLocale,
  });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonical });
  upsertMeta('meta[property="og:image"]', { property: 'og:image', content: OG_IMAGE });
  upsertMeta('meta[property="og:image:width"]', {
    property: 'og:image:width',
    content: String(OG_IMAGE_WIDTH),
  });
  upsertMeta('meta[property="og:image:height"]', {
    property: 'og:image:height',
    content: String(OG_IMAGE_HEIGHT),
  });

  upsertMeta('meta[name="twitter:title"]', {
    name: 'twitter:title',
    content: t.meta.title,
  });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: t.meta.description,
  });
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: OG_IMAGE });

  upsertLink('canonical', canonical);

  // Alternates recíprocos + x-default (misma URL que la raíz en es-CL).
  upsertLink('alternate', absoluteUrl('es'), { hreflang: 'es-CL' });
  upsertLink('alternate', absoluteUrl('es'), { hreflang: 'es' });
  upsertLink('alternate', absoluteUrl('en'), { hreflang: 'en' });
  upsertLink('alternate', absoluteUrl('es'), { hreflang: 'x-default' });

  let script = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = JSON_LD_ID;
    script.type = 'application/ld+json';
    document.head.append(script);
  }
  script.textContent = JSON.stringify(buildJsonLd(lang));
}
