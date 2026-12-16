'use client';

import { useState } from 'react';
import { RiArrowRightUpLine, RiArrowLeftLine, RiArrowRightLine, RiGlobalLine } from '@remixicon/react';
import s from './demo.module.css';

type Details = { name: string; company: string; email: string; consent: boolean };

export default function DemoForm() {
  const [details, setDetails] = useState<Details>();
  const [editing, setEditing] = useState(true);
  if (!editing && details) return <Scheduler details={details} edit={() => setEditing(true)} />;

  return <form className={s.form} onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setDetails({
      name: String(data.get('name')), company: String(data.get('company')),
      email: String(data.get('email')), consent: data.get('consent') === 'on',
    });
    setEditing(false);
  }}>
    <label>Your name<input name="name" defaultValue={details?.name} autoComplete="name" placeholder="Alex Morgan" required maxLength={120} /></label>
    <label>Company name<input name="company" defaultValue={details?.company} autoComplete="organization" placeholder="Your company" required maxLength={160} /></label>
    <label>Work email<input name="email" defaultValue={details?.email} type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /></label>
    <label className={s.consent}><input type="checkbox" name="consent" defaultChecked={details?.consent} required /><span>I agree to be contacted about my demo.</span></label>
    <button type="submit" className={s.submit}>Find a time <RiArrowRightUpLine size={20} /></button>
    <p className={s.note}>Choose a preferred time next. We’ll confirm by email.</p>
  </form>;
}

const dateLabel = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const timeLabel = (date: Date) => date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

function Scheduler({ details, edit }: { details: Details; edit: () => void }) {
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [day, setDay] = useState<Date>();
  const [slot, setSlot] = useState<Date>();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const now = new Date();
  const limit = now.getTime() + 60 * 86400000;
  const busy = status === 'sending';
  const date = (d: number, offset = 0) => new Date(month.getFullYear(), month.getMonth() + offset, d);
  const days = Array.from({ length: date(0, 1).getDate() }, (_, i) => date(i + 1));
  const times = (d: Date) => Array.from({ length: 16 }, (_, i) => {
    const start = new Date(d);
    start.setHours(9, i * 30, 0, 0);
    return start;
  }).filter(start => start > now && start.getTime() <= limit);

  function selectDay(value?: Date) {
    setDay(value);
    setSlot(undefined);
    setError('');
  }

  const available = day ? times(day) : [];

  async function send() {
    if (!slot || busy) return;
    setStatus('sending');
    setError('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'demo', ...details, startsAt: slot.toISOString(), timeZone }),
      });
      if (!response.ok) throw new Error((await response.json()).error || 'Please try again.');
      setStatus('sent');
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Please try again.');
      setStatus('idle');
    }
  }

  if (status === 'sent' && slot) return <div role="status">
    <h3>Demo request sent</h3>
    <p>{dateLabel(slot)} at {timeLabel(slot)} ({timeZone})</p>
    <p>We’ll follow up at {details.email} to confirm your time.</p>
  </div>;

  return <section className={s.scheduler} aria-label="Demo time">
    <div className={s.toolbar}>
      <button className={s.back} disabled={busy} onClick={day ? () => selectDay() : edit}>
        <RiArrowLeftLine size={16} />{day ? 'Change date' : 'Edit details'}
      </button>
      <span><RiGlobalLine size={15} />{timeZone.replaceAll('_', ' ')}</span>
    </div>
    <h3 key={day?.getTime() ?? 'month'} tabIndex={-1} ref={focusHeading}>
      {day ? dateLabel(day) : 'Choose a date'}
    </h3>
    {!day ? <>
      <div className={s.month}>
        <button aria-label="Previous month" disabled={busy || month <= now} onClick={() => { setMonth(date(1, -1)); selectDay(); }}><RiArrowLeftLine size={18} /></button>
        <strong aria-live="polite">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong>
        <button aria-label="Next month" disabled={busy || date(1, 1).getTime() > limit} onClick={() => { setMonth(date(1, 1)); selectDay(); }}><RiArrowRightLine size={18} /></button>
      </div>
      <div className={s.days}>
        {['Mo','Tu','We','Th','Fr','Sa','Su'].map(label => <span key={label}>{label}</span>)}
        {days.map((d, index) => <button key={d.getTime()} aria-label={dateLabel(d)}
          style={index === 0 ? { gridColumnStart: (d.getDay() + 6) % 7 + 1 } : undefined}
          disabled={busy || [0,6].includes(d.getDay()) || !times(d).length}
          onClick={() => selectDay(d)}>{d.getDate()}</button>)}
      </div>
    </> : <>
      <div className={s.times}>
        {['Morning', 'Afternoon'].map((label, index) => {
          const options = available.filter(start => (start.getHours() < 12) === (index === 0));
          if (!options.length) return null;
          return <div key={label} role="group" aria-label={label}>
            <span>{label}</span>
            <div className={s.hours}>
              {options.map(start => <button key={start.getTime()} disabled={busy}
                aria-pressed={slot?.getTime() === start.getTime()}
                onClick={() => { setSlot(start); setError(''); }}>
                {timeLabel(start)}
              </button>)}
            </div>
          </div>;
        })}
      </div>
      <p className={s.note} aria-live="polite">
        {slot ? timeLabel(slot) + ' – ' + timeLabel(new Date(slot.getTime() + 30 * 60000)) + ' · ' : ''}
        We’ll confirm by email.
      </p>
      {error && <p role="alert">{error}</p>}
      <button className={s.submit} disabled={busy || !slot} onClick={send}>
        {busy ? 'Sending…' : slot ? 'Request demo at ' + timeLabel(slot) : 'Select a time'} <RiArrowRightUpLine size={20} />
      </button>
    </>}
  </section>;
}

function focusHeading(node: HTMLHeadingElement | null) {
  node?.focus();
}
