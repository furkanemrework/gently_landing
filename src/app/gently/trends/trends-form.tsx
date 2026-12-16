'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import s from './trends.module.css';

const industries = ['Software & SaaS', 'Financial services', 'Professional services', 'E-commerce & retail', 'Manufacturing', 'Healthcare'];
const audiences = ['Founders & owners', 'Sales & revenue leaders', 'Marketing leaders', 'People & HR leaders', 'Operations & procurement leaders'];
const periods = ['Within 30 days', 'In 1-3 months', 'In 3-6 months', 'Just exploring'];
const markets = ['United Kingdom', 'Netherlands', 'Germany', 'France', 'Sweden', 'Estonia'];
const flags: Record<string, string> = { 'United Kingdom': '🇬🇧', Netherlands: '🇳🇱', Germany: '🇩🇪', France: '🇫🇷', Sweden: '🇸🇪', Estonia: '🇪🇪' };

// Editorial planning rules, not a live market-data ranking or a delivery promise.
const industryMarkets: Record<string, string[]> = {
  'Software & SaaS': ['United Kingdom', 'Estonia', 'Netherlands'],
  'Financial services': ['United Kingdom', 'Germany', 'France'],
  'Professional services': ['United Kingdom', 'Netherlands', 'France'],
  'E-commerce & retail': ['Germany', 'Netherlands', 'France'],
  Manufacturing: ['Germany', 'Sweden', 'Netherlands'],
  Healthcare: ['Germany', 'France', 'Sweden'],
};
const audienceMarkets: Record<string, string[]> = {
  'Founders & owners': ['Estonia', 'United Kingdom', 'Netherlands'],
  'Sales & revenue leaders': ['United Kingdom', 'Germany', 'Netherlands'],
  'Marketing leaders': ['United Kingdom', 'France', 'Netherlands'],
  'People & HR leaders': ['Sweden', 'Netherlands', 'Germany'],
  'Operations & procurement leaders': ['Germany', 'Sweden', 'France'],
};
const marketNotes: Record<string, string> = {
  'United Kingdom': 'Test an English-language letter with a small, verified account list.',
  Netherlands: 'Confirm the preferred language and office address before your pilot.',
  Germany: 'Plan for German-language copy and a clear, role-specific business case.',
  France: 'Prepare a French-language note and validate your message with a local reviewer.',
  Sweden: 'Keep your message concise and confirm recipient language preferences.',
  Estonia: 'Start with a tightly defined account list and validate audience size first.',
};
const timingNotes: Record<string, string> = {
  'Within 30 days': 'Keep the pilot focused: choose one country, verify addresses and confirm fulfillment timing before committing to a send date.',
  'In 1-3 months': 'Use the lead time to validate accounts, localize your note and confirm local holidays before setting a delivery window.',
  'In 3-6 months': 'Build a country-by-country shortlist, test your message and recheck prospect signals closer to your send date.',
  'Just exploring': 'Treat these countries as a research shortlist. Validate account fit, budget and delivery feasibility before planning a campaign.',
};

export default function TrendsForm() {
  const [industry, setIndustry] = useState('');
  const [audience, setAudience] = useState('');
  const [period, setPeriod] = useState('');
  const [customIndustry, setCustomIndustry] = useState('');
  const [customAudience, setCustomAudience] = useState('');
  const [customPeriod, setCustomPeriod] = useState('');
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const formStart = useRef<HTMLSelectElement>(null);
  const ranked = markets.map(country => ({ country, score:
    (industryMarkets[industry]?.includes(country) ? 4 - industryMarkets[industry].indexOf(country) : 0) +
    (audienceMarkets[audience]?.includes(country) ? 3 - audienceMarkets[audience].indexOf(country) : 0),
  })).sort((a, b) => b.score - a.score).slice(0, 3);

  return <div className={s.planner}>
    {!result ? <form className={s.form} aria-busy={sending} onSubmit={async event => {
      event.preventDefault();
      if (sending) return;
      setSending(true); setError('');
      try {
        const response = await fetch('/api/leads', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'trends', email: email.trim(), sector: industry === 'Other' ? customIndustry.trim() : industry, icp: audience === 'Other' ? customAudience.trim() : audience, period: period === 'Other' ? customPeriod.trim() : period, recommendations: ranked.map(({ country }) => country).join(', ') }),
        });
        if (!response.ok) { const data = await response.json(); throw new Error(data.error || 'Please try again.'); }
        setResult(true);
        requestAnimationFrame(() => heading.current?.focus());
      } catch (error) { setError(error instanceof Error ? error.message : 'We could not submit your choices. Please try again.'); }
      finally { setSending(false); }
    }}>
      <div className={s.intro}><span>BUILD YOUR MARKET SHORTLIST</span><h2>Where should your next touch land?</h2><p>Three quick choices. A more focused starting point.</p></div>
      <label htmlFor="industry">Your industry<select ref={formStart} id="industry" value={industry} onChange={e => setIndustry(e.target.value)} required><option value="" disabled>Select an industry</option>{industries.map(value => <option key={value}>{value}</option>)}<option>Other</option></select></label>
      {industry === 'Other' && <label htmlFor="custom-industry">Tell us your industry<input id="custom-industry" value={customIndustry} onChange={e => setCustomIndustry(e.target.value)} placeholder="e.g. Travel & hospitality" required pattern=".*\S.*" maxLength={120} /></label>}
      <label htmlFor="audience">Your ideal customer (ICP)<select id="audience" value={audience} onChange={e => setAudience(e.target.value)} required><option value="" disabled>Who do you want to reach?</option>{audiences.map(value => <option key={value}>{value}</option>)}<option>Other</option></select></label>
      {audience === 'Other' && <label htmlFor="custom-audience">Describe your ideal customer<input id="custom-audience" value={customAudience} onChange={e => setCustomAudience(e.target.value)} placeholder="e.g. Hotel general managers" required pattern=".*\S.*" maxLength={160} /></label>}
      <label htmlFor="period">When would you like to send?<select id="period" value={period} onChange={e => setPeriod(e.target.value)} required><option value="" disabled>Select a sending window</option>{periods.map(value => <option key={value}>{value}</option>)}<option>Other</option></select></label>
      {period === 'Other' && <label htmlFor="custom-period">Your preferred sending window<input id="custom-period" value={customPeriod} onChange={e => setCustomPeriod(e.target.value)} placeholder="e.g. Early September, before our launch" required pattern=".*\S.*" maxLength={160} /></label>}
      <label htmlFor="trends-email">Your email
        <input id="trends-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} required maxLength={254} pattern=".+@.+[.].+" />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={sending}>{sending ? 'Submitting your choices...' : 'Explore my markets'} <span aria-hidden="true">↗</span></button>
      <p className={s.disclaimer}>Your email and answers will be shared with the Gently team. Your shortlist is based on planning suggestions, not live trend data.</p>
    </form> : <div className={s.results}>
      <div className={s.intro}><span>YOUR MARKET SHORTLIST</span><h2 ref={heading} tabIndex={-1}>Three places to start.</h2><p>{industry === 'Other' ? customIndustry.trim() : industry} · {audience === 'Other' ? customAudience.trim() : audience} · {period === 'Other' ? customPeriod.trim() : period}</p></div>
      {(industry === 'Other' || audience === 'Other') && <p className={s.disclaimer}>Custom descriptions are shown in your summary but are not automatically matched. These suggestions use your predefined selections, or a general starting list when both are custom.</p>}
      <ol className={s.markets}>{ranked.map(({ country }, index) => <li key={country}>
        <span className={s.number}>0{index + 1}</span><div><h3><span className={s.flag} aria-hidden="true">{flags[country]}</span> {country}</h3><p>{industryMarkets[industry]?.includes(country) ? `An industry-fit candidate in our ${industry.toLowerCase()} planning guide.` : audienceMarkets[audience]?.includes(country) ? `An audience-fit candidate for ${audience.toLowerCase()} in our planning guide.` : 'A starting point to research, not a validated match for your custom audience.'} {marketNotes[country]}</p></div>
      </li>)}</ol>
      <div className={s.timing}><h3>Your sending window</h3><p>{timingNotes[period] ?? 'For your custom window, confirm local holidays, address availability and fulfillment lead times before scheduling. This window has not been automatically assessed.'}</p></div>
      <p className={s.disclaimer}>An editorial shortlist based on industry and ICP, with timing guidance for your chosen window. Validate demand, recipient consent, local gifting rules and delivery availability before sending.</p>
      <Link className={s.cta} href="/gently/demo-letter">Plan my campaign <span aria-hidden="true">↗</span></Link>
      <button className={s.edit} type="button" onClick={() => { setResult(false); requestAnimationFrame(() => formStart.current?.focus()); }}>Edit my choices</button>
    </div>}
  </div>;
}
