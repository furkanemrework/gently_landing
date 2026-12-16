'use client';

import Image from 'next/image';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { RiArrowRightUpLine, RiCheckLine, RiGiftLine, RiSearchLine, RiCalendarLine, RiMailLine, RiShieldCheckLine, RiBarChartFill, RiApps2Fill, RiRouteLine, RiChat1Line, RiMenuLine, RiPercentLine } from '@remixicon/react';
import layout from './platform-story.module.css';
import s from './gently-story.module.css';
import CustomerStories, { type CustomerStory } from '../scouter/customer-stories';
import GentlyMark from './gently-mark';
import SignalCollection from './signal-collection';
import BlueTexture from './blue-texture';
import { RiPencilFill } from '@remixicon/react';

function EcosystemAudience() {
  return <div className={layout.founderIntro}>
    <span className={layout.impactEyebrow}>EMERGING FOUNDERS</span>
    <p className={layout.scaleLead}>Emerging founders choose whether to participate and receive support on their own terms.</p>
  </div>;
}

function WrittenNote({ lines }: { lines: string[] }) {
  const [count, setCount] = useState(0);
  const total = lines.join('').length;
  useEffect(() => {
    const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    const timer = window.setInterval(() => {
      const next = instant ? total : Math.min(total, Math.floor((performance.now() - start) / 32));
      setCount(next);
      if (next === total) window.clearInterval(timer);
    }, 32);
    return () => window.clearInterval(timer);
  }, [total]);

  return <div className={s.adventNoteLines} aria-label={lines.join(' ')}>{lines.map((line, index) => {
    const offset = lines.slice(0, index).join('').length;
    const visible = Math.max(0, Math.min(line.length, count - offset));
    const writing = count >= offset && count < offset + line.length;
    return <p className={s.hand} key={line} aria-hidden="true"><span className={s.writtenText}>{line.slice(0, visible)}{writing && <span className={s.writingPen}><RiPencilFill /></span>}<span style={{ visibility: 'hidden' }}>{line.slice(visible)}</span></span></p>;
  })}</div>;
}

const steps = [
  ['Signal', 'Find a reason to reach out.', 'A launch, new office or funding announcement gives your target account a relevant moment. Gently turns that context into a personal introduction.'],
  ['Send', 'A personal letter, on its way.', 'Approve the recipient and your message. Gently prepares, seals, and sends a thoughtful letter straight to their desk.'],
  ['Open', 'An envelope worth opening.', 'A personal introduction, sealed just for them. Lift the flap to discover a note written around a moment that matters.'],
  ['Letter', 'Words that feel personal.', 'Acknowledge their milestone, share a relevant idea, and invite a conversation. A thoughtful note gives them a reason to reply, with no pressure.'],
  ['Meeting', 'Choose a day. Make time to talk.', 'If the invitation feels right, the recipient picks a day and a twenty-minute slot. A thoughtful first impression becomes a booked conversation.'],
];
const stepHighlights = [
  [[RiSearchLine, 'Spot a relevant launch, move or funding round'], [RiBarChartFill, 'Turn public signals into a timely introduction']],
  [[RiCheckLine, 'Approve the recipient and personal message'], [RiMailLine, 'Send a sealed letter straight to their desk']],
  [[RiMailLine, 'An envelope prepared for one person'], [RiGiftLine, 'A thoughtful first impression, ready to unfold']],
  [[RiPencilFill, 'A personal note shaped around their milestone'], [RiChat1Line, 'A relevant invitation with no pressure to reply']],
  [[RiCalendarLine, 'A day and time chosen by the recipient'], [RiChat1Line, 'A focused twenty-minute conversation']],
] as const;
const mobileHighlights = [
  ['Spot a relevant business signal', 'Find the right moment to connect'],
  ['Approve your personal message', 'Send a letter straight to their desk'],
  ['An envelope made for one person', 'A thoughtful first impression'],
  ['A note shaped around their milestone', 'An invitation with no pressure'],
  ['Let the recipient choose a time', 'Start a twenty-minute conversation'],
];

function WorkflowHeading() {
  return <div className={s.intro}><span className={s.eyebrow}>HOW IT WORKS</span><h2>From a cold signal.<br /><span>To a warm conversation.</span></h2></div>;
}
const chapters = ['Workflow', 'Platform', 'Scale', 'Security', 'Customers'];
const customerStories: CustomerStory[] = [
  { company: 'Notion', name: 'Keith Jones', role: 'GTM Systems Lead', cardImage: '/customer-card-keith.png', imageWidth: 1060, imageHeight: 1484, color: '#cce600' },
  { company: 'Vanta', name: 'Stevie Case', role: 'Chief Revenue Officer', cardImage: '/customer-card-vanta.png', imageWidth: 1060, imageHeight: 1484, color: '#ff7015' },
  { company: 'Bolt', name: 'Eric Sim', role: 'Head of Revenue Operations', cardImage: '/customer-card-bolt.png', imageWidth: 1060, imageHeight: 1484, color: '#8d6bff' },
  { company: 'Webflow', name: 'Erin Lee', role: 'Head of Partner Marketing', cardImage: '/customer-card-webflow.png', imageWidth: 1045, imageHeight: 1505, color: '#ffd200' },
  { company: 'Ramp', name: 'Talia Brooks', role: 'Head of People Operations', cardImage: '/customer-card-ramp.png', imageWidth: 1076, imageHeight: 1462, color: '#163cae' },
];
const clamp = (n: number) => Math.min(1, Math.max(0, n));
// The signal is already visible on entry, so it needs less scroll than the letter.
const scrollToProgress = (position: number) => position < .11 ? position / .11 : 1 + (position - .11) / .89 * 3.99;
const progressToScroll = (value: number) => value < 1 ? value * .11 : .11 + (value - 1) / 3.99 * .89;
const range = (value: number, start: number, end: number) => clamp((value - start) / (end - start));

function Action({ children, href = '/gently/demo-letter' }: { children: React.ReactNode; href?: string }) {
  return <a className={layout.action} href={href}>{children}<RiArrowRightUpLine size={16} /></a>;
}

// Adapted from the supplied stacked directory: the drawer stays local to the demo.
function GentlyLetter({ progress, step }: { progress: number; step: number }) {
  const smooth = (value: number) => value * value * (3 - 2 * value);
  const opening = step >= 3 ? 1 : smooth(range(progress, 2.12, 2.52));
  const reveal = step >= 3 ? 1 : smooth(range(progress, 2.54, 2.94));
  const unseal = step >= 3 ? 1 : smooth(range(progress, 2, 2.12));
  const noteLines = [
    'Hi Alex,',
    'Congratulations on your new office.',
    'A new chapter deserves more than',
    'another email in your inbox.',
    'We have an idea for your growing team.',
    'If it resonates, let’s find time to talk.',
    'Warmly, Gently',
  ];
  return <div className={s.letterStage} data-letter={step === 3}>
    <div className={s.mailEnvelope} style={{ '--opening': opening, '--reveal': reveal } as CSSProperties}>
      <div className={s.mailBack}><BlueTexture /></div>
      <div className={s.mailPaper}><BlueTexture /><span>A NOTE, JUST FOR YOU</span><strong>Hi Alex,</strong><p>Here’s to your next chapter.</p><i /><i /><i /></div>
      <div className={s.mailFront}><BlueTexture /><span>PERSONAL &amp; THOUGHTFUL</span><strong>Gently</strong></div>
      <div className={s.mailFlap} style={{ zIndex: opening > .5 ? 0 : 4 }}><BlueTexture /></div>
      <span className={s.mailSeal} style={{ opacity: 1 - unseal, transform: `translate(-50%, ${-50 - unseal * 35}%) rotate(${-unseal * 12}deg) scale(${1 + unseal * .12})` }} aria-hidden="true">
        <svg viewBox="18 10 129 132"><GentlyMark /></svg>
      </span>
    </div>
    {step === 3 && <div className={s.adventNote}>
      <div className={s.adventNoteHeader}><strong>Gently</strong><span>A PERSONAL NOTE</span></div>
      <WrittenNote lines={noteLines} />
      <div className={s.adventNoteFooter}><span>MADE FOR ONE PERSON</span><span>ILLUSTRATIVE</span></div>
    </div>}
    {step === 3 && <div className={s.mailCaption}>A personal note. A reason to reply.</div>}
  </div>;
}

function Envelope({ progress, step }: { progress: number; step: number }) {
  const dateSelected = progress >= 4.2;
  const timeSelected = progress >= 4.48;
  const booked = progress >= 4.76;
  return <div className={s.stage} data-step={step}>
    {step === 0 && <SignalCollection />}
    {step >= 1 && step <= 3 && <GentlyLetter progress={progress} step={step} />}
    {step === 4 && <div className={s.booking} data-complete={booked}>
      <div className={s.bookingForm} aria-hidden={booked}>
      <div className={s.bookingHeader}><RiCalendarLine size={24} /><span>Gently / A first conversation</span><small>20 min · Video call</small></div>
      <h4>{booked ? 'You are booked.' : 'Find a time that works.'}</h4>
      <div className={s.calendarLabel}>NOVEMBER 2026 <small>Illustrative calendar</small></div>
      <div className={s.week}>{['MON','TUE','WED','THU','FRI'].map(day => <span key={day}>{day}</span>)}</div>
      <div className={s.dates}>{[9,10,11,12,13].map(day => <span key={day} data-selected={dateSelected && day === 11}>{day}</span>)}</div>
      <div className={s.times}>{['10:00','11:30','14:00'].map(time => <span key={time} data-selected={timeSelected && time === '11:30'}>{time}</span>)}</div>
      <div className={s.booked} data-booked={booked}>{booked ? <><RiCheckLine size={24} /><div><strong>Meeting booked</strong><small>Wed, Nov 11 · 11:30–11:50 · UTC</small></div></> : <span>{timeSelected ? 'Confirming your time…' : dateSelected ? 'Wednesday selected. Choose a time.' : 'Choose a day to begin.'}</span>}</div>
      </div>
      <div className={s.bookingSuccess} aria-hidden={!booked}>
        <span className={s.successIcon}><RiCheckLine size={32} /></span>
        <span className={s.successEyebrow}>A CONNECTION BEGINS</span>
        <strong>Meeting booked</strong>
        <p>A thoughtful touch.<br />A real conversation.</p>
        <span className={s.successDetails}>Wed, Nov 11 · 11:30–11:50 UTC<br />20 min · Video call</span>
      </div>
    </div>}
  </div>;
}

export default function GentlyStory() {
  const root = useRef<HTMLDivElement>(null);
  const journey = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('workflow');
  const [progress, setProgress] = useState(0);
  const reducedMotion = useRef(false);
  const step = Math.min(4, Math.floor(progress));

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const changeMotion = () => { reducedMotion.current = media.matches; };
    changeMotion();
    media.addEventListener('change', changeMotion);
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = 'workflow';
      root.current?.querySelectorAll<HTMLElement>('[data-chapter]').forEach(section => { if (section.getBoundingClientRect().top <= window.innerHeight * .35) current = section.dataset.chapter!; });
      setActive(current);
      const node = journey.current;
      if (node && !reducedMotion.current) setProgress(scrollToProgress(clamp(-node.getBoundingClientRect().top / Math.max(1, node.offsetHeight - window.innerHeight))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); media.removeEventListener('change', changeMotion); };
  }, []);

  const goToStep = (index: number) => {
    if (reducedMotion.current) { setProgress(index + .8); return; }
    const node = journey.current;
    if (node) window.scrollTo({ top: window.scrollY + node.getBoundingClientRect().top + (node.offsetHeight - window.innerHeight) * progressToScroll(index + .56), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return <div ref={root} className={`${layout.story} ${s.story} ${layout[active + 'Theme']}`}>
    <aside className={layout.rail} aria-label="Explore Gently">{chapters.map(chapter => <a key={chapter} href={`#story-${chapter.toLowerCase()}`} aria-current={active === chapter.toLowerCase() ? 'location' : undefined}>{chapter}</a>)}</aside>
    <section id="story-workflow" data-chapter="workflow" data-step={step} className={s.workflow}>
      <div ref={journey} id="gently-letter-journey" className={s.journey}>
        <div className={s.sticky}>
          <WorkflowHeading />
          <div className={`${s.stepCopy} ${layout.productCopy} ${layout.meetingCopy}`}>
            <h3>{steps[step][1]}</h3>
            <ul className={layout.features}>
              {stepHighlights[step].map(([Icon, text], index) => <li key={text}><Icon aria-hidden="true" /><strong><span className={s.desktopText}>{text}</span><span className={s.mobileText}>{mobileHighlights[step][index]}</span></strong></li>)}
            </ul>
            {step === 4 && <Action>See your pipeline come alive</Action>}
          </div>
          <div className={s.scene}>
            <Envelope progress={progress} step={step} />

          </div>
          <nav className={s.stepControls} aria-label="Letter journey stages">{steps.map(([name], index) => <button key={name} aria-label={`Step ${index + 1}: ${name}`} aria-current={index === step ? 'step' : undefined} aria-pressed={index === step} onClick={() => goToStep(index)}><span className={s.stepName}>{name}</span><span className={s.stepTrack}><i style={{ transform: `scaleX(${clamp(progress - index)})` }} /></span></button>)}</nav>
        </div>
      </div>
    </section>
    <section id="story-platform" data-chapter="platform" className={`${layout.chapter} ${layout.platform} ${s.platform}`}>
      <h2>One human touch layer.<br /><span>Three ways to make it personal.</span></h2>
      <div className={layout.productRow}><div className={`${s.platformArtwork} ${s.signalArtwork}`}><Image width={820} height={625} sizes="(max-width: 760px) 90vw, 460px" src="/gently/platform/signal-score.png" alt="Signal Score profile and public signal illustration" /></div><div className={layout.productCopy}><h3>Signal Score</h3><p>Signal Score gives every prospect on your list an AI-built readiness profile covering background, recent activity, and timing. You see exactly which public signals drove the score and why now is, or isn’t, the right moment to reach out.</p><ul className={layout.features}><li><RiBarChartFill /><strong>Person and company signals in one view</strong></li><li><RiApps2Fill /><strong>Transparent score reasoning with sources</strong></li><li><RiRouteLine /><strong>Clear next-step suggestions</strong></li></ul><Action href="/gently/demo-letter">Explore Signal Score</Action></div></div>
      <div className={layout.productRow}><div className={`${s.platformArtwork} ${s.matchArtwork}`}><Image width={820} height={625} sizes="(max-width: 760px) 90vw, 460px" src="/gently/platform/touch-match.png" alt="Touch Match letters and regional matching illustration" /></div><div className={layout.productCopy}><h3>Touch Match</h3><p>Touch Match compares each prospect against their region, role, industry, and the signal that triggered the send. It then picks the letter theme, message tone, and founder shortlist that fit, with a clear reason for every choice.</p><ul className={layout.features}><li><RiChat1Line /><strong>Theme and tone matching</strong></li><li><RiMenuLine /><strong>Local founder shortlist by city and sector</strong></li><li><RiPercentLine /><strong>Ranked suggestions with reasons</strong></li></ul><Action href="/gently/demo-letter">Explore Touch Match</Action></div></div>
      <div className={layout.productRow}><div className={`${s.platformArtwork} ${s.consoleArtwork}`}><Image width={820} height={625} sizes="(max-width: 760px) 90vw, 460px" src="/gently/platform/gently-console.png" alt="Gently Console letter status timeline illustration" /></div><div className={layout.productCopy}><h3>Gently Console</h3><p>Gently Console is your team’s home base. Track credits, see which letters were opened, manage founder gifts and meeting requests, and build a verified record of what your outreach actually produced.</p><ul className={layout.features}><li><RiSearchLine /><strong>Credit balance and gift reserve</strong></li><li><RiShieldCheckLine /><strong>Letter status from sent to meeting booked</strong></li><li><RiRouteLine /><strong>Verified outreach record</strong></li></ul><Action href="/gently/demo-letter">Explore Gently Console</Action></div></div>
    </section>
    <section id="story-scale" data-chapter="scale" className={`${layout.chapter} ${layout.scale}`}>
        <span className={layout.impactEyebrow}>VALUE THAT CIRCULATES</span>
        <h2>Support a founder.<br /><span>Grow the ecosystem together.</span></h2>
        <p className={layout.scaleLead}>A personal letter for your prospect. An opt-in gift for an emerging founder. Put your outreach budget to work beyond the first conversation.</p>
        <div className={layout.impactAction}>
          <Action>Explore founder support</Action>
          <p className={layout.impactActionNote}>Talk through your first campaign with us.</p>
        </div>
      <EcosystemAudience />
      <div className={layout.ecosystemFlow}>
        <div className={layout.flowColumn}>
        <h3>Turn outreach into founder support</h3>
        <ol className={layout.flowSteps} aria-label="Turn outreach into founder support">
          <li>Your letter invites a conversation</li>
          <li>Your prospect chooses a founder</li>
          <li>The founder accepts the gift</li>
        </ol>
        </div>
        <div className={layout.flowColumn}>
        <h3>Keep value in the ecosystem</h3>
        <ol className={layout.flowSteps} aria-label="Keep value in the ecosystem">
          <li>Support reaches someone building</li>
          <li>New connections cross networks</li>
          <li>Each campaign opens another opportunity</li>
        </ol>
        </div>
      </div>
      <p className={layout.impactDisclaimer}>Gifts go to founders, not prospects or their companies. Participation is optional and never a condition for a meeting.</p>
    </section>
    <section id="story-security" data-chapter="security" className={`${layout.chapter} ${layout.security}`}>
      <h2>Built on consent. <span>Protected by design at every step.</span></h2>
      <p className={layout.securityLead}>Gently only works when senders, recipients and founders trust it.<br />Consent, privacy and data control are built into every part of the program.</p>
      <div className={layout.seals} aria-label="Consent, encryption, and audit protections">
        {['CONSENT', 'ENCRYPT', 'AUDIT'].map(label => <span key={label}><RiShieldCheckLine size={22} /><small>{label}</small></span>)}
      </div>
      <div className={layout.securityGrid}>{[
        ['Founder-first gifting', 'Founders choose whether to participate and what opportunities they want to be part of. Every gift is opt-in, ensuring support reaches founders who genuinely welcome it.'],
        ['Double confirmation', 'No gift ships until the recipient chooses and the founder accepts.'],
        ['Reserved, never wasted', 'Gift budget is held at send and only charged when a founder is chosen. Unused budget is released after 30 days.'],
        ['Public signals only', 'Every signal comes from public sources, and you can see where it came from.'],
      ].map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
    </section>
    <div id="story-customers" data-chapter="customers" className={s.customerSection}><CustomerStories stories={customerStories} showImageDetails={false} /></div>
  </div>;
}
