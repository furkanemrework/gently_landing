'use client';

import { useId, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import GentlyMark from './gently-mark';
import s from './signal-collection.module.css';

export default function SignalCollection() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const id = useId().replace(/:/g, '');
  const animate = visible && !reduced;
  return <div ref={ref} className={s.collection}>
    <svg viewBox="0 0 1000 870" role="img" aria-label="Profiles following your company, active in your space and engaging with competitors flow into an open collection box">
      <defs>
        <clipPath id={`${id}-frame`}><rect width="1000" height="870" /></clipPath>
        <clipPath id={`${id}-avatar`}><rect x="-42" y="-42" width="84" height="84" rx="24" /></clipPath>
        <linearGradient id={`${id}-label`} x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#ffe5dc" /></linearGradient>
        <pattern id={`${id}-pattern`} width="36" height="42" patternUnits="userSpaceOnUse"><path d="M0 10 18 0 36 10 18 21ZM0 10V32L18 42V21M18 42 36 32V10" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1" /></pattern>
        <filter id={`${id}-shadow`} x="-35%" y="-35%" width="170%" height="180%"><feDropShadow dx="0" dy="5" stdDeviation="7" floodOpacity=".12" /></filter>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <path d="M160 310V315Q160 360 207 360H311Q361 360 361 412V485M482 120V482M786 310Q786 360 740 360H640Q586 360 586 412V485" fill="none" stroke="#f9dcd3" strokeWidth="2" />
        {['M160 310V315Q160 360 207 360H311Q361 360 361 412V485','M482 120V482','M786 310Q786 360 740 360H640Q586 360 586 412V485'].map((d,i) => <path key={d} d={d} fill="none" stroke="#ff9b83" strokeWidth="3" pathLength="100" strokeDasharray="25 75" strokeDashoffset={i*20}>{animate && <animate attributeName="stroke-dashoffset" from="100" to="-100" dur="4s" repeatCount="indefinite" />}</path>)}
        {[0,1].map(side => Array.from({length: 7}, (_,i) => {
          const x = side ? 960 - i*91 : 30+i*65;
          const y = i<3 ? 180 : 180+(i-2)*75;
          return <g key={`${side}-${i}`} transform={animate ? undefined : `translate(${x} ${y})`}>
            {animate && <animateMotion path={side ? 'M1080 240C900 30 620 60 558 330L540 520' : 'M-100 240C80 30 340 60 385 330L410 520'} dur="9s" begin={`${-i*1.28}s`} repeatCount="indefinite" calcMode="paced" />}
            <rect x="-44" y="-44" width="88" height="88" rx="26" fill="#f0f1ef" filter={`url(#${id}-shadow)`} />
            <image href={`/gently/signal-portraits/${(i+side*3)%8}.png`} x="-42" y="-42" width="84" height="84" clipPath={`url(#${id}-avatar)`} />
          </g>;
        }))}
        {[[64,260,210,'Follows your company'],[386,62,192,'Active in your space'],[666,260,228,'Competitor engagement']].map(([x,y,w,label]) => <g key={label} transform={`translate(${x} ${y})`}><rect width={w} height="62" rx="22" fill={`url(#${id}-label)`} /><text x={Number(w)/2} y="34" textAnchor="middle" fill="#181514" fontFamily="Arial, sans-serif" fontSize="18">{label}</text><circle cx={Number(w)/2} cy="53" r="6" fill="#fff7f2" stroke="#fa7654" strokeWidth="2.5" /></g>)}
        <path d="M305 448 345 427H612L660 448V801H305Z" fill="#939593" />
        <path d="M305 448 227 371 290 373 347 427ZM612 427 673 373 736 371 660 448Z" fill="#d8d9d7" stroke="#d0d1cf" strokeWidth="2" />
        <path d="M305 448H660V801H305Z" fill="#d8d9d7" />
        <path d="M305 448H660V801H305Z" fill={`url(#${id}-pattern)`} />
        <path d="M305 448H660L707 545H260Z" fill="#d8d9d7" stroke="#d0d1cf" strokeWidth="2" strokeLinejoin="round" />
        <svg x="439" y="605" width="87" height="89" viewBox="18 10 129 132" fill="#646863">
          <GentlyMark />
        </svg>
      </g>
    </svg>
  </div>;
}
