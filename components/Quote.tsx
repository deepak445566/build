'use client';
import { useId, useState, type FormEvent } from 'react';
import { countries } from '@/lib/countries';
import { interests, site } from '@/lib/site';
import Icon from './Icons';

type State = { kind: 'idle' | 'sending' | 'sent' } | { kind: 'error'; text: string };

const fields = [
  ['firstName', 'First Name', 'given-name', 'text'], ['lastName', 'Last Name', 'family-name', 'text'],
  ['jobTitle', 'Job Title', 'organization-title', 'text'], ['company', 'Company', 'organization', 'text'],
  ['email', 'Business Email', 'email', 'email'], ['phone', 'Phone', 'tel', 'tel'],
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
      <label className="field wide"><span>Project Location<em>*</em></span>
        <select name="location" required defaultValue=""><option value="" disabled hidden />{countries.map((country) => <option key={country}>{country}</option>)}</select>
      </label>
      <fieldset className="wide">
        <legend>Solution of Interest</legend>
        {interests.map(({ name, detail }, i) => (
          <div key={name} className="check">
            <input id={`${id}${i}`} type="checkbox" name="interest" value={name} aria-describedby={`${id}${i}d`} /> <label htmlFor={`${id}${i}`}>{name}</label>
            <small id={`${id}${i}d`}>{detail}</small>
          </div>
        ))}
      </fieldset>
      <label className="field wide"><span>Additional Details<em>*</em></span><textarea name="message" required maxLength={4000} /></label>
      <fieldset className="wide consent">
        <legend>Consent Checkbox</legend>
        <label><input type="checkbox" name="consent" /> I agree to receive emails about your services and news. You will get a reply to this request in any case.</label>
      </fieldset>
      <label className="trap" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <p role="status" className={`status ${state.kind}`}>{state.kind === 'sent' ? 'Request sent. We will reply to your email.' : state.kind === 'error' ? state.text : ''}</p>
      <button className="submit" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending' : 'Submit'}<Icon name="arrow" size={16} weight={5} /></button>
    </form>
  );
}
