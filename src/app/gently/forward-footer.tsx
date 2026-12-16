import Image from 'next/image';
import Link from 'next/link';
import s from './forward-footer.module.css';

const columns = [
  { title: 'Product', links: [['How it works', '/#story-workflow'], ['Platform', '/#story-platform'], ['Security', '/#story-security']] },
  { title: 'Explore', links: [['Founder support', '/#story-scale'], ['Customers', '/#story-customers'], ['Explore trends', '/gently/trends']] },
  { title: 'Gently', links: [['Home', '/'], ['FAQ', '/#gently-faq'], ['Get a demo', '/gently/demo-letter']] },
];

export default function ForwardFooter() {
  return <footer id="footer" className={`gift-duplicate-footer gently-legacy-footer ${s.legacyFooter}`} aria-label="Gently footer"><div className="gift-duplicate-footer-inner">
    <div className="gift-footer-main">
      <Link href="/" className="gift-footer-brand" aria-label="Gently home"><Image className={s.brandLogo} src="/gently/logo-orange.png" alt="Gently" width={2172} height={724} sizes="(max-width: 639px) 120px, 150px" /></Link>
      <div className="gift-footer-columns">{columns.map(column => <section key={column.title}><h3>{column.title}</h3>{column.links.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}</section>)}</div>
      <Link href="/gently/demo-letter" className={s.demoButton}>Book a demo</Link>
    </div>
    <div className="gift-footer-art"><Image src="/gift-footer-landscape.png" alt="A gift connecting dark and bright worlds" width={1672} height={941} sizes="100vw" /><div className="gift-footer-bottom"><a href="mailto:hello@gently.ai">hello@gently.ai</a><small>2026 Gently © All rights reserved.</small></div></div>
  </div></footer>;
}
