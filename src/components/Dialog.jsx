import { useEffect, useRef } from 'react';
import { useApp } from '../app.js';

// A native modal dialog: the browser handles the focus trap and the Escape key.
export default function Dialog({ label, className, onClose, children }) {
  const ref = useRef(null);
  const { lenis } = useApp();

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    const scroller = lenis.current;
    dialog.showModal();
    scroller?.stop();
    return () => {
      dialog.close();
      scroller?.start();
      opener?.focus?.({ preventScroll: true });
    };
  }, [lenis]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      data-lenis-prevent
      onClose={() => !ref.current?.open && onClose()}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  );
}
