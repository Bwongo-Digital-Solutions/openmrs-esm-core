import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useConfig } from '@openmrs/esm-framework';
import { type ConfigSchema } from './config-schema';
import styles from './footer.scss';

interface Logo {
  src: string;
  alt?: string;
}

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const config = useConfig<ConfigSchema>();
  const logos: Logo[] = config.footer.additionalLogos || [];

  const handleImageLoadError = useCallback((error: React.SyntheticEvent<HTMLImageElement, Event>) => {
    console.error('Failed to load ClinicHIS footer logo', error);
  }, []);

  return (
    <footer className={styles.footer} aria-label={t('clinicHISFooter', 'ClinicHIS contact information')}>
      <div className={styles.poweredByContainer}>
        <span className={styles.poweredByText}>{t('poweredBy', 'Powered by:')}</span>
        <strong className={styles.clinicName}>ClinicHIS</strong>
        {logos.map((logo) => (
          <img
            alt={logo.alt ? t(logo.alt) : 'ClinicHIS logo'}
            className={styles.poweredByLogo}
            key={logo.src}
            onError={handleImageLoadError}
            src={logo.src}
          />
        ))}
      </div>
      <div className={styles.contactContainer}>
        <div className={styles.contactItem}>
          <span className={styles.contactLabel}>{t('phone', 'Phone')}</span>
          <a href="tel:+256775874454">0775-874-454</a>
        </div>
        <div className={styles.contactItem}>
          <span className={styles.contactLabel}>{t('email', 'Email')}</span>
          <a href="mailto:tmkmart@gmail.com">tmkmart@gmail.com</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
