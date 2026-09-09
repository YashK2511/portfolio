import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { profile, proofMetrics, skills } from '../content/profile';
import { projects } from '../content/projects';
import styles from './HomePage.module.css';

export function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const featuredSkills = skills.slice(0, 4);

  return (
    <PageWrapper>
      <section className={styles.hero}>
        <div className={styles.location}>
          <span>{profile.location}</span>
        </div>
        <h1 className={styles.headline}>{profile.name}</h1>
        <p className={styles.subheadline}>{profile.headline}</p>
        <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 2rem' }}>
          {profile.summary}
        </p>
        <div className={styles.ctaGroup}>
          <Link to="/projects" style={{
            padding: '0.875rem 2rem',
            background: 'var(--cyan)',
            color: 'var(--ink)',
            borderRadius: 'var(--radius-control)',
            fontWeight: '600',
            display: 'inline-block'
          }}>
            View Projects
          </Link>
          <a
            href="/yash-kamble-resume.pdf"
            download
            style={{
              padding: '0.875rem 2rem',
              background: 'var(--surface)',
              color: 'var(--text)',
              borderRadius: 'var(--radius-control)',
              fontWeight: '600',
              border: '1px solid var(--line)',
              display: 'inline-block'
            }}
          >
            Download Resume
          </a>
        </div>
      </section>

      <section className={styles.metrics}>
        {proofMetrics.map((metric, index) => (
          <div key={index} className={styles.metric}>
            <span className={styles.metricValue}>{metric.value}</span>
            <span className={styles.metricLabel}>{metric.label}</span>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionSubtitle}>Building practical intelligent systems</p>
        </div>
        <div className={styles.projectsGrid}>
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className={styles.projectCard}
            >
              <div className={styles.projectCategory}>{project.category}</div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectTagline}>{project.tagline}</p>
              <p className={styles.projectEvidence}>{project.evidence}</p>
              <div className={styles.techTags}>
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span key={idx} className={styles.techTag}>{tech}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Technical Range</h2>
        </div>
        <div className={styles.skillsPreview}>
          {featuredSkills.map((group, index) => (
            <div key={index} className={styles.skillGroup}>
              <h3 className={styles.skillGroupTitle}>{group.category}</h3>
              <ul className={styles.skillList}>
                {group.skills.map((skill, idx) => (
                  <li key={idx} className={styles.skillItem}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Connect</h2>
        <p className={styles.ctaText}>
          Interested in collaborating or learning more about my work?
        </p>
        <Link to="/contact" style={{
          padding: '0.875rem 2rem',
          background: 'var(--violet)',
          color: 'var(--text)',
          borderRadius: 'var(--radius-control)',
          fontWeight: '600',
          display: 'inline-block'
        }}>
          Get in Touch
        </Link>
      </section>
    </PageWrapper>
  );
}
