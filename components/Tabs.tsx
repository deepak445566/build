'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { LANDING } from '@/lib/site';
import Icon, { type IconName } from './Icons';

const tabs: { id: string; label: string; icon: IconName }[] = [
  { id: 'main', label: 'Home', icon: 'home' },
  { id: 'services', label: 'Services', icon: 'cube' },
  { id: 'form', label: 'Quote', icon: 'send' },
  { id: 'how-it-works', label: 'Process', icon: 'layers' },
  { id: 'faqs', label: 'FAQs', icon: 'help' },
];

/** The bar at the bottom of the screen on phones. */
export default function Tabs() {
  const bar = useRef<HTMLElement>(null);
  const home = usePathname() === LANDING;
  const [active, setActive] = useState('main');

  useEffect(() => {
    if (!home) return;
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - last) > 6) { bar.current?.toggleAttribute('data-mini', y > last && y > 80); last = y; }
      const passed = tabs.filter((tab) => tab.id !== 'form' && (document.getElementById(tab.id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.4);
      setActive(passed.at(-1)?.id ?? 'main');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [home]);

  return (
    <nav className="tabs" ref={bar} aria-label="Quick links">
      {tabs.map(({ id, label, icon }) => (
        <Link key={id} href={id === 'form' && !home ? '/contact' : `${LANDING}#${id}`} className={id === 'form' ? 'main' : undefined} aria-label={label} aria-current={home && active === id ? 'true' : undefined}>
          <Icon name={icon} weight={4} /><span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
