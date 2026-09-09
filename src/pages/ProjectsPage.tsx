import { Link } from 'react-router-dom';
import { PageWrapper } from '../components/layout/PageWrapper';
import { projects } from '../content/projects';
import styles from './ProjectsPage.module.css';

export function ProjectsPage() {
  return (
    <PageWrapper>
      <div className={styles.header}>
        <h1 className={styles.title}>Projects</h1>
        <p className={styles.subtitle}>
          A collection of intelligent systems, compilers, and AI applications
        </p>
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className={styles.projectCard}
          >
            <div className={styles.projectHeader}>
              <span className={styles.category}>{project.category}</span>
              {project.linkStatus === 'coming-soon' && (
                <span className={styles.comingSoon}>Coming Soon</span>
              )}
            </div>
            <h2 className={styles.projectTitle}>{project.title}</h2>
            <p className={styles.tagline}>{project.tagline}</p>
            <p className={styles.problem}><strong>Problem:</strong> {project.problem}</p>
            <p className={styles.evidence}>{project.evidence}</p>
            <div className={styles.techTags}>
              {project.technologies.map((tech, idx) => (
                <span key={idx} className={styles.techTag}>{tech}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </PageWrapper>
  );
}
