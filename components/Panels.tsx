'use client';
import { useEffect, useState, type ReactNode } from 'react';

type Panel = { id: string; title: string; text: string; picture: ReactNode };

/** Six panels side by side. One is open at a time; on a phone they are all open and swipe sideways. */
export default function Panels({ panels }: { panels: Panel[] }) {
  const [open, setOpen] = useState(0);

  useEffect(() => {
    // A menu link such as #design opens its own panel.
    const onHash = () => { const i = panels.findIndex((panel) => `#${panel.id}` === location.hash); if (i >= 0) setOpen(i); };
    const onClick = (event: MouseEvent) => { const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]'); const i = panels.findIndex((panel) => `#${panel.id}` === link?.hash); if (i >= 0) setOpen(i); };
    onHash();
    addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick);
    return () => { removeEventListener('hashchange', onHash); document.removeEventListener('click', onClick); };
  }, [panels]);

  return (
    <ul className="panels">
      {panels.map(({ id, title, text, picture }, i) => (
        <li key={id} id={id} data-open={open === i || undefined} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(i); }}>
          <h3><button type="button" aria-expanded={open === i} aria-controls={`${id}-text`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}><span>{title}</span></button></h3>
          <div className="panel-body" id={`${id}-text`}><p>{text}</p>{picture}</div>
        </li>
      ))}
    </ul>
  );
}
