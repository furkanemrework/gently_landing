import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import styles from './gently/career-agent.module.css';
import GentlyStory from './gently/gently-story';
import ForwardFooter from './gently/forward-footer';
import BlueTexture from './gently/blue-texture';
import GentlyCta from './gently/gently-cta';
import GentlyFaq from './gently/gently-faq';
import FamilyButtonDemo from './gently/send-planner';
import typography from './gently/home-typography.module.css';
import EcosystemLogos from './gently/ecosystem-logos';

export const metadata: Metadata = {
  title: 'Gently | The human touch layer for B2B outbound',
  description: 'Turn cold signals into warm conversations with timely, personal letters and thoughtful physical touches.',
};

const navigation = [
  ['Workflow', '#story-workflow'],
  ['Platform', '#story-platform'],
  ['Security', '#story-security'],
  ['Customers', '#story-customers'],
];

export default function CareerAgentPage() {
  return (
    <main className={`${styles.page} ${typography.root}`}>
      <header className={styles.navigation}>
        <Link className={styles.brand} href="/" aria-label="Gently home">
          <Image className={styles.brandLogo} src="/gently/logo-orange.png" alt="Gently" width={2172} height={724} priority sizes="(max-width: 760px) 96px, 114px" />
        </Link>

        <nav className={styles.links} aria-label="Primary navigation">
          {navigation.map(([item, href]) => (
            <a href={href} key={item}>
              {item}
            </a>
          ))}
        </nav>

        <div className={styles.accountActions}>
          <Link href="#story-workflow">How it works</Link>
          <Link href="/gently/trends">Explore trends</Link>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="career-agent-title">
        <BlueTexture />
        <div className={styles.ribbon} aria-hidden="true">
          <svg className={styles.bow} viewBox="0 0 280 190" fill="none">
            <defs>
              <linearGradient id="forward-bow-color" x1="0" y1="0" x2="280" y2="190" gradientUnits="userSpaceOnUse">
                <stop stopColor="#b368c7" />
                <stop offset="1" stopColor="#7587dd" />
              </linearGradient>
            </defs>
            <path d="M140 85C109 47 45 -20 12 14C-22 55 47 86 140 85C169 48 235 -24 268 12C303 51 238 84 140 85ZM140 85L3 185M140 85L269 183" stroke="url(#forward-bow-color)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className={styles.copy}>
          <h1 id="career-agent-title">
            Turn cold signals
            <br />
            into warm meetings.
          </h1>
          <p>
            Replace generic cold outreach with physical, personalized touches, built around the moment your prospect has a reason to care.
          </p>
          <div className={styles.actions}>
            <Link href="/gently/demo-letter">
              Plan your first touch
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M2 10h16m-6.5-6.5L18 10l-6.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <div className={styles.trust}>The human touch layer for B2B outbound.</div>
        </div>

      </section>
      <EcosystemLogos />
      <GentlyStory />
      <GentlyFaq />
      <GentlyCta />
      <ForwardFooter />
      <FamilyButtonDemo />
    </main>
  );
}
