import { useEffect, useRef } from 'react';

// Outlines the layout and describes the element under the pointer.
export default function Inspector({ onClose }) {
  const readoutRef = useRef(null);

  useEffect(() => {
    const readout = readoutRef.current;
    let target = null;

    function clear() {
      target?.classList.remove('target');
      target = null;
      readout.hidden = true;
    }

    function onMove(event) {
      const el = event.target instanceof Element && event.target.closest('main *');
      if (!el) return clear();
      if (el !== target) {
        clear();
        target = el;
        el.classList.add('target');
        const box = el.getBoundingClientRect();
        const css = getComputedStyle(el);
        readout.textContent = `<${el.localName}>  ${Math.round(box.width)} × ${Math.round(box.height)}\n${css.display}, ${Math.round(parseFloat(css.fontSize))}px text`;
        readout.hidden = false;
      }
      const x = Math.min(event.clientX + 16, innerWidth - readout.offsetWidth - 8);
      const y = Math.min(event.clientY + 16, innerHeight - readout.offsetHeight - 8);
      readout.style.transform = `translate(${Math.max(8, x)}px, ${Math.max(8, y)}px)`;
    }

    function onKey(event) {
      if (event.key === 'Escape') onClose();
    }

    document.body.classList.add('inspect');
    addEventListener('pointermove', onMove);
    addEventListener('keydown', onKey);
    return () => {
      clear();
      document.body.classList.remove('inspect');
      removeEventListener('pointermove', onMove);
      removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return <div id="readout" ref={readoutRef} aria-hidden="true" hidden />;
}
