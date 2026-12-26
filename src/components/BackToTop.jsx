import { useEffect, useRef } from 'react';
import { useApp } from '../app.js';
import { ArrowUp } from './Icons.jsx';

export default function BackToTop() {
  const ref = useRef(null);
  const { scrollTo } = useApp();

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - innerHeight;
      ref.current.style.setProperty('--progress', max > 0 ? scrollY / max : 0);
      ref.current.classList.toggle('is-visible', scrollY > innerHeight * 0.6);
    }
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button ref={ref} type="button" className="to-top" aria-label="Back to top" onClick={() => scrollTo(0)}>
      <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21.5" pathLength="1" /></svg>
      <ArrowUp />
    </button>
  );
}
