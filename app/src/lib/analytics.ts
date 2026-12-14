/**
 * Analítica propia, sin dependencias ni cookies.
 *
 * Envía los eventos a Plausible o Umami si están presentes en la página
 * (playbook §3.3) y siempre emite `vgm:analytics` para depuración o para
 * conectar un proveedor externo más adelante. Nunca lanza errores.
 */

export type AnalyticsEvent =
  | 'hero_cta_click'
  | 'header_cta_click'
  | 'email_click'
  | 'service_card_open'
  | 'case_view'
  | 'faq_open'
  | 'form_start'
  | 'form_submit'
  | 'form_success'
  | 'form_error';

export type AnalyticsProps = Record<string, string | number | boolean | undefined>;

type Plausible = (event: string, options?: { props?: AnalyticsProps }) => void;
type Umami = { track: (event: string, data?: AnalyticsProps) => void };

declare global {
  interface Window {
    plausible?: Plausible;
    umami?: Umami;
  }
}

export function track(event: AnalyticsEvent, props: AnalyticsProps = {}) {
  if (typeof window === 'undefined') return;

  try {
    window.plausible?.(event, { props });
    window.umami?.track(event, props);
    window.dispatchEvent(new CustomEvent('vgm:analytics', { detail: { event, props } }));
  } catch {
    /* la analítica nunca debe interrumpir la interfaz */
  }
}
