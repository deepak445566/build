import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import Art, { Exploded, Mini } from '@/components/Art';
import { Clash, Files, Review } from '@/components/Benefit';
import { BuildingDrawing } from '@/components/Building';
import Icon, { Arrow } from '@/components/Icons';
import Motion from '@/components/Motion';
import Panels from '@/components/Panels';
import Plan from '@/components/Plan';
import Quote from '@/components/Quote';
import Sheet from '@/components/Sheet';
import Stage from '@/components/Stage';
import Testimonials from '@/components/Testimonials';
import { addons, benefits, categories, faqs, industries, steps } from '@/lib/content';
import { LANDING, clients, photos, site, testimonials } from '@/lib/site';

const title = 'BIM Modeling & 2D Drawings';
const description = 'Accurate 3D models and clear 2D drawings from scans, sketches or existing plans, for design, construction and handover.';
export const metadata: Metadata = { title, description, alternates: { canonical: LANDING }, openGraph: { title, description, url: LANDING, type: 'website' } };

// Sample boxes that show only until you add your own in lib/site.ts.
const sampleQuotes = [
  'Sample box. Your client’s own words go here, with their permission. Add them in lib/site.ts. Two or three sentences about the work you did for them, and what it changed on the project, fit well in this space.',
  'Sample box for a longer review. Ask your client what they needed the model or the drawings for, what you sent them, and what it changed on the project. A plain answer in their own words reads better than praise.',
  'Sample box for the longest review. This is the space for a client who wants to tell the whole story: what the building was, which drawings they had at the start, how the scan was turned into a model, and who used the drawings after that. Keep every word theirs, and leave the box out if you do not have a review like this yet.',
].map((quote) => ({ quote, person: 'Client name | Job title', company: 'Company' }));
const quotes = testimonials.length ? testimonials : site.live ? [] : sampleQuotes;
const logos = clients.length ? clients : site.live ? [] : Array.from({ length: 7 }, (_, i) => ({ name: `Client logo ${i + 1}`, logo: '' }));
const call = `tel:${site.phone.replace(/\s/g, '')}`;
const logoStrip = logos.length > 0 && (
  <div className="logos" role="region" aria-label="Clients" style={{ '--count': logos.length } as CSSProperties}>
    <div>{[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{logos.map((client) => <li key={client.name}>{client.logo ? <img src={client.logo} alt={client.name} /> : <span>{client.name}</span>}</li>)}</ul>)}</div>
  </div>
);

const statement = 'A laser scan, a set of old plans, a sketch: whatever you start with, we turn it into models and drawings that follow your own standards. Your team designs, coordinates, fabricates and hands over from the same information, so there are fewer surprises, less rework and quicker reviews.';
const inputs = ['Laser scans', 'CAD files', 'PDF plans', 'Photos', 'Sketches'];
const layers = [['ducts', 'Ducts'], ['pipes', 'Pipes'], ['walls', 'Walls and doors'], ['slab', 'Floor slab']];
const pictures = [Clash, Review, Files];

export default function Page() {
  return (
    <div className="landing">
      <Stage still={<BuildingDrawing split={45} viewBox="-420 -306 980 692" label="A building shown half as scan points and half as a BIM model" />}>
        <div className="hero-text">
          <h1><span>Your building,</span> <b data-word="scan">scanned,</b> <b data-word="model">modeled</b> <b data-word="drawing">and drawn.</b></h1>
          <p className="lead">BIM modeling and 2D drafting from laser scans, old plans and sketches.</p>
          <div className="hero-cta"><a href="#form" className="button"><span>Get a quote</span><Arrow /></a><a href="#how-it-works" className="button plain">See how it works</a></div>
        </div>
      </Stage>

      <section className="intro" id="overview" data-scroll="">
        <div className="intro-text">
          <h2 data-in="scan">Send what you have. Get files you can build from.</h2>
          <p className="words">{statement.split(' ').map((word, i, all) => <span key={i} style={{ '--i': (i / all.length).toFixed(3) } as CSSProperties}>{word} </span>)}</p>
          <ul className="inputs" aria-label="What we work from">{inputs.map((name) => <li key={name}>{name}</li>)}</ul>
        </div>
        <div className="sheet-art">
          {photos.intro ? <Art name="intro" /> : <><svg viewBox="-92 -92 722 468" role="img" aria-label="A sample floor plan with rooms, doors and dimensions"><Plan trace /></svg><p><b>Ground floor plan</b><span>Sample drawing, dimensions in mm</span><span>Sheet A-101</span></p></>}
        </div>
      </section>

      <section className="addons" id="services">
        <div className="head"><h2 data-in="scan">Already have a scan?</h2><p className="lead">The scan is on the left of each picture, the finished file on the right.</p></div>
        <div className="addon-row">
          {addons.map((item) => (
            <a key={item.id} id={item.id} href="#form" className="addon" data-in="rise">
              <Art name={item.art} />
              <div><h3>{item.title}</h3><p>{item.text}</p><i><Icon name="arrow" size={22} weight={5} /></i></div>
            </a>
          ))}
        </div>
      </section>

      <section className="benefits" id="benefits">
        <div className="head"><h2 data-in="scan">What a good model saves you</h2></div>
        <ul>{benefits.map(([name, text], i) => { const Picture = pictures[i]; return <li key={name} data-in="rise"><Picture /><div><h3>{name}</h3><p>{text}</p></div></li>; })}</ul>
      </section>

      <section className="showcase" data-scroll="">
        <div className="showcase-text">
          <h2 data-in="scan">One floor, four layers</h2>
          <p className="lead">Each trade is its own model on the same grid. Switch a layer off to see what is behind it.</p>
          <ul>{layers.map(([id, label]) => <li key={id}><label><input type="checkbox" name={`layer-${id}`} defaultChecked /><i />{label}</label></li>)}</ul>
        </div>
        {photos.showcase ? <Art name="showcase" /> : <Exploded />}
      </section>

      <section className="categories" id="categories">
        <div className="head"><h2 data-in="scan">Six kinds of model</h2><p className="lead">From the first idea to the record that the owner keeps.</p></div>
        <Panels panels={categories.map(({ id, title: name, text }) => ({ id, title: name, text, picture: <Mini id={id} /> }))} />
      </section>

      <section className="works" id="how-it-works" data-live="">
        <h2 data-in="scan">Brief to files in six steps</h2>
        <ol>
          {steps.map((item, i) => <li key={item.id} id={item.id} data-in="step" style={{ "--i": i } as CSSProperties}><div><Icon name={item.icon} /><h3>{item.title}</h3><p>{item.text}</p></div></li>)}
          <li className="climber" aria-hidden="true" />
        </ol>
      </section>

      <section className="industries" id="industries">
        <div className="head"><h2 data-in="scan">Built for big projects</h2><p className="lead">Models and drawings shaped around the way that large, multi-stage projects are really run.</p></div>
        <div className="industry-row">
          {industries.map((item) => (
            <Link key={item.id} id={item.id} href="/contact" className="industry" data-in="rise" data-tilt="">
              <Art name={item.art} />
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {quotes.length > 0 ? (
        <section className="testimonials">
          <h2 data-in="scan">What our clients say</h2>
          <Testimonials quotes={quotes} />
          {logoStrip}
        </section>
      ) : logoStrip}

      <section className="faqs" id="faqs">
        <div className="faq-side">
          <h2 data-in="scan">Questions people ask first</h2>
          <p className="lead">Something else on your mind? Tell us about the building and ask.</p>
          <a href="#form" className="button"><span>Ask us</span><Arrow /></a>
        </div>
        <div className="faq-list">{faqs.map(([question, answer], i) => <details key={question} name="faq" open={i === 0}><summary>{question}<i /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="support">
        <div className="support-head">
          <h2 data-in="scan">Tell us about your building</h2>
          <p>We will look at what you already have, point out any gaps in it and suggest a sensible way to start.</p>
          <div className="support-cta"><a href="#form" className="button"><span>Get a quote</span><Arrow /></a><a href={call} className="button plain">Call us</a></div>
          <address><a href={`mailto:${site.email}`}>{site.email}</a><a href={call}>{site.phone}</a></address>
        </div>
        <div className="form-card" id="form"><Quote /></div>
      </section>
      <Sheet />
      <Motion />
    </div>
  );
}
