'use client';
import { useEffect } from 'react';

/**
 * Feeds the movement in globals.css:
 * [data-in] gets data-on once, when it first comes into view;
 * [data-live] gets data-on only while it is on screen, so loops rest when nobody can see them;
 * [data-scroll] gets --p, from 0 as it enters the screen to 1 once it fills it.
 */
export default function Motion() {
  useEffect(() => {
    const once = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) { target.setAttribute('data-on', ''); once.unobserve(target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('[data-in]').forEach((element) => once.observe(element));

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

    return () => {
      once.disconnect(); loops.disconnect(); cancelAnimationFrame(queued);
      removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll);
    };
  }, []);
  return null;
}
