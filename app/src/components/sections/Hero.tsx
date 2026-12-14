import { Button } from '@/components/ui/Button';
import { CheckIcon } from '@/components/ui/icons';
import { useI18n } from '@/i18n/useI18n';
import { track } from '@/lib/analytics';
import styles from './Hero.module.css';

function HeroDiagram() {
  return (
    <svg
      viewBox="0 0 480 380"
      className={styles.diagram}
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="vgm-duct" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#60a5fa" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>

      <rect
        x="16"
        y="16"
        width="448"
        height="348"
        rx="18"
        fill="none"
        stroke="rgba(148,163,184,0.14)"
        strokeDasharray="3 7"
      />

      {/* Duct casing */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M32 296H150L210 236H330L390 176H444"
          stroke="rgba(37,99,235,0.22)"
          strokeWidth="24"
        />
        <path d="M270 236V150H352" stroke="rgba(37,99,235,0.22)" strokeWidth="16" />
        <path d="M210 236V320" stroke="rgba(37,99,235,0.22)" strokeWidth="16" />

        {/* Duct body */}
        <path
          d="M32 296H150L210 236H330L390 176H444"
          stroke="url(#vgm-duct)"
          strokeWidth="9"
        />
        <path d="M270 236V150H352" stroke="url(#vgm-duct)" strokeWidth="6" />
        <path d="M210 236V320" stroke="url(#vgm-duct)" strokeWidth="6" />

        {/* Airflow */}
        <path
          className={styles.flow}
          d="M32 296H150L210 236H330L390 176H444"
          stroke="#a5f3fc"
          strokeWidth="2.4"
        />
        <path
          className={styles.flow}
          d="M270 236V150H352"
          stroke="#a5f3fc"
          strokeWidth="2"
        />
        <path className={styles.flow} d="M210 236V320" stroke="#a5f3fc" strokeWidth="2" />
      </g>

      {/* Nodes / diffusers */}
      <g className={styles.node} fill="#020617" stroke="#22d3ee" strokeWidth="2.5">
        <circle cx="444" cy="176" r="8" />
        <circle cx="444" cy="176" r="2.6" fill="#67e8f9" stroke="none" />
      </g>
      <g
        className={styles.node}
        style={{ animationDelay: '0.7s' }}
        fill="#020617"
        stroke="#22d3ee"
        strokeWidth="2.5"
      >
        <circle cx="352" cy="150" r="7" />
        <circle cx="352" cy="150" r="2.2" fill="#67e8f9" stroke="none" />
      </g>
      <g
        className={styles.node}
        style={{ animationDelay: '1.4s' }}
        fill="#020617"
        stroke="#22d3ee"
        strokeWidth="2.5"
      >
        <circle cx="210" cy="320" r="7" />
        <circle cx="210" cy="320" r="2.2" fill="#67e8f9" stroke="none" />
      </g>

      {/* Labels */}
      <g
        fill="rgba(148,163,184,0.72)"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        letterSpacing="2"
      >
        <text x="352" y="126" textAnchor="middle">
          HVAC
        </text>
        <text x="410" y="212">
          PCI
        </text>
        <text x="210" y="346" textAnchor="middle">
          GAS
        </text>
      </g>
    </svg>
  );
}

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="inicio-title">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              {t.hero.eyebrow}
            </p>

            <h1 id="inicio-title" className={styles.title}>
              {t.hero.title}{' '}
              <span className={styles.titleAccent}>{t.hero.titleAccent}</span>
            </h1>

            <p className={styles.subtitle}>{t.hero.subtitle}</p>

            <div className={styles.actions}>
              <Button
                as="a"
                href="#contacto"
                size="lg"
                onClick={() => track('hero_cta_click', { action: 'quote' })}
              >
                {t.hero.primary}
              </Button>
              <Button
                as="a"
                href="#servicios"
                variant="secondary"
                size="lg"
                onDark
                onClick={() => track('hero_cta_click', { action: 'services' })}
              >
                {t.hero.secondary}
              </Button>
            </div>

            <ul className={styles.trust}>
              {t.hero.trust.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visual}>
            <div className={styles.visualCard}>
              <HeroDiagram />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
