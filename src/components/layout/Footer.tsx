import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.branding}>
            <div className={styles.name}>Yash Kamble</div>
            <div className={styles.tagline}>AI & Data Science</div>
          </div>

          <nav className={styles.links}>
            <Link to="/" className={styles.link}>Home</Link>
            <Link to="/projects" className={styles.link}>Projects</Link>
            <Link to="/experience" className={styles.link}>Experience</Link>
            <Link to="/about" className={styles.link}>About</Link>
            <Link to="/contact" className={styles.link}>Contact</Link>
          </nav>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © {currentYear} Yash Kamble. Built with React & TypeScript.
          </div>
        </div>
      </div>
    </footer>
  );
}
