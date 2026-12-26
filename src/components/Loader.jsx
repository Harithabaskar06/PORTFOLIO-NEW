import { useEffect, useState } from 'react';
import { reducedMotion } from '../app.js';
import { doors, person } from '../content.js';

const KEY = 'intro_seen';
const COUNT_MS = 1250;
const LEAVE_MS = 850;

function shouldPlay() {
  try {
    return !reducedMotion() && !sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

// Opening curtain, shown once per browser session.
export default function Loader() {
  const [phase, setPhase] = useState(() => (shouldPlay() ? 'counting' : 'done'));
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (phase === 'done') return;
    if (phase === 'leaving') {
      sessionStorage.setItem(KEY, '1');
      const id = setTimeout(() => setPhase('done'), LEAVE_MS);
      return () => clearTimeout(id);
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, Math.max(0, now - start) / COUNT_MS);
      setCount(Math.round((1 - (1 - t) ** 2.5) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else setPhase('leaving');
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className={`loader ${phase === 'leaving' ? 'is-leaving' : ''}`} aria-hidden="true">
      {doors.map((d, i) => <div key={d.slug} className="loader-strip" data-color={d.color} style={{ '--i': i, '--from': i % 2 ? '100%' : '-100%' }}>{d.title}</div>)}
      <div className="loader-strip loader-last" style={{ '--i': doors.length, '--from': '-100%' }}>
        <span>{person.fullName}</span>
        <div className="loader-count">
          <b>{String(count).padStart(3, '0')}</b>
          <i><span style={{ transform: `scaleX(${count / 100})` }} /></i>
          <small>Opening up the work</small>
        </div>
      </div>
    </div>
  );
}
