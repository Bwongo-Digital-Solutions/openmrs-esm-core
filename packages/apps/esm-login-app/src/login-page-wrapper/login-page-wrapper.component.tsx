import React, { useMemo } from 'react';
import classnames from 'classnames';
import { useTranslation } from 'react-i18next';
import { InlineNotification, Tile } from '@carbon/react';
import { useConfig, interpolateUrl, getCoreTranslation } from '@openmrs/esm-framework';
import type { ConfigSchema } from '../config-schema';
import Logo from '../logo.component';
import Footer from '../footer.component';
import styles from './login-page-wrapper.scss';

interface LoginPageWrapperProps {
  children: React.ReactNode;
  errorMessage?: string;
  onClearError?: () => void;
  showFooter?: boolean;
}

const LoginPageWrapper: React.FC<LoginPageWrapperProps> = ({
  children,
  onClearError,
  errorMessage,
  showFooter = true,
}) => {
  const { t } = useTranslation();
  const { announcements = [], background = { image: '', color: '' } } = useConfig<ConfigSchema>();

  const containerClassName = classnames(styles.container, {
    [styles.containerWithImage]: !!background.image,
    [styles.containerWithColor]: !background.image && !!background.color,
  });

  const containerStyle = useMemo<React.CSSProperties | undefined>(() => {
    if (background.image) {
      return { '--login-bg-image': `url(${interpolateUrl(background.image)})` } as React.CSSProperties;
    }
    if (background.color) {
      return { '--login-bg-color': background.color } as React.CSSProperties;
    }
    return undefined;
  }, [background]);

  return (
    <main className={containerClassName} style={containerStyle} data-testid="login-container">
      {announcements.length > 0 && (
        <div className={styles.announcements}>
          {announcements.map((announcement, i) => (
            <InlineNotification
              key={i}
              kind={announcement.kind}
              title={announcement.title ? t(announcement.title) : ''}
              subtitle={t(announcement.text)}
              lowContrast
              hideCloseButton
            />
          ))}
        </div>
      )}

      <div className={styles.content}>
        <section className={styles.welcomePanel} aria-label={t('clinicHISIntroduction', 'ClinicHIS introduction')}>
          <div className={styles.welcomeBrand}>
            <span className={styles.brandMark} aria-hidden="true">
              <svg viewBox="0 0 48 48" role="presentation">
                <path d="M19 7h10v12h12v10H29v12H19V29H7V19h12z" />
              </svg>
            </span>
            <span className={styles.brandName}>ClinicHIS</span>
          </div>

          <div className={styles.welcomeCopy}>
            <p className={styles.welcomeEyebrow}>{t('healthcareWorkspace', 'YOUR HEALTHCARE WORKSPACE')}</p>
            <h1 className={styles.welcomeTitle}>
              {t('welcomeToClinicHIS', 'Better care starts with connected information.')}
            </h1>
            <p className={styles.welcomeDescription}>
              {t(
                'clinicHISWelcomeDescription',
                'A clearer view of every patient. A simpler way for care teams to work together. Welcome to ClinicHIS.',
              )}
            </p>
          </div>

          <div className={styles.welcomeHighlights}>
            <div className={styles.highlightItem}>
              <span className={styles.highlightIcon} aria-hidden="true">✓</span>
              <span>{t('connectedCareTeams', 'Connected care teams')}</span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightIcon} aria-hidden="true">✓</span>
              <span>{t('informedClinicalDecisions', 'Informed clinical decisions')}</span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightIcon} aria-hidden="true">✓</span>
              <span>{t('patientCentredCare', 'Patient-centred care')}</span>
            </div>
          </div>

          <div className={styles.decorativeOrb} aria-hidden="true" />
          <div className={styles.decorativeRing} aria-hidden="true" />
        </section>

        <section className={styles.loginColumn} aria-label={t('signIn', 'Sign in')}>
          <Tile className={styles.loginCard}>
            {errorMessage && (
              <div className={styles.errorMessage}>
                <InlineNotification
                  kind="error"
                  subtitle={t(errorMessage)}
                  title={getCoreTranslation('error')}
                  onClick={onClearError}
                />
              </div>
            )}

            <div className={styles.center}>
              <Logo t={t} />
            </div>
            <div className={styles.loginHeading}>
              <h2>{t('welcomeBack', 'Welcome back')}</h2>
              <p>{t('signInToContinue', 'Sign in to continue to your workspace.')}</p>
            </div>
            {children}
          </Tile>
          <p className={styles.loginSecurityNote}>
            <span aria-hidden="true">●</span>
            {t('secureClinicalWorkspace', 'Secure access for authorised healthcare personnel')}
          </p>
        </section>
      </div>

      {showFooter && <Footer />}
    </main>
  );
};

export default LoginPageWrapper;
