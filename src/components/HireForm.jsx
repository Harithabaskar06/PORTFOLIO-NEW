import { useEffect, useId, useRef, useState } from 'react';
import { doors, hire, person } from '../content.js';
import { ArrowRight, Close } from './Icons.jsx';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const EMPTY = { service: '', currency: 'USD', budget: '', start: '', audience: '', name: '', email: '', phone: '', site: '', message: '', website_url: '' };

const services = [...doors.map((d) => d.service), hire.question];

function Options({ name, options, value, onChange }) {
  return options.map((option) => (
    <label className="option" key={option}>
      <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} />
      <span>{option}</span>
    </label>
  ));
}

function toText(data) {
  const rows = [['Need', data.service], ['Budget', data.budget], ['Start', data.start], ['For', data.audience], ['Name', data.name], ['Email', data.email], ['Phone', data.phone], ['Website', data.site], ['Message', data.message]];
  return rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
}

export default function HireForm({ onClose }) {
  const id = useId();
  const [data, setData] = useState(EMPTY);
  const [position, setPosition] = useState(0);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('editing'); // editing, sending, sent or mail
  const legend = useRef(null);
  const moved = useRef(false);

  // A plain question skips the budget, timing and audience steps.
  const steps = data.service === hire.question ? ['service', 'contact'] : ['service', 'budget', 'start', 'audience', 'contact'];
  const step = steps[position];
  const isLast = position === steps.length - 1 && position > 0;

  useEffect(() => {
    if (moved.current) legend.current?.focus({ preventScroll: true });
  }, [position, status]);

  const set = (key) => (value) => { setData((d) => ({ ...d, [key]: value })); setError(''); };
  const field = (key) => ({ id: `${id}-${key}`, name: key, value: data[key], onChange: (e) => set(key)(e.target.value) });

  function move(by) {
    moved.current = true;
    setError('');
    setPosition(position + by);
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (step !== 'contact') {
      if (!data[step]) return setError('Pick one to continue.');
      return move(1);
    }
    if (!data.name.trim()) return setError('Add your name.');
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return setError('Add an email address I can reply to.');
    if (steps.length === 2 && !data.message.trim()) return setError('Type your question.');
    if (data.website_url) return; // honeypot: only bots fill this in

    moved.current = true;
    if (!ENDPOINT) {
      location.href = `mailto:${person.email}?subject=${encodeURIComponent(`Project enquiry from ${data.name}`)}&body=${encodeURIComponent(toText(data))}`;
      return setStatus('mail');
    }
    setStatus('sending');
    try {
      const { website_url, ...payload } = data;
      if (steps.length === 2) payload.budget = payload.start = payload.audience = '';
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
      setStatus('sent');
    } catch (cause) {
      console.error(cause);
      setStatus('editing');
      setError(`That didn't send. Try again, or write to ${person.email}.`);
    }
  }

  const closeButton = onClose && <button type="button" className="round-close" aria-label="Close" onClick={onClose}><Close /></button>;

  if (status === 'sent' || status === 'mail') {
    return (
      <div className="hire">
        {closeButton}
        <p className="eyebrow">Hire me</p>
        <h2 tabIndex={-1} ref={legend}>{status === 'sent' ? 'Got it, thank you.' : 'One more step: press send.'}</h2>
        <p className="hire-note">
          {status === 'sent'
            ? `I'll reply to ${data.email}.`
            : <>Your email app should have opened with your answers filled in. If it didn't, write to <a href={`mailto:${person.email}`}>{person.email}</a>.</>}
        </p>
        <button type="button" className="pill pill-quiet" onClick={() => setStatus('editing')}>Back to the form</button>
      </div>
    );
  }

  const legendProps = { ref: legend, tabIndex: -1 };
  return (
    <form className="hire" onSubmit={onSubmit} noValidate>
      {closeButton}
      <p className="eyebrow">Hire me</p>
      <h2>Tell me what you need built.</h2>
      <p className="hire-note">A few quick questions.</p>
      <p className="hire-progress"><span>{position + 1} of {steps.length}</span><i><b style={{ transform: `scaleX(${(position + 1) / steps.length})` }} /></i></p>

      {step === 'service' && (
        <fieldset><legend {...legendProps}>What do you need?</legend><Options name={`${id}-service`} options={services} value={data.service} onChange={set('service')} /></fieldset>
      )}
      {step === 'budget' && (
        <fieldset>
          <legend {...legendProps}>What's your budget for this project?</legend>
          <div className="currency" role="group" aria-label="Currency">
            {Object.entries(hire.budgets).map(([code, b]) => (
              <button type="button" key={code} aria-pressed={data.currency === code} onClick={() => setData((d) => ({ ...d, currency: code, budget: '' }))}>{b.label}</button>
            ))}
          </div>
          <Options name={`${id}-budget`} options={hire.budgets[data.currency].tiers} value={data.budget} onChange={set('budget')} />
        </fieldset>
      )}
      {step === 'start' && (
        <fieldset><legend {...legendProps}>When do you want to start?</legend><Options name={`${id}-start`} options={hire.starts} value={data.start} onChange={set('start')} /></fieldset>
      )}
      {step === 'audience' && (
        <fieldset><legend {...legendProps}>Who is this for?</legend><Options name={`${id}-audience`} options={hire.audiences} value={data.audience} onChange={set('audience')} /></fieldset>
      )}
      {step === 'contact' && (
        <fieldset className="fields">
          <legend {...legendProps}>Last step: how do I reach you?</legend>
          <label>Name<input {...field('name')} autoComplete="name" required /></label>
          <label>Email<input {...field('email')} type="email" autoComplete="email" required /></label>
          <label>Phone (optional)<input {...field('phone')} type="tel" autoComplete="tel" /></label>
          <label>Website (optional)<input {...field('site')} type="url" autoComplete="url" /></label>
          <label className="wide">{steps.length === 2 ? 'Your question' : 'Anything else? (optional)'}<textarea {...field('message')} rows="3" /></label>
          <label className="trap" aria-hidden="true">Leave this empty<input {...field('website_url')} tabIndex={-1} autoComplete="off" /></label>
        </fieldset>
      )}

      <p className="hire-error" role="alert">{error}</p>
      <div className="hire-end">
        {position > 0 ? <button type="button" className="hire-back" onClick={() => move(-1)}>Back</button> : <span className="hire-note">Reply time: {person.replyTime}</span>}
        <button type="submit" className="pill" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : isLast ? 'Send' : 'Next'}<span className="pill-badge"><ArrowRight /></span>
        </button>
      </div>
    </form>
  );
}
