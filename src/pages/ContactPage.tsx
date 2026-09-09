import { PageWrapper } from '../components/layout/PageWrapper';
import { profile } from '../content/profile';
import styles from './ContactPage.module.css';

export function ContactPage() {
  return (
    <PageWrapper narrow>
      <div className={styles.header}>
        <h1 className={styles.title}>Contact & Links</h1>
        <p className={styles.subtitle}>
          Feel free to reach out for collaborations, questions, or opportunities
        </p>
      </div>

      <div className={styles.contactGrid}>
        <div className={styles.card}>
          <div className={styles.cardIcon}>@</div>
          <h2 className={styles.cardTitle}>Email</h2>
          <p className={styles.cardText}>Direct line for inquiries and opportunities</p>
          <a
            href={`mailto:${profile.email}`}
            className={styles.primaryLink}
          >
            {profile.email}
          </a>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>CV</div>
          <h2 className={styles.cardTitle}>Resume</h2>
          <p className={styles.cardText}>Download my full background and credentials</p>
          <a
            href="/yash-kamble-resume.pdf"
            download
            className={styles.secondaryLink}
          >
            Download PDF
          </a>
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>&lt;/&gt;</div>
          <h2 className={styles.cardTitle}>GitHub</h2>
          <p className={styles.cardText}>Code repositories, experiments, and contributions</p>
          {profile.github ? (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryLink}
            >
              View Profile
            </a>
          ) : (
            <span className={styles.comingSoonBadge}>Link Coming Soon</span>
          )}
        </div>

        <div className={styles.card}>
          <div className={styles.cardIcon}>in</div>
          <h2 className={styles.cardTitle}>LinkedIn</h2>
          <p className={styles.cardText}>Professional network and career updates</p>
          {profile.linkedin ? (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className={styles.secondaryLink}
            >
              Connect
            </a>
          ) : (
            <span className={styles.comingSoonBadge}>Link Coming Soon</span>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
