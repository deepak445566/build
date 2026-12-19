import type { Metadata } from 'next';
import Quote from '@/components/Quote';

export const metadata: Metadata = { title: 'Contact', description: 'Ask for a quote for BIM modeling or 2D drawings.', alternates: { canonical: '/contact' } };

export default function Contact() {
  return (
    <section className="support page">
      <div className="support-head">
        <h1>Contact us</h1>
        <p>Tell us about the building and what the model or drawings are for. If you have a scan or old plans, say which format they are in.</p>
      </div>
      <Quote />
    </section>
  );
}
