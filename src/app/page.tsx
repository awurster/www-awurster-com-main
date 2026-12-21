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
      <a href="/flow" className={styles.project}>
        <div className={styles.row}>
          <svg width="37" height="36" viewBox="0 0 37 36" aria-hidden="true">
            {[0,1,2,3].map(row => [0,1,2,3,4].map(col =>
              <rect key={row*5+col} x={col*7.5} y={4+row*7.5} width="6" height="6" rx="1" fill="currentColor" opacity={(row+col)%3===0 || row===3 ? 1 : .28}/>
            ))}
          </svg>
          <strong>Flow</strong><span>Four-track sampler &amp; sequencer · Shipped</span><FiArrowUpRight size={32}/>
        </div>
      </a>
      <a href="/log-lab/" className={styles.project}>
        <div className={styles.row}>
          <svg width="37" height="36" viewBox="0 0 37 36" aria-hidden="true">
            <path d="M3 8h31M3 17h31M3 26h31" stroke="currentColor" strokeWidth="2" fill="none"/>
            {[8,18,28].map((x,i)=><circle key={x} cx={x} cy={8+i*9} r="3" fill="currentColor"/>)}
          </svg>
          <strong>LogLab</strong><span>Local log investigation · Prototype</span><FiArrowUpRight size={32}/>
        </div>
      </a>
    </div>
    <nav aria-label="Social and contact">
      <a href="https://www.linkedin.com/in/awurster-sec/" aria-label="LinkedIn" title="LinkedIn"><FaLinkedin/></a>
      <a href="https://github.com/awurster" aria-label="GitHub" title="GitHub"><FaGithub/></a>
      <a href="mailto:contact@awurster.com" aria-label="Contact" title="Contact"><FiMail/></a>
    </nav>
  </main>;
}
