'use client';
import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

type Kind = { id: string; title: string; text: string };
const WAIT = 5000;
const small = () => matchMedia('(max-width: 999px)').matches;

/**
 * Six models on one small site map (the map itself is passed in as children).
 * Wide screens: pick a name and the camera moves to that plot. Phones: swipe the cards and the map follows the finger.
 */
export default function Kinds({ items, children }: { items: Kind[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const map = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const used = useRef(false); // once somebody picks a model, the map stops moving by itself
  const held = useRef(false);

  const plots = () => Array.from(map.current!.querySelectorAll<SVGGElement>('[data-plot]')).sort((a, b) => +a.dataset.plot! - +b.dataset.plot!);
  const pitch = () => { const [a, b] = Array.from(list.current!.children) as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };

  // Points the camera at a plot. 1.5 is half way between the second and the third.
  const look = useCallback((place: number) => {
    const all = plots();
    const a = all[Math.floor(place)].dataset;
    const b = all[Math.ceil(place)].dataset;
    const between = (from: string, to: string) => `${(+from + (+to - +from) * (place % 1)).toFixed(1)}px`;
    map.current!.style.setProperty('--x', between(a.x!, b.x!));
    map.current!.style.setProperty('--y', between(a.y!, b.y!));
  }, []);

  const choose = useCallback((i: number, quick = false) => {
    const calm = quick || matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (small()) list.current!.scrollTo({ left: i * pitch(), behavior: calm ? 'instant' : 'smooth' });
    else setActive(i);
  }, []);

  const follow = useCallback(() => {
    if (!small()) return;
    const place = Math.max(0, Math.min(items.length - 1, list.current!.scrollLeft / pitch()));
    look(place);
    setActive(Math.round(place));
  }, [items.length, look]);

  useEffect(() => {
    plots().forEach((plot, i) => plot.toggleAttribute('data-here', i === active));
    if (!small()) look(active);
  }, [active, look]);

  useEffect(() => {
    let seen = false;
    const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; }, { threshold: 0.6 });
    watch.observe(map.current!);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = calm ? 0 : window.setInterval(() => { if (seen && !used.current && !held.current && !document.hidden && !small()) setActive((i) => (i + 1) % items.length); }, WAIT);

    // A menu link such as #design goes to its own plot.
    const open = (hash?: string) => { const i = items.findIndex((item) => `#${item.id}` === hash); if (i >= 0) { used.current = true; choose(i, true); } };
    const onHash = () => open(location.hash);
    const onClick = (event: globalThis.MouseEvent) => open((event.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]')?.hash);
    follow();
    onHash();
    addEventListener('hashchange', onHash);
    addEventListener('resize', follow);
    document.addEventListener('click', onClick);
    return () => { watch.disconnect(); clearInterval(timer); removeEventListener('hashchange', onHash); removeEventListener('resize', follow); document.removeEventListener('click', onClick); };
  }, [items, choose, follow]);

  // On a phone the cards' scroller lies over the map, so look through it for the plot that was tapped.
  const onPick = (event: MouseEvent) => {
    const plot = document.elementsFromPoint(event.clientX, event.clientY).map((element) => element.closest<SVGGElement>('[data-plot]')).find(Boolean);
    if (!plot) return;
    used.current = true;
    choose(+plot.dataset.plot!);
  };
  const hold = (value: boolean) => () => { held.current = value; };

  return (
    <>
      {items.map((item) => <span key={item.id} id={item.id} className="spot" />)}
      <div className="city" ref={map} data-in="city" onClick={onPick} onPointerEnter={hold(true)} onPointerLeave={hold(false)}>{children}</div>
      <ol className="kinds" ref={list} onScroll={follow} onPointerEnter={hold(true)} onPointerLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
        {items.map((item, i) => (
          <li key={item.id} data-open={active === i || undefined} onClick={(event) => { if (event.target === event.currentTarget) onPick(event); }}>
            <div>
              <h3><button type="button" aria-current={active === i} onClick={() => { used.current = true; choose(i); }}>{item.title}</button></h3>
              <div className="about"><p>{item.text}</p></div>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
