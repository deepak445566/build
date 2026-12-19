import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <article className="prose">
      <h1>Privacy</h1>
      <h2>What we collect</h2>
      <p>When you use the request form, we receive your name, job title, company, email address, phone number, project location, the services you ticked and your message. We also record whether you agreed to receive emails about our services. This website has no advertising or analytics trackers.</p>
      <h2>Why we use it</h2>
      <p>We use these details to answer your request and prepare a quote. We send you other emails only if you ticked the box for them. We do not sell them.</p>
      <h2>Your choices</h2>
      <p>To see, correct or delete what you sent us, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </article>
  );
}
