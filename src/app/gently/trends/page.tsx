import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { RiArrowLeftLine } from '@remixicon/react';
import BlueTexture from '../blue-texture';
import ForwardFooter from '../forward-footer';
import s from '../demo/demo.module.css';
import letter from '../demo-letter/letter.module.css';
import TrendsForm from './trends-form';

export const metadata: Metadata = {
  title: 'Explore your next markets | Gently',
  description: 'Find a starting point for your next outreach campaign based on your industry, ideal customer and sending window.',
};

export default function TrendsPage() {
  return <><main className={s.page}>
    <header className={s.nav}>
      <Link href="/" className={s.brand} aria-label="Gently home"><Image className={letter.brandLogo} src="/gently/logo-orange.png" alt="Gently" width={2172} height={724} priority sizes="(max-width: 800px) 96px, 114px" /></Link>
      <Link href="/"><RiArrowLeftLine size={18} /> Back to Gently</Link>
    </header>
    <section className={`${s.layout} ${letter.layout}`} aria-labelledby="trends-title">
      <div className={letter.texture} aria-hidden="true"><BlueTexture /></div>
      <div className={`${s.story} ${letter.story}`}>
        <span className={s.eyebrow}>YOUR NEXT MARKET STARTS HERE</span>
        <h1 id="trends-title">The right audience.<br /><span>The right place to start.</span></h1>
        <p>Tell us who you want to reach and when. Explore suggested countries for your next personal outreach campaign.</p>
        <div className={`${s.visual} ${letter.visual}`}>
          <Image src="/gently/cta/gift-envelope.png" alt="A personal letter wrapped in Gently's blue ribbon" width={1916} height={821} priority sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
        <div className={s.steps} aria-hidden="true" />
      </div>
      <div className={`${s.booking} ${letter.booking}`}><TrendsForm /></div>
    </section>
  </main><ForwardFooter /></>;
}
