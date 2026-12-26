import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../app.js';

// A small robot whose eyes follow the pointer. Click it to make it jump.
export default function Robot() {
  const ref = useRef(null);
  const [jumping, setJumping] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return;
    function onMove(e) {
      const box = ref.current.getBoundingClientRect();
      if (box.top > innerHeight || box.bottom < 0) return;
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const reach = Math.min(3, dist / 40);
      ref.current.style.setProperty('--ex', `${(dx / dist) * reach}px`);
      ref.current.style.setProperty('--ey', `${(dy / dist) * reach}px`);
    }
    addEventListener('pointermove', onMove, { passive: true });
    return () => removeEventListener('pointermove', onMove);
  }, []);

  return (
    <button ref={ref} type="button" className={jumping ? 'robot is-jumping' : 'robot'} aria-label="Play with the footer robot"
      onClick={() => setJumping(true)} onAnimationEnd={(e) => e.animationName === 'robot-jump' && setJumping(false)}>
      <svg viewBox="0 0 72 76" aria-hidden="true">
        <defs>
          <linearGradient id="rb" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#c3c6ce" /></linearGradient>
        </defs>
        <path d="M36 14V7" stroke="#aab" strokeWidth="2.5" /><circle cx="36" cy="5" r="4" fill="#ffb400" />
        <rect x="4" y="25" width="8" height="15" rx="4" fill="#9fa4b0" /><rect x="60" y="25" width="8" height="15" rx="4" fill="#9fa4b0" />
        <rect x="9" y="13" width="54" height="38" rx="17" fill="url(#rb)" />
        <rect x="15" y="20" width="42" height="24" rx="11" fill="#14161c" />
        <g className="robot-eyes" fill="#ffd76a"><ellipse cx="28" cy="31" rx="3.6" ry="4.6" /><ellipse cx="44" cy="31" rx="3.6" ry="4.6" /></g>
        <path d="M32 38.5q4 2.6 8 0" stroke="#ffd76a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path className="robot-arm" d="M20 56l-7 6" stroke="#c3c6ce" strokeWidth="6" strokeLinecap="round" /><path d="M52 56l7 6" stroke="#c3c6ce" strokeWidth="6" strokeLinecap="round" />
        <rect x="21" y="52" width="30" height="18" rx="8" fill="url(#rb)" /><circle cx="36" cy="60" r="3" fill="#ffb400" />
        <rect x="23" y="69" width="10" height="7" rx="3.5" fill="#9fa4b0" /><rect x="39" y="69" width="10" height="7" rx="3.5" fill="#9fa4b0" />
      </svg>
    </button>
  );
}
