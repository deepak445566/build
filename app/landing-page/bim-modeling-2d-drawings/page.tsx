import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import Art from '@/components/Art';
import Building from '@/components/Building';
import Icon, { Arrow } from '@/components/Icons';
import Motion from '@/components/Motion';
import Quote from '@/components/Quote';
import Testimonials from '@/components/Testimonials';
import { addons, benefits, categories, faqs, industries, steps } from '@/lib/content';
import { LANDING, clients, site, testimonials } from '@/lib/site';

const title = 'BIM Modeling & 2D Drawings';
const description = 'Accurate 3D models and clear 2D drawings from scans, sketches or existing plans, for design, construction and handover.';
export const metadata: Metadata = { title, description, alternates: { canonical: LANDING }, openGraph: { title, description, url: LANDING, type: 'website' } };

// Sample boxes that show only until you add your own in lib/site.ts.
const sampleQuotes = [
  'Sample box. Your client’s own words go here, with their permission. Add them in lib/site.ts. Two or three sentences about the work you did for them, and what it changed on the project, fit well in this space.',
  'Sample box for a longer review. Ask your client what they needed the model or the drawings for, what you sent them, and what it changed on the project. A plain answer in their own words reads better than praise, and the box grows to fit whatever they say.',
  'Sample box for the longest review. This is the space for a client who wants to tell the whole story: what the building was, which records and drawings they had at the start, what was missing from them, how the scan was turned into a model, where the first clash was found and who used the drawings after that. Keep every word theirs, ask before you publish it, and leave the box out if you do not have a review like this yet.',
].map((quote) => ({ quote, person: 'Client name | Job title', company: 'Company' }));
const quotes = testimonials.length ? testimonials : site.live ? [] : sampleQuotes;
const logos = clients.length ? clients : site.live ? [] : Array.from({ length: 7 }, (_, i) => ({ name: `Client logo ${i + 1}`, logo: '' }));

export default function Page() {
  return (
    <div className="landing">
      <section className="hero">
        <div className="band" />
        <div className="hero-text">
          <p className="eyebrow" data-in="up">Create</p>
          <h1 data-in="up">3D Modeling &amp; 2D Drafting</h1>
          <p className="lead" data-in="up">Accurate models and clear drawings for every stage, from the first idea to the finished building.</p>
          <Building />
        </div>
        <div className="form-card" id="form" data-in="fade"><Quote /></div>
      </section>

      <section className="intro" id="overview">
        <div className="intro-text">
          <h2>Turning your inputs into accurate models and drawings</h2>
          <p className="lead">We take what you have, whether that is a laser scan, a set of old plans or a sketch, and turn it into accurate models and drawings that follow your standards. You get organized models, readable sheets and the detailed views your team needs to design, coordinate, fabricate and hand over. Everyone works from the same information, so there are fewer surprises, less rework and quicker reviews all the way through the project, from the very first sketch to the final handover.</p>
          <div data-in="up"><a href="#form" className="button sky"><span>Contact us</span><Arrow /></a></div>
        </div>
        <div className="intro-art"><Art name="intro" /></div>
        <div className="strip" /><div className="strip" />
      </section>

      <section className="addons">
        <h2 data-in="up">Flexible add-on services</h2>
        <div className="addon-row">
          <div />
          {addons.map((item) => (
            <a key={item.id} id={item.id} href="#form" className="addon">
              <h3><span>{item.title}</span></h3><p>{item.text}</p><Icon name="arrow" size={38} weight={5} /><Art name={item.art} />
            </a>
          ))}
        </div>
      </section>

      <section className="benefits" id="benefits">
        <div className="benefits-head">
          <svg className="draw" viewBox="0 0 520 200" strokeWidth="25" aria-hidden="true"><path pathLength="1" d="M565 326V185H20" stroke="#01adff" /><path pathLength="1" d="M18 -70 19 184 286 -22" stroke="#005198" /></svg>
          <h2>Benefits of 3D modeling &amp; 2D drafting</h2>
        </div>
        <ul>{benefits.map((text) => <li key={text}>{text}</li>)}</ul>
      </section>

      <section className="showcase"><Art name="showcase" /></section>

      <section className="categories" id="categories">
        <h2>Modeling categories</h2>
        <ul>{categories.map((item) => <li key={item.id} id={item.id}><span className="tile"><Icon name={item.icon} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ul>
      </section>

      <section className="works" id="how-it-works">
        <svg className="draw" viewBox="0 0 1415 1105" strokeWidth="25.8" aria-hidden="true"><path pathLength="1" d="M1387 212-22 892" stroke="#7dfffc" /><path pathLength="1" d="M1091 -17 1392 213" stroke="#04d0e6" /></svg>
        <h2>How it works</h2>
        <ol>{steps.map((item) => <li key={item.id} id={item.id}><div data-in="up"><span className="tile"><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
      </section>

      <section className="industries" id="industries">
        <div className="industries-head">
          <i data-in="line" />
          <div data-in="up">
            <h2>Industries</h2>
            <p className="lead">Models and drawings shaped around the way that large, multi-stage projects are really run</p>
          </div>
        </div>
        <div className="industry-row">
          {industries.map((item) => (
            <Link key={item.id} id={item.id} href="/contact" className="industry">
              <div><h3><span>{item.title}</span></h3><p>{item.text}</p><Icon name="arrow" size={23} weight={5} /></div>
              <Art name={item.art} className="cut" />
            </Link>
          ))}
        </div>
      </section>

      {logos.length > 0 && (
        <section className="logos" aria-label="Clients" style={{ '--count': logos.length } as CSSProperties}>
          <div>{[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{logos.map((client) => <li key={client.name}>{client.logo ? <img src={client.logo} alt={client.name} /> : <span>{client.name}</span>}</li>)}</ul>)}</div>
        </section>
      )}

      {quotes.length > 0 && (
        <section className="testimonials">
          <div data-in="up">
            <h2>Testimonials</h2>
            <p className="lead">What our clients say about working with us</p>
          </div>
          <Testimonials quotes={quotes} />
        </section>
      )}

      <section className="faqs" id="faqs">
        <div className="faq-frame">
          <h2 data-in="up">FAQs</h2>
          <div>{faqs.map(([question, answer], i) => <details key={question} name="faq" open={i === 0}><summary>{question}<Icon name="down" size={20} weight={6} /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="support">
        <div className="support-head">
          <svg className="draw" viewBox="0 0 265 500" strokeWidth="21" aria-hidden="true"><path pathLength="1" d="M22 140V-394" stroke="#cfcfd2" strokeWidth="2" /><path pathLength="1" d="M315 507 28 144" stroke="#dff73f" /><path pathLength="1" d="M306 -10 29 140H310" stroke="#01adff" /></svg>
          <div data-in="up">
            <h2>3D modeling support</h2>
            <p>Tell us about the building and what the model or drawings are for. We will look at what you already have, point out any gaps in it and suggest a sensible way to start.</p>
          </div>
        </div>
        <div data-in="fade"><Quote /></div>
      </section>
      <Motion />
    </div>
  );
}
