'use client';

import { useState } from 'react';
import { RiArrowRightUpLine, RiArrowLeftLine } from '@remixicon/react';
import s from './demo.module.css';

export default function DemoForm() {
  const [bookingUrl, setBookingUrl] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  if (bookingUrl) return <div className={s.scheduler}>
    <button type="button" className={s.back} onClick={() => setBookingUrl('')}><RiArrowLeftLine size={16} />Edit details</button>
    <h3 tabIndex={-1} ref={node => node?.focus()}>Choose a time that works for you.</h3>
    <iframe title="Schedule your Gently demo with Calendly" src={bookingUrl} />
    <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Open booking calendar in a new tab <RiArrowRightUpLine size={16} /></a>
    <p className={s.note}>Your meeting is booked only after you confirm a time in Calendly.</p>
  </div>;
  return <form className={s.form} onSubmit={async event => {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    setSending(true);
    setError('');
    try {
      const response = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'demo', name: data.get('name'), company: data.get('company'), email: data.get('email'), consent: data.get('consent') === 'on' }) });
      if (!response.ok) { const result = await response.json(); throw new Error(result.error || 'Please try again.'); }
    const query = new URLSearchParams({ name: String(data.get('name')), email: String(data.get('email')), hide_gdpr_banner: '0', primary_color: '344cff' });
    setBookingUrl(`https://calendly.com/furkantpack/30min?${query}`);
    } catch (error) { setError(error instanceof Error ? error.message : 'Please try again.'); }
    finally { setSending(false); }
  }}>
    <label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={120} /></label>
    <label>Company name<input name="company" autoComplete="organization" placeholder="Your company" required maxLength={160} /></label>
    <label>Work email<input name="email" type="email" autoComplete="email" placeholder="alex@company.com" required maxLength={254} /></label>
    <label className={s.consent}><input type="checkbox" name="consent" required /><span>I agree to be contacted about my demo and to share my name and email with Calendly for scheduling.</span></label>
    {error && <p role="alert">{error}</p>}
    <button type="submit" className={s.submit} disabled={sending}>{sending ? 'Sending request...' : 'Find a time'} <RiArrowRightUpLine size={20} /></button>
    <p className={s.note}>Choose a time next. No meeting is booked until you confirm.</p>
  </form>;
}
