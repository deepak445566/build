'use client';
import { useId, useState, type FormEvent } from 'react';
import { countries } from '@/lib/countries';
import { interests, site } from '@/lib/site';
import Icon from './Icons';

type State = { kind: 'idle' | 'sending' | 'sent' } | { kind: 'error'; text: string };

const fields = [
  ['firstName', 'First name', 'given-name', 'text'], ['lastName', 'Last name', 'family-name', 'text'],
  ['jobTitle', 'Job title', 'organization-title', 'text'], ['company', 'Company', 'organization', 'text'],
  ['email', 'Work email', 'email', 'email'], ['phone', 'Phone', 'tel', 'tel'],
] as const;

export default function Quote() {
  const id = useId();
  const [state, setState] = useState<State>({ kind: 'idle' });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setState({ kind: 'sending' });
    try {
      const reply = await fetch('/api/enquiry', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(data), interest: data.getAll('interest'), consent: data.has('consent') }) });
      if (!reply.ok) throw new Error((await reply.json().catch(() => null))?.error);
      form.reset();
      setState({ kind: 'sent' });
    } catch (error) {
      const known = error instanceof Error && !(error instanceof TypeError) && error.message;
      setState({ kind: 'error', text: known || `Your request could not be sent. Please email ${site.email}.` });
    }
  }

  return (
    <form className="quote" onSubmit={submit}>
      {fields.map(([name, label, autoComplete, type]) => (
        <label key={name} className="field"><span>{label}<em>*</em></span><input name={name} type={type} autoComplete={autoComplete} required maxLength={200} /></label>
      ))}
      <label className="field wide"><span>Where is the building?<em>*</em></span>
        <select name="location" required defaultValue=""><option value="" disabled hidden />{countries.map((country) => <option key={country}>{country}</option>)}</select>
      </label>
      <fieldset className="wide">
        <legend>What do you need?</legend>
        {interests.map(({ name, detail }, i) => (
          <div key={name} className="check">
            <input id={`${id}${i}`} type="checkbox" name="interest" value={name} aria-describedby={`${id}${i}d`} /> <label htmlFor={`${id}${i}`}>{name}</label>
            <small id={`${id}${i}d`}>{detail}</small>
          </div>
        ))}
      </fieldset>
      <label className="field wide"><span>About the building<em>*</em></span><textarea name="message" required maxLength={4000} /></label>
      <fieldset className="wide consent">
        <legend>Emails from us</legend>
        <label><input type="checkbox" name="consent" /> Also send me news by email. We reply to this request either way.</label>
      </fieldset>
      <label className="trap" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p role="status" className={`status ${state.kind}`}>{state.kind === 'sent' ? 'Request sent. We will reply to your email.' : state.kind === 'error' ? state.text : ''}</p>
      <button className="submit" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending…' : 'Send request'}<Icon name="arrow" size={16} weight={5} /></button>
    </form>
  );
}
