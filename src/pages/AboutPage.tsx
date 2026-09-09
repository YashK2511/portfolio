import { PageWrapper } from '../components/layout/PageWrapper';
import { education, skills, profile } from '../content/profile';
import styles from './AboutPage.module.css';

export function AboutPage() {
  return (
    <PageWrapper narrow>
      <div className={styles.header}>
        <h1 className={styles.title}>About Me</h1>
        <p className={styles.subtitle}>{profile.role}</p>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Background</h2>
        <p className={styles.text}>{profile.summary}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Education</h2>
        <div className={styles.educationCard}>
          <div className={styles.eduHeader}>
            <div>
              <h3 className={styles.degree}>{education.degree}</h3>
              <div className={styles.institution}>{education.institution}, {education.location}</div>
            </div>
            <div className={styles.duration}>{education.duration}</div>
          </div>
          <div className={styles.cgpaBadge}>
            <strong>CGPA:</strong> {education.cgpa}
          </div>
          <div className={styles.coursework}>
            <span className={styles.courseworkTitle}>Relevant Coursework:</span>
            <div className={styles.courseworkTags}>
              {education.coursework.map((course, index) => (
                <span key={index} className={styles.courseTag}>{course}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Skill Taxonomy</h2>
        <div className={styles.skillsGrid}>
          {skills.map((group, index) => (
            <div key={index} className={styles.skillCard}>
              <h3 className={styles.skillGroupTitle}>{group.category}</h3>
              <div className={styles.skillTags}>
                {group.skills.map((skill, idx) => (
                  <span key={idx} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
