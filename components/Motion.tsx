'use client';
import { useEffect } from 'react';

/**
 * Feeds the movement in globals.css:
 * [data-in] and .draw get data-on once, when they first come into view;
 * [data-live] gets data-on only while it is on screen, so loops rest when nobody can see them;
 * [data-scroll] gets --p, from 0 as it enters the screen to 1 once it fills it;
 * [data-tilt] gets --rx and --ry from the mouse.
 */
export default function Motion() {
  useEffect(() => {
    const once = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) { target.setAttribute('data-on', ''); once.unobserve(target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-in], .draw').forEach((element) => once.observe(element));

    const loops = new IntersectionObserver((entries) => { for (const { isIntersecting, target } of entries) target.toggleAttribute('data-on', isIntersecting); });
    document.querySelectorAll('[data-live]').forEach((element) => loops.observe(element));

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scenes = calm ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-scroll]'));
    let queued = 0;
    const measure = () => {
      queued = 0;
      for (const scene of scenes) {
        const { top, bottom } = scene.getBoundingClientRect();
        if (bottom < -200 || top > innerHeight + 200) continue;
        scene.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * 0.8 - top) / (innerHeight * 0.68))).toFixed(3));
      }
    };
    const onScroll = () => { queued ||= requestAnimationFrame(measure); };
    for (const scene of scenes) scene.style.setProperty('--p', '0');
    measure();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || calm) return;
      const card = (event.target as Element).closest?.<HTMLElement>('[data-tilt]');
      if (!card) return;
      const { left, top, width, height } = card.getBoundingClientRect();
      card.style.setProperty('--ry', `${(((event.clientX - left) / width - 0.5) * 9).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - (event.clientY - top) / height) * 7).toFixed(2)}deg`);
    };
    const onOut = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>('[data-tilt]');
      if (card && !card.contains(event.relatedTarget as Node)) { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); }
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    return () => {
      once.disconnect(); loops.disconnect(); cancelAnimationFrame(queued);
      removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onOut);
    };
  }, []);
  return null;
}
