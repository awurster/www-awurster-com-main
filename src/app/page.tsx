import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail, FiArrowUpRight } from 'react-icons/fi';
import styles from './portfolio.module.css';

export default function Home() {
  return <main className={styles.desktop}>
    <div className={styles.window}>
      <header><span aria-hidden="true"/><h1>awurster.com</h1><span aria-hidden="true"/></header>
      <Link href="/tocar" className={styles.project}>
        <div className={styles.scene}><div className={styles.art} aria-hidden="true" /></div>
        <div className={styles.row}>
          <svg width="37" height="36" viewBox="0 0 37 36" aria-hidden="true">
            {[8,18,30,14,24,12,6].map((h,i)=><rect key={i} x={i*5.5} y={18-h/2} width="3.5" height={h} fill="currentColor"/>)}
          </svg>
          <strong>Tocar</strong><span>Interactive instrument</span><FiArrowUpRight size={32}/>
        </div>
      </Link>
    </div>
    <nav aria-label="Social and contact">
      <a href="https://www.linkedin.com/in/awurster-sec/" aria-label="LinkedIn" title="LinkedIn"><FaLinkedin/></a>
      <a href="https://github.com/awurster" aria-label="GitHub" title="GitHub"><FaGithub/></a>
      <a href="mailto:contact@awurster.com" aria-label="Contact" title="Contact"><FiMail/></a>
    </nav>
  </main>;
}
