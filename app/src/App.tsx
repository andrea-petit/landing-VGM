import { useState } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { MobileCtaBar } from '@/components/layout/MobileCtaBar';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Faq } from '@/components/sections/Faq';
import { Hero } from '@/components/sections/Hero';
import { Method } from '@/components/sections/Method';
import { Services } from '@/components/sections/Services';
import { PrivacyDialog } from '@/components/ui/PrivacyDialog';
import type { ServiceId, ServiceRequest } from '@/content/services';
import { useReveal } from '@/hooks/useReveal';
import { useI18n } from '@/i18n/useI18n';
import styles from './App.module.css';

export default function App() {
  const { t } = useI18n();
  const [serviceRequest, setServiceRequest] = useState<ServiceRequest | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useReveal();

  const requestService = (id: ServiceId) =>
    setServiceRequest((previous) => ({ id, nonce: (previous?.nonce ?? 0) + 1 }));

  const openPrivacy = () => setPrivacyOpen(true);
  const closePrivacy = () => setPrivacyOpen(false);

  return (
    <div className={styles.app}>
      <a href="#contenido" className="skip-link">
        {t.a11y.skip}
      </a>

      <Header />

      <main id="contenido" className={styles.main} tabIndex={-1}>
        <Hero />
        <Services onQuote={requestService} />
        <Experience />
        <Method />
        <About />
        <Faq />
        <Contact serviceRequest={serviceRequest} onOpenPrivacy={openPrivacy} />
      </main>

      <Footer onOpenPrivacy={openPrivacy} />
      <MobileCtaBar />
      <PrivacyDialog open={privacyOpen} onClose={closePrivacy} />
    </div>
  );
}
