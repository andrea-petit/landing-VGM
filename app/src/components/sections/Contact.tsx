import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { fieldControl } from '@/components/ui/fieldStyles';
import { Section } from '@/components/ui/Section';
import {
  CheckIcon,
  ClockIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from '@/components/ui/icons';
import { services, type ServiceRequest } from '@/content/services';
import { mailto, site } from '@/content/site';
import { useI18n } from '@/i18n/useI18n';
import {
  createContactSchema,
  type ContactFormValues,
  type ContactService,
} from '@/lib/validation';
import styles from './Contact.module.css';

type ContactProps = {
  serviceRequest: ServiceRequest | null;
};

const emptyValues: ContactFormValues = {
  nombre: '',
  email: '',
  empresa: '',
  servicio: '',
  mensaje: '',
  consentimiento: false,
  website: '',
};

export function Contact({ serviceRequest }: ContactProps) {
  const { t, lang } = useI18n();
  const [sent, setSent] = useState(false);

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

  const onSubmit = (values: ContactFormValues) => {
    // Honeypot: un bot lo completa; se descarta en silencio.
    if (values.website) return;

    const subject = `${t.form.mailSubject} — ${serviceLabel(values.servicio)}`;
    const body = [
      `${t.form.mailName}: ${values.nombre}`,
      `${t.form.mailEmail}: ${values.email}`,
      values.empresa ? `${t.form.mailCompany}: ${values.empresa}` : null,
      `${t.form.mailService}: ${serviceLabel(values.servicio)}`,
      '',
      `${t.form.mailMessage}:`,
      values.mensaje,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    window.location.assign(
      `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        body,
      )}`,
    );

    setSent(true);
    reset(emptyValues);
  };

  const options: ContactService[] = ['hvac', 'pci', 'gas', 'piping', 'otro'];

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
              if (sent) setSent(false);
            }}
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

            <Button type="submit" size="lg" block>
              {t.form.submit}
            </Button>

            {sent ? (
              <div className={styles.success} role="status" aria-live="polite">
                <CheckIcon />
                <span>
                  <strong>{t.form.successTitle}</strong>
                  {t.form.successBody}
                </span>
              </div>
            ) : null}

            <p className={styles.privacy}>{t.form.privacyNote}</p>
          </form>
        </div>

        <aside className={styles.aside}>
          <p className={styles.asideTitle}>{t.contact.asideTitle}</p>

          <div className={styles.list}>
            <div className={styles.item}>
              <span className={styles.itemIcon}>
                <MailIcon />
              </span>
              <div>
                <p className={styles.itemLabel}>{t.contact.emailLabel}</p>
                <p className={styles.itemValue}>
                  <a href={mailto()}>{site.email}</a>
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
