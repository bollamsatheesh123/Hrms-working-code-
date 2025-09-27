import * as React from 'react';
import styles from './TopNav.module.scss';

const TopNav: React.FC = () => {
  return (
    <nav className={styles.navBar}>
      <a href="/sites/yoursite/Shared Documents" className={styles.link}>Documents</a>
      <a href="/sites/yoursite/Lists/Files" className={styles.link}>Files</a>
      <a href="/sites/yoursite/Lists/Folders" className={styles.link}>Folders</a>
      <a href="/sites/yoursite/Lists/Jobs" className={styles.link}>Jobs</a>
      <a href="/sites/yoursite/Lists/Employees" className={styles.link}>Employees</a>
      <a href="/sites/yoursite" className={styles.link}>Home</a>
    </nav>
  );
};

export default TopNav;
