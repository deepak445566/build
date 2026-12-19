import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import Art, { City, Exploded } from '@/components/Art';
import { BuildingDrawing } from '@/components/Building';
import Icon from '@/components/Icons';
import Kinds from '@/components/Kinds';
import Motion from '@/components/Motion';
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

const call = `tel:${site.phone.replace(/\s/g, '')}`;

const logoStrip = clients.length > 0 && (
  <div className="logos" role="region" aria-label="Clients" style={{ '--count': clients.length } as CSSProperties}>
    <div>{[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1}>{clients.map((client) => <li key={client.name}>{client.logo ? <img src={client.logo} alt={client.name} /> : <span>{client.name}</span>}</li>)}</ul>)}</div>
  </div>
);

export default function Page() {
  return (
    <div className="landing">
      <Stage still={<BuildingDrawing split={45} viewBox="-420 -306 980 692" label="A building shown half as scan points and half as a BIM model" />}>
        <div className="hero-text">
          <h1>Your building, <b data-word="scan">scanned,</b> <b data-word="model">modeled</b> and <b data-word="drawing">drawn.</b></h1>
          <p>BIM modeling and 2D drafting from laser scans, old plans and sketches.</p>
          <div className="hero-cta"><a href="#form" className="button">Get a quote</a></div>
        </div>
      </Stage>

      <section className="intro" id="overview" data-scroll="">
        <div className="intro-text">
          <h2>Send us what you have and we will draw it up</h2>
          <p>It can be a point cloud, a PDF of an old blueprint or a photo of a hand sketch. We model it to your standards, so the architect, the contractor and the owner all look at the same building.</p>
          <dl><dt>You send</dt><dd>Point cloud, DWG, PDF, photos or a sketch</dd><dt>You get</dt><dd>Revit model, DWG and PDF sheets</dd></dl>
        </div>
        <div className="sheet-art">
          {photos.intro ? <Art name="intro" /> : <svg viewBox="-92 -92 722 468" role="img" aria-label="A sample floor plan with rooms, doors and dimensions"><Plan trace /></svg>}
          {!photos.intro && <p><span>Ground floor plan</span><span>A-101</span></p>}
        </div>
      </section>

      <section className="addons tint" id="services">
        <h2>Already have a scan?</h2>
        <div className="addon-row">
          {addons.map((item) => (
            <a key={item.id} id={item.id} href="#form" className="addon">
              <Art name={item.art} />
              <div><h3>{item.title}</h3><p>{item.text}</p><span className="ask">Get a price</span></div>
            </a>
          ))}
        </div>
      </section>

      <section className="benefits" id="benefits" data-scroll="">
        <div>
          <h2>What a good model saves you</h2>
          <ul>{benefits.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
        </div>
        {photos.showcase ? <Art name="showcase" /> : <Exploded />}
      </section>

      <section className="categories" id="categories">
        <h2>Six kinds of model</h2>
        <Kinds items={categories.map(({ id, title: name, text }) => ({ id, title: name, text }))}><City ids={categories.map(({ id }) => id)} /></Kinds>
      </section>

      <section className="works tint" id="how-it-works" data-live="">
        <h2>Brief to files in six steps</h2>
        <ol>
          {steps.map((item, i) => <li key={item.id} id={item.id} data-in="step" style={{ '--i': i } as CSSProperties}><div><Icon name={item.icon} /><h3>{item.title}</h3><p>{item.text}</p></div></li>)}
          <li className="climber" aria-hidden="true" />
        </ol>
      </section>

      <section className="industries" id="industries">
        <h2>Industries</h2>
        <div className="industry-row">
          {industries.map((item) => (
            <Link key={item.id} id={item.id} href="/contact" className="industry">
              <Art name={item.art} />
              <h3>{item.title}</h3><p>{item.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="testimonials tint">
          <h2>What our clients say</h2>
          <Testimonials quotes={testimonials} />
          {logoStrip}
        </section>
      ) : logoStrip}

      <section className={testimonials.length ? 'faqs' : 'faqs tint'} id="faqs">
        <h2>Common questions</h2>
        <div className="faq-list">{faqs.map(([question, answer], i) => <details key={question} name="faq" open={i === 0}><summary>{question}<i /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="support">
        <div className="support-head">
          <h2>Tell us about your building</h2>
          <p>The size, the location, what you have and when you need it. That is enough for a first price. We reply by email.</p>
          <div className="support-cta"><a href="#form" className="button">Get a quote</a><a href={call} className="button plain">Call us</a></div>
          <address><a href={`mailto:${site.email}`}>{site.email}</a><a href={call}>{site.phone}</a></address>
        </div>
        <div className="form-card" id="form"><Quote /></div>
      </section>
      <Sheet />
      <Motion />
    </div>
  );
}
