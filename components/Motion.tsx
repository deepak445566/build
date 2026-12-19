'use client';
import { useEffect } from 'react';

/** Starts each [data-in] entrance and each .draw line once, when it first comes into view. The movement itself is in globals.css. */
export default function Motion() {
  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-on', '');
        watcher.unobserve(entry.target);
      }
    });
    document.querySelectorAll('[data-in], .draw').forEach((element) => watcher.observe(element));
    return () => watcher.disconnect();
  }, []);
  return null;
}
