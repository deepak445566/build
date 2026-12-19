'use client';
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import Icon from './Icons';

type Quote = { quote: string; person: string; company: string };
const SLIDE = 500;
const WAIT = 5000;

/** The list is shown three times over, so the row never runs out in either direction. */
export default function Testimonials({ quotes }: { quotes: Quote[] }) {
  const track = useRef<HTMLUListElement>(null);
  const held = useRef(false);
  const moving = useRef(0);
  const loop = quotes.length > 1;
  const count = quotes.length;

  const pitch = () => { const [a, b] = Array.from(track.current!.children) as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };
  // Jump by one whole set when the row has drifted out of the middle copy. Nothing on screen changes.
  const centre = useCallback(() => {
    const list = track.current;
    if (!list || !loop) return;
    const set = pitch() * count;
    if (list.scrollLeft < set - 2) list.scrollLeft += set;
    else if (list.scrollLeft >= set * 2 - 2) list.scrollLeft -= set;
  }, [loop, count]);

  const move = useCallback((step: 1 | -1) => {
    const list = track.current;
    if (!list || !loop || moving.current) return;
    centre();
    const from = list.scrollLeft;
    const to = (Math.round(from / pitch()) + step) * pitch();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { list.scrollLeft = to; return centre(); }
    const start = performance.now();
    list.style.scrollSnapType = 'none';
    const frame = (now: number) => {
      const t = Math.min((now - start) / SLIDE, 1);
      list.scrollLeft = from + (to - from) * (1 - (1 - t) ** 3);
      if (t < 1) { moving.current = requestAnimationFrame(frame); return; }
      moving.current = 0;
      list.style.scrollSnapType = '';
      centre();
    };
    moving.current = requestAnimationFrame(frame);
  }, [loop, centre]);

  useLayoutEffect(() => {
    centre();
    const list = track.current;
    const settle = () => { if (!moving.current) centre(); };
    list?.addEventListener('scrollend', settle);
    return () => { list?.removeEventListener('scrollend', settle); cancelAnimationFrame(moving.current); moving.current = 0; };
  }, [centre]);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => { if (!held.current && !document.hidden) move(1); }, WAIT);
    return () => clearInterval(timer);
  }, [move]);

  const hold = (value: boolean) => () => { held.current = value; };
  return (
    <div className="stories" onPointerEnter={hold(true)} onPointerLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
      {loop && (
        <div className="arrows">
          <button type="button" aria-label="Previous testimonial" onClick={() => move(-1)}><Icon name="left" size={24} weight={7} /></button>
          <button type="button" aria-label="Next testimonial" onClick={() => move(1)}><Icon name="right" size={24} weight={7} /></button>
        </div>
      )}
      <ul ref={track} tabIndex={0} aria-label="Testimonials">
        {(loop ? [1, 0, 2] : [0]).flatMap((copy, place) => quotes.map((item, i) => (
          <li key={`${place}-${i}`} aria-hidden={copy > 0 || undefined}>
            <p className="tag">Testimonial</p>
            <svg viewBox="0 0 55 48" fill="#dff73f" aria-hidden="true"><path d="M24 0v8c-7 0-11 4-11 11h7a4 4 0 0 1 4 4v21a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V21C0 8 8 0 24 0ZM55 0v8c-7 0-11 4-11 11h7a4 4 0 0 1 4 4v21a4 4 0 0 1-4 4H35a4 4 0 0 1-4-4V21C31 8 39 0 55 0Z" /></svg>
            <blockquote>{item.quote}</blockquote>
            <p className="who">{item.person}<span>{item.company}</span></p>
          </li>
        )))}
      </ul>
    </div>
  );
}
