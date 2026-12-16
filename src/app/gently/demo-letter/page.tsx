import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import letter from './letter.module.css';
import { RiArrowLeftLine, RiTimeLine, RiShieldCheckLine, RiArrowRightLine } from '@remixicon/react';
import DemoForm from '../demo/demo-form';
import GentlyCta from '../gently-cta';
import BlueTexture from '../blue-texture';
import ForwardFooter from '../forward-footer';
import s from '../demo/demo.module.css';

export const metadata: Metadata = { title: 'Book a demo | Gently', description: 'See how Gently turns public signals into thoughtful physical touches and warm conversations.' };

export default function GentlyLetterDemoPage() {
  return <><main className={s.page}>
    <header className={s.nav}>
      <Link href="/" className={s.brand} aria-label="Gently home"><Image className={letter.brandLogo} src="/gently/logo-orange.png" alt="Gently" width={2172} height={724} priority sizes="(max-width: 800px) 96px, 114px" /></Link>
      <Link href="/"><RiArrowLeftLine size={18} /> Back to Gently</Link>
    </header>
    <section className={`${s.layout} ${letter.layout}`} aria-labelledby="demo-title">
      <div className={letter.texture} aria-hidden="true"><BlueTexture /></div>
      <div className={`${s.story} ${letter.story}`}>
        <span className={s.eyebrow}>THE HUMAN TOUCH LAYER</span>
        <h1 id="demo-title">Less cold outreach.<br /><span>More real conversations.</span></h1>
        <p>See how the right signal becomes a personal touch. Bring your target list. We’ll walk through the moment, the message and the send.</p>
        <div className={`${s.visual} ${letter.visual}`}>
          <Image src="/gently/cta/gift-envelope.png" alt="A personal letter wrapped in Gently’s blue ribbon" width={1916} height={821} priority sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className={s.steps}><span>01 / Find the signal</span><RiArrowRightLine size={16} /><span>02 / Make it personal</span><RiArrowRightLine size={16} /><span>03 / Start talking</span></div>
      </div>
      <div className={`${s.booking} ${letter.booking}`}>
        <span className={s.eyebrow}>LET’S MAKE IT PERSONAL</span>
        <h2>See Gently in action.</h2>
        <p>A walkthrough built around your team, your prospects and your next campaign.</p>
        <div className={s.details}><span><RiTimeLine size={18} />30-minute demo</span><span><RiShieldCheckLine size={18} />No commitment</span></div>
        <DemoForm />
        <div className={s.contact}>Prefer email? <a href="mailto:hello@gently.ai">hello@gently.ai</a></div>
      </div>
    </section>
  </main><div className={letter.desktopCta}><GentlyCta /></div><ForwardFooter /></>;
}
