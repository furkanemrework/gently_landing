import Image from 'next/image';
import Link from 'next/link';
import { RiArrowRightUpLine } from '@remixicon/react';
import BlueTexture from './blue-texture';
import s from './gently-cta.module.css';

export default function GentlyCta() {
  return <div className={s.shell}><section id="gently-cta" className={s.cta} aria-labelledby="gently-cta-title">
    <BlueTexture />
    <div className={s.copy}>
      <span>YOUR NEXT CONVERSATION STARTS HERE</span>
      <h2 id="gently-cta-title">Ready to send<br />your first touch?</h2>
      <p>Turn the right signal into a thoughtful letter, a founder gift, and a conversation worth having.</p>
      <Link href="/gently/demo-letter">Book a demo <RiArrowRightUpLine /></Link>
    </div>
    <div className={s.art} aria-hidden="true">
      <Image src="/gently/cta/gift-envelope.png" alt="" width={1916} height={821} sizes="(max-width: 760px) 120vw, 68vw" />
    </div>
  </section></div>;
}
