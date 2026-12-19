import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Terms', alternates: { canonical: '/terms' } };

export default function Terms() {
  return (
    <article className="prose">
      <h1>Terms</h1>
      <h2>About this website</h2>
      <p>The information here is general. The scope, price, tolerance and delivery dates of any project are set out in a written quote.</p>
      <h2>Sample drawings</h2>
      <p>Drawings and models shown on this website are examples. Do not use them for construction.</p>
      <h2>Content</h2>
      <p>The text and drawings on this website belong to {site.name}. Please ask before using them elsewhere.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </article>
  );
}
