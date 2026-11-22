import styles from './footer.module.scss';
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
          <div className={styles.mainData}>
            <p className={styles.name}>Dariel Fernández</p>
            <p className={styles.sfe }>Software Engineer · Full-Stack Developer</p>
          </div>
          
          <div className={styles.column}>
            <p className={styles.columnTitle}>Networks</p>
            <a className={styles.personalLinks} href="https://github.com/Darielfernandezdaniel/" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className={styles.personalLinks} href="https://www.linkedin.com/in/dariel-fernandez-003618288/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
      </div>
      <div className={styles.rightReserved}>© 2026 Masterias Corp. All Rights Reserved.</div>
    </footer>
  );
}