'use client';

import Image from 'next/image';

import { useEffect, useRef, useState } from 'react';
import { RiPauseLine, RiPlayLine } from '@remixicon/react';
import s from './ecosystem-logos.module.css';

const brands = [
  ['notion', 'Notion'], ['vanta', 'Vanta'], ['bolt', 'Bolt'],
  ['webflow', 'Webflow'], ['ramp', 'Ramp'], ['lovable', 'Lovable'],
  ['linear', 'Linear'], ['vercel', 'Vercel'], ['supabase', 'Supabase'],
  ['cursor', 'Cursor'], ['figma', 'Figma'], ['framer', 'Framer'],
  ['raycast', 'Raycast'], ['resend', 'Resend'], ['replit', 'Replit'],
  ['loom', 'Loom'], ['slack', 'Slack'], ['github', 'GitHub'],
] as const;

export default function EcosystemLogos() {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => { observer.disconnect(); preference.removeEventListener('change', update); };
  }, []);

  const stopped = paused || reduced;
  return <section ref={ref} className={s.band} aria-labelledby="gently-logo-band-title" data-paused={stopped || !visible}>
    <div className={s.heading}>
      <p id="gently-logo-band-title">Reach the teams shaping modern B2B.</p>
      {!reduced && <button className={s.pause} type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play logo animation' : 'Pause logo animation'} title={paused ? 'Play logo animation' : 'Pause logo animation'}>{paused ? <RiPlayLine size={17} /> : <RiPauseLine size={17} />}</button>}
    </div>
    <div className={s.marquee}>
      <div className={s.track}>
        {[0, 1].map(copy => <ul key={copy} aria-label={copy === 0 ? 'Teams in the B2B ecosystem' : undefined} aria-hidden={copy === 1 ? true : undefined}>
          {brands.map(([slug, name]) => <li key={slug}><Image unoptimized src={`/gently/brands/${slug}.svg`} alt={copy === 0 ? name : ''} width={116} height={36} /></li>)}
        </ul>)}
      </div>
    </div>
  </section>;
}
