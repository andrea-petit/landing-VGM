import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { fieldControl } from '@/components/ui/fieldStyles';
import { Section } from '@/components/ui/Section';
import { Turnstile } from '@/components/ui/Turnstile';
import {
  AlertIcon,
  CheckIcon,
  ClockIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from '@/components/ui/icons';
import { services, type ServiceRequest } from '@/content/services';
import { mailto, site } from '@/content/site';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import {
  createContactSchema,
  serviceValues,
  type ContactFormValues,
} from '@/lib/validation';
import styles from './Contact.module.css';

type ContactProps = {
  serviceRequest: ServiceRequest | null;
  onOpenPrivacy: () => void;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';
type ErrorCode = 'captcha' | 'rate' | 'delivery' | 'network' | 'invalid';

const emptyValues: ContactFormValues = {
  nombre: '',
  email: '',
  empresa: '',
  servicio: '',
  mensaje: '',
  consentimiento: false,
  website: '',
};

const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

export function Contact({ serviceRequest, onOpenPrivacy }: ContactProps) {
  const { t, lang } = useI18n();
  const [status, setStatus] = useState<Status>('idle');
  const [errorCode, setErrorCode] = useState<ErrorCode | null>(null);
  const [token, setToken] = useState('');
  const [resetKey, setResetKey] = useState(0);
  const started = useRef(false);

  const schema = useMemo(() => createContactSchema(t.form.errors), [t.form.errors]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: standardSchemaResolver(schema),
    defaultValues: emptyValues,
    mode: 'onBlur',
  });

  useEffect(() => {
    if (serviceRequest) {
      setValue('servicio', serviceRequest.id, { shouldValidate: true });
    }
  }, [serviceRequest, setValue]);

  const serviceLabel = (value: string) => {
    if (value === 'otro') return t.form.otherService;
    const match = services.find((item) => item.id === value);
    return match ? match.title[lang] : t.form.otherService;
  };

  const onSubmit = async (values: ContactFormValues) => {
    // Honeypot: un bot lo completa; se descarta en silencio.
    if (values.website) return;

    track('form_submit', { service: values.servicio });

    if (siteKey && !token) {
      track('form_error', { code: 'captcha' });
      setErrorCode('captcha');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorCode(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, turnstileToken: token, locale: lang }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          code?: string;
        } | null;
        const code = data?.code;
        const resolvedCode =
          code === 'captcha' ||
          code === 'rate' ||
          code === 'delivery' ||
          code === 'invalid'
            ? code
            : 'delivery';
        track('form_error', { code: resolvedCode });
        setErrorCode(resolvedCode);
        setStatus('error');
        setToken('');
        setResetKey((key) => key + 1);
        return;
      }

      track('form_success');
      setStatus('success');
      setErrorCode(null);
      reset(emptyValues);
      setToken('');
      setResetKey((key) => key + 1);
    } catch {
      track('form_error', { code: 'network' });
      setStatus('error');
      setErrorCode('network');
      setToken('');
      setResetKey((key) => key + 1);
    }
  };

  const options = serviceValues;
  const errorMessage = errorCode ? t.form.status[errorCode] : t.form.status.delivery;

  return (
    <Section
      id="contacto"
      tone="muted"
      eyebrow={t.sections.contact.eyebrow}
      title={t.sections.contact.title}
      description={t.sections.contact.description}
    >
      <div className={styles.grid}>
        <div className={styles.formCard}>
          <form
            className={styles.form}
            onSubmit={handleSubmit(onSubmit)}
            onChange={() => {
              if (!started.current) {
                started.current = true;
                track('form_start');
              }
              if (status === 'success' || status === 'error') {
                setStatus('idle');
                setErrorCode(null);
              }
            }}
            aria-busy={status === 'submitting'}
            noValidate
          >
            <div className={styles.row}>
              <Field id="nombre" label={t.form.name} error={errors.nombre?.message}>
                <input
                  id="nombre"
                  className={fieldControl}
                  type="text"
                  autoComplete="name"
                  placeholder={t.form.namePlaceholder}
                  aria-invalid={Boolean(errors.nombre)}
                  aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                  {...register('nombre')}
                />
              </Field>

              <Field id="email" label={t.form.email} error={errors.email?.message}>
                <input
                  id="email"
                  className={fieldControl}
                  type="email"
                  autoComplete="email"
                  placeholder={t.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  {...register('email')}
                />
              </Field>
            </div>

            <div className={styles.row}>
              <Field
                id="empresa"
                label={t.form.company}
                optional={t.form.companyOptional}
                error={errors.empresa?.message}
              >
                <input
                  id="empresa"
                  className={fieldControl}
                  type="text"
                  autoComplete="organization"
                  placeholder={t.form.companyPlaceholder}
                  aria-invalid={Boolean(errors.empresa)}
                  aria-describedby={errors.empresa ? 'empresa-error' : undefined}
                  {...register('empresa')}
                />
              </Field>

              <Field
                id="servicio"
                label={t.form.service}
                error={errors.servicio?.message}
              >
                <select
                  id="servicio"
                  className={fieldControl}
                  aria-invalid={Boolean(errors.servicio)}
                  aria-describedby={errors.servicio ? 'servicio-error' : undefined}
                  {...register('servicio')}
                >
                  <option value="">{t.form.servicePlaceholder}</option>
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {serviceLabel(option)}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field id="mensaje" label={t.form.message} error={errors.mensaje?.message}>
              <textarea
                id="mensaje"
                className={fieldControl}
                rows={5}
                placeholder={t.form.messagePlaceholder}
                aria-invalid={Boolean(errors.mensaje)}
                aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
                {...register('mensaje')}
              />
            </Field>

            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('website')}
              />
            </div>

            <label className={styles.consent} htmlFor="consentimiento">
              <input
                id="consentimiento"
                type="checkbox"
                aria-invalid={Boolean(errors.consentimiento)}
                aria-describedby={
                  errors.consentimiento ? 'consentimiento-error' : undefined
                }
                {...register('consentimiento')}
              />
              <span>{t.form.consent}</span>
            </label>
            {errors.consentimiento ? (
              <p id="consentimiento-error" className={styles.consentError} role="alert">
                {errors.consentimiento.message}
              </p>
            ) : null}

            {siteKey ? (
              <Turnstile
                siteKey={siteKey}
                language={lang}
                resetKey={resetKey}
                onToken={setToken}
              />
            ) : null}

            <Button type="submit" size="lg" block disabled={status === 'submitting'}>
              {status === 'submitting' ? t.form.status.sending : t.form.submit}
            </Button>

            {status === 'success' ? (
              <div className={styles.success} role="status" aria-live="polite">
                <CheckIcon />
                <span>
                  <strong>{t.form.status.successTitle}</strong>
                  {t.form.status.successBody}
                </span>
              </div>
            ) : null}

            {status === 'error' ? (
              <div className={styles.errorBox} role="alert">
                <AlertIcon />
                <span>
                  <strong>{t.form.status.errorTitle}</strong>
                  {errorMessage}{' '}
                  <a
                    href={mailto()}
                    onClick={() => track('email_click', { placement: 'form_error' })}
                  >
                    {t.form.status.direct} {site.email}
                  </a>
                </span>
              </div>
            ) : null}

            <p className={styles.privacy}>
              {t.form.privacyNote}{' '}
              <button
                type="button"
                className={styles.privacyLink}
                onClick={onOpenPrivacy}
              >
                {t.form.privacyLink}
              </button>
            </p>
          </form>
        </div>

        <aside className={styles.aside}>
          <p className={styles.asideTitle}>{t.contact.asideTitle}</p>

          <div className={styles.list} data-stagger>
            <div className={styles.item}>
              <span className={styles.itemIcon}>
                <MailIcon />
              </span>
              <div>
                <p className={styles.itemLabel}>{t.contact.emailLabel}</p>
                <p className={styles.itemValue}>
                  <a
                    href={mailto()}
                    onClick={() => track('email_click', { placement: 'contact_aside' })}
                  >
                    {site.email}
                  </a>
                </p>
              </div>
            </div>

            <div className={styles.item}>
              <span className={styles.itemIcon}>
                <LinkedinIcon />
              </span>
              <div>
                <p className={styles.itemLabel}>{t.contact.linkedinLabel}</p>
                <p className={styles.itemValue}>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    Viktor Miquilena
                  </a>
                </p>
              </div>
            </div>

            <div className={styles.item}>
              <span className={styles.itemIcon}>
                <MapPinIcon />
              </span>
              <div>
                <p className={styles.itemLabel}>{t.contact.locationLabel}</p>
                <p className={styles.itemValue}>{t.contact.locationValue}</p>
              </div>
            </div>

            <div className={styles.item}>
              <span className={styles.itemIcon}>
                <ClockIcon />
              </span>
              <div>
                <p className={styles.itemLabel}>{t.contact.responseLabel}</p>
                <p className={styles.itemValue}>{t.contact.responseValue}</p>
              </div>
            </div>
          </div>

          <p className={styles.note}>{t.contact.note}</p>
        </aside>
      </div>
    </Section>
  );
}
