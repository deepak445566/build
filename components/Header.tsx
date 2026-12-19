'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { menus } from '@/lib/content';
import { LANDING, site } from '@/lib/site';
import Icon, { Arrow } from './Icons';

/** `art` holds the picture for each dropdown, drawn on the server. */
export default function Header({ art }: { art: ReactNode[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const close = () => { setOpen(null); setDrawer(false); };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    const onDown = (event: PointerEvent) => { if (!bar.current?.contains(event.target as Node)) close(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, []);

  const hover = (label: string | null) => (event: ReactPointerEvent) => { if (event.pointerType === 'mouse' && !drawer) setOpen(label); };
  // A mouse has already opened the menu by hovering, so its click must not shut it again.
  const press = (label: string, byMouse: boolean) => setOpen(open === label && !(byMouse && !drawer) ? null : label);

  return (
    <header className="top" ref={bar}>
      <Link href={LANDING} className="brand" onClick={close}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 28 9.500V22.500L16 29 4 22.500V9.500Z" fill="#00284c" /><path d="M16 3 28 9.500 16 16 4 9.500Z" fill="#dff73f" /><path d="M16 16 28 9.500V22.500L16 29Z" fill="#01adff" /></svg>{site.name}</Link>
      <button type="button" className="burger" aria-expanded={drawer} aria-controls="menu" aria-label={drawer ? 'Close menu' : 'Open menu'} onClick={() => { setDrawer(!drawer); setOpen(null); }}><span /><span /><span /></button>
      <div id="menu" className={`menu${drawer ? ' open' : ''}`}>
        <nav aria-label="Main">
          {menus.map((menu, i) => (
            <div key={menu.label} className="drop" onPointerEnter={hover(menu.label)} onPointerLeave={hover(null)}>
              <button type="button" aria-expanded={open === menu.label} aria-controls={`mega-${i}`} onClick={(event) => press(menu.label, (event.nativeEvent as PointerEvent).pointerType === 'mouse')}>
                {menu.label}<Icon name="down" size={11} weight={9} />
              </button>
              <div id={`mega-${i}`} className="mega" hidden={open !== menu.label}>
                <div className={`mega-links${menu.quote ? ' with-icons' : ''}`}>
                  {menu.columns.map((column) => (
                    <div key={column.title}>
                      <strong>{column.icon && <i style={{ background: column.tone }}><Icon name={column.icon} size={30} weight={4} /></i>}<span>{column.title}</span></strong>
                      <ul>{column.items.map((item) => <li key={item.id}><Link href={`${LANDING}#${item.id}`} onClick={close}><b><span>{item.title}</span></b>{item.text && <small>{item.text}</small>}</Link></li>)}</ul>
                    </div>
                  ))}
                </div>
                <div className="mega-side">
                  {menu.quote && <Link href={`${LANDING}#form`} className="button" onClick={close}><span>Get a quote</span><Arrow /></Link>}
                  <Link href={`${LANDING}#${menu.card.to}`} className="mega-card" onClick={close}><b>{menu.card.title}</b><span>{menu.card.text}</span><Icon name="up" size={18} weight={6} />{art[i]}</Link>
                </div>
              </div>
            </div>
          ))}
          <Link href={`${LANDING}#how-it-works`} onClick={close}>How it works</Link>
          <Link href={`${LANDING}#faqs`} onClick={close}>Questions</Link>
          <Link href="/contact" onClick={close}>Contact</Link>
        </nav>
        <div className="actions">
          <a href={`mailto:${site.email}`} className="pill outline">Email us</a>
          <Link href={`${LANDING}#form`} className="pill" onClick={close}>Get a quote</Link>
        </div>
      </div>
    </header>
  );
}
