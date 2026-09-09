import { PageWrapper } from '../components/layout/PageWrapper';
import { timeline } from '../content/timeline';
import styles from './ExperiencePage.module.css';

export function ExperiencePage() {
  return (
    <PageWrapper narrow>
      <div className={styles.header}>
        <h1 className={styles.title}>Experience</h1>
        <p className={styles.subtitle}>
          Hackathons, leadership, and professional internships
        </p>
      </div>

      <div className={styles.timeline}>
        {timeline.map((item) => (
          <div key={item.id} className={styles.timelineItem}>
            <div className={`${styles.timelineDot} ${item.type === 'internship' ? styles.internship : ''}`} />
            <div className={styles.itemContent}>
              <div className={styles.itemHeader}>
                <div>
                  <div className={`${styles.itemType} ${item.type === 'internship' ? styles.internship : ''}`}>
                    {item.type}
                  </div>
                  <h2 className={styles.itemTitle}>{item.title}</h2>
                  <div className={styles.itemOrg}>{item.organization}</div>
                </div>
                <div className={styles.itemDate}>{item.date}</div>
              </div>

              <ul className={styles.contributions}>
                {item.contributions.map((contribution, index) => (
                  <li key={index} className={styles.contribution}>
                    {contribution}
                  </li>
                ))}
              </ul>

              {item.outcome && (
                <div className={styles.outcome}>
                  <strong>Result:</strong> {item.outcome}
                </div>
              )}

              {item.technologies && (
                <div className={styles.techTags}>
                  {item.technologies.map((tech, index) => (
                    <span key={index} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
}
