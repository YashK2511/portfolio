import { useParams, Link, Navigate } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { projects } from '../content/projects';
import styles from './ProjectDetailPage.module.css';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <PageWrapper narrow>
      <div className={styles.backLink}>
        <Link to="/projects">&larr; Back to Projects</Link>
      </div>

      <header className={styles.header}>
        <div className={styles.meta}>
          <span className={styles.category}>{project.category}</span>
          {project.linkStatus === 'coming-soon' && (
            <span className={styles.statusBadge}>Source Coming Soon</span>
          )}
        </div>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.tagline}>{project.tagline}</p>
      </header>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Overview</h2>
        <p className={styles.text}>{project.details?.overview || project.built}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>The Problem</h2>
        <p className={styles.text}>{project.problem}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Evidence & Impact</h2>
        <div className={styles.evidenceBox}>
          <p className={styles.evidenceText}>{project.evidence}</p>
        </div>
      </section>

      {project.details?.keyHighlights && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Highlights</h2>
          <ul className={styles.list}>
            {project.details.keyHighlights.map((highlight, index) => (
              <li key={index} className={styles.listItem}>{highlight}</li>
            ))}
          </ul>
        </section>
      )}

      {project.details?.technicalArchitecture && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Technical Architecture</h2>
          <ul className={styles.list}>
            {project.details.technicalArchitecture.map((item, index) => (
              <li key={index} className={styles.listItem}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Technologies Used</h2>
        <div className={styles.techTags}>
          {project.technologies.map((tech, index) => (
            <span key={index} className={styles.techTag}>{tech}</span>
          ))}
        </div>
      </section>

      <div className={styles.actions}>
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryButton}
          >
            View Source Code
          </a>
        ) : (
          <button disabled className={styles.disabledButton}>
            Source Code (Coming Soon)
          </button>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.secondaryButton}
          >
            Live Demo
          </a>
        )}
      </div>
    </PageWrapper>
  );
}
