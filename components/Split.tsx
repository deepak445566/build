'use client';
import type { PointerEvent, ReactNode } from 'react';

/** A scan-to-file picture. The line sweeps by itself, and follows the mouse while it is over the picture. */
export default function Split({ children }: { children: ReactNode }) {
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    event.currentTarget.dataset.held = '';
    event.currentTarget.style.setProperty('--split', String(Math.round(((event.clientX - left) / width) * 1000) / 10));
  };
  const leave = (event: PointerEvent<HTMLDivElement>) => { delete event.currentTarget.dataset.held; event.currentTarget.style.removeProperty('--split'); };
  return <div className="split" data-live onPointerMove={follow} onPointerLeave={leave}>{children}</div>;
}
