'use client';
import { useEffect, useRef, type PointerEvent } from 'react';
import Icon from './Icons';
import Quote from './Quote';

const PHONE = '(max-width: 999px)';

/** Every link to #form opens this: a panel from the right, or on a phone a sheet from the bottom. Without JavaScript the link goes to the form at the end of the page. */
export default function Sheet() {
  const box = useRef<HTMLDialogElement>(null);
  const from = useRef(0);

  useEffect(() => {
    const sheet = box.current!;
    const open = () => { if (!sheet.open) sheet.showModal(); };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href$="#form"]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      open();
    };
    const onClose = () => { sheet.style.transform = ''; };
    // On a phone the form at the end of the page is left out, so a direct link to it opens the sheet instead.
    document.addEventListener('click', onClick, true);
    sheet.addEventListener('close', onClose);
    const onHash = () => { if (location.hash === '#form' && matchMedia(PHONE).matches) open(); };
    addEventListener('hashchange', onHash);
    onHash();
    return () => { document.removeEventListener('click', onClick, true); sheet.removeEventListener('close', onClose); removeEventListener('hashchange', onHash); };
  }, []);

  const down = (event: PointerEvent) => {
    if ((event.target as Element).closest('button') || !matchMedia(PHONE).matches) return;
    from.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const drag = (event: PointerEvent) => { if (from.current) box.current!.style.transform = `translateY(${Math.max(0, event.clientY - from.current)}px)`; };
  const drop = (event: PointerEvent) => {
    if (from.current && event.clientY - from.current > 90) box.current!.close();
    else box.current!.style.transform = '';
    from.current = 0;
  };

  return (
    <dialog ref={box} className="quote-sheet" id="quote" aria-label="Get a quote" onClick={(event) => { if (event.target === box.current) box.current.close(); }}>
      <div className="sheet-bar" onPointerDown={down} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop}>
        <h2>Get a quote</h2>
        <button type="button" aria-label="Close" onClick={() => box.current!.close()}><Icon name="close" size={20} weight={5} /></button>
      </div>
      <Quote />
    </dialog>
  );
}
