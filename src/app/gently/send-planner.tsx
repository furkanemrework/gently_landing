'use client';

import { useState } from 'react';
import { RiCheckLine } from '@remixicon/react';
import FamilyButton from './family-button';
import s from './family-button.module.css';

const countries = [['EE', '🇪🇪', 'Estonia'], ['DE', '🇩🇪', 'Germany'], ['FR', '🇫🇷', 'France'], ['NL', '🇳🇱', 'Netherlands'], ['GB', '🇬🇧', 'United Kingdom'], ['TR', '🇹🇷', 'Türkiye']];

export default function SendPlanner() {
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState({ name: '', domain: '', sector: '', icp: '' });
  const [country, setCountry] = useState('EE');
  const [quantity, setQuantity] = useState('25');
  const [planned, setPlanned] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const selected = countries.find(([code]) => code === country)!;
  return <div className={s.dock}><FamilyButton>
    <div className={s.planner}>
      {planned ? <div className={s.success} role="status">
        <RiCheckLine size={40} aria-hidden="true" />
        <h2 id="send-planner-title">Request received</h2>
        <p>{quantity} sends to {selected[2]}</p>
        <p className={s.note}>For {company.name}</p>
        <p className={s.note}>Your request has been sent to our team. No shipments have been booked.</p>
        <button className={s.submit} onClick={() => setPlanned(false)}>Edit plan</button>
      </div> : step === 1 ? <form key="company" className={s.companyForm} onSubmit={event => { event.preventDefault(); setStep(2); }}>
        <span className={s.eyebrow}>STEP 1 OF 2 / YOUR COMPANY</span>
        <h2 id="send-planner-title">Let’s get to know you</h2>
        <p>Tell us about your company and who you want to reach.</p>
        <label>Company name<input autoComplete="organization" required maxLength={120} placeholder="Acme" value={company.name} onChange={event => setCompany({ ...company, name: event.target.value })} /></label>
        <label>Company domain<input autoCapitalize="none" spellCheck={false} required maxLength={253} placeholder="acme.com" pattern="(?:https?://)?(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(?:/.*)?" title="Enter a domain such as acme.com or https://acme.com" value={company.domain} onChange={event => setCompany({ ...company, domain: event.target.value })} /></label>
        <label>Industry<select required value={company.sector} onChange={event => setCompany({ ...company, sector: event.target.value })}><option value="" disabled>Select your industry</option>{['Software & SaaS', 'Financial services', 'Healthcare', 'E-commerce & retail', 'Professional services', 'Manufacturing', 'Education', 'Other'].map(sector => <option key={sector}>{sector}</option>)}</select></label>
        <label>Ideal customer profile (ICP)<textarea required maxLength={600} rows={3} placeholder="e.g. VP Sales at European SaaS companies with 50–200 employees" value={company.icp} onChange={event => setCompany({ ...company, icp: event.target.value })} /></label>
        <button className={s.submit} type="submit">Continue</button>
        <p className={s.note}>Your details will be shared with our team when you submit your request.</p>
      </form> : <form key="sends" onSubmit={async event => {
        event.preventDefault();
        if (sending) return;
        setSending(true); setError('');
        try {
          const response = await fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'letter', company: company.name, domain: company.domain, sector: company.sector, icp: company.icp, country, quantity }) });
          if (!response.ok) { const result = await response.json(); throw new Error(result.error || 'Please try again.'); }
          setPlanned(true);
        } catch (error) { setError(error instanceof Error ? error.message : 'Please try again.'); }
        finally { setSending(false); }
      }}>
        <button type="button" className={s.backStep} onClick={() => setStep(1)}>Back to company details</button>
        <span className={s.eyebrow}>STEP 2 OF 2 / YOUR SENDS</span>
        <h2 id="send-planner-title">Plan your sends</h2>
        <p>Choose where your next conversation begins.</p>
        <fieldset><legend>Destination country</legend><div className={s.countries}>
          {countries.map(([code, flag, name]) => <button type="button" key={code} aria-pressed={country === code} onClick={() => setCountry(code)}><span aria-hidden="true">{flag}</span>{name}</button>)}
        </div></fieldset>
        <label className={s.quantity}>Number of sends<select value={quantity} onChange={event => setQuantity(event.target.value)}>{['10', '25', '50', '100', '250', '500'].map(value => <option key={value} value={value}>{value} sends</option>)}</select></label>
        {error && <p role="alert">{error}</p>}
        <button className={s.submit} type="submit" disabled={sending}>{sending ? 'Sending request...' : 'Submit request'}</button>
        <p className={s.note}>Send these details to our team. No shipments or charges are made.</p>
      </form>}
    </div>
  </FamilyButton></div>;
}
