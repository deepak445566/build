import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { preload } from 'react-dom';
import './globals.css';
import Art from '@/components/Art';
import Header from '@/components/Header';
import Tabs from '@/components/Tabs';
import { Mark, type MarkName } from '@/components/Icons';
import { menus } from '@/lib/content';
import { LANDING, site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: { index: site.live, follow: site.live },
};

export const viewport: Viewport = { themeColor: '#0b241f', viewportFit: 'cover' };

const columns: [string, [string, string][]][] = [
  ['Navigate', [['About', '#overview'], ['Services', '#scan-to-bim'], ['Industries', '#industries'], ['FAQs', '#faqs'], ['Contact', '/contact']]],
  ['Main Services', [['Scan to BIM', '#scan-to-bim'], ['Scan to Plan', '#scan-to-plan'], ['Modeling', '#categories']]],
  ['Explore More', [['Benefits', '#benefits'], ['How it works', '#how-it-works'], ['Get a quote', '#form']]],
];

const profiles = (Object.entries(site.social) as [MarkName, string][]).filter(([, url]) => url || !site.live);

// The company name across the foot of the page, sized so that any name fills the width.
const letter = Math.min(190, 1560 / site.name.length);

export default function RootLayout({ children }: { children: ReactNode }) {
  for (const font of ['anybody', 'instrument-sans']) preload(`/fonts/${font}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header art={menus.map((menu) => <Art key={menu.label} name={menu.art} />)} />
        <main id="main">{children}</main>
        <footer>
          <svg className="wordmark" viewBox={`0 0 1000 ${letter * 0.96}`} aria-hidden="true"><text y={letter * 0.75} fontSize={letter} textLength="1000" lengthAdjust="spacingAndGlyphs">{site.name}</text></svg>
          <div className="foot">
            <div className="foot-brand">
              <strong>{site.name}</strong>
              <address><a href={`mailto:${site.email}`}>{site.email}</a><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a><span>{site.address}</span></address>
              {profiles.length > 0 && <p>{profiles.map(([name, url]) => url ? <a key={name} href={url}><Mark name={name} /></a> : <span key={name}><Mark name={name} /></span>)}</p>}
            </div>
            {columns.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h2>{title}</h2>
                <ul>{links.map(([label, to]) => <li key={label}><Link href={to.startsWith('#') ? LANDING + to : to}>{label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
          <div className="legal">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <nav aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms of use</Link></nav>
          </div>
        </footer>
        <Tabs />
      </body>
    </html>
  );
}
