import { useEffect, useState } from 'react';
import { reducedMotion } from '../app.js';
import { person } from '../content.js';

const { roles } = person;
const RINGS = 13;
const HOLD_MS = 2600;

const Sheet = ({ index, ...rest }) => (
  <div {...rest}>
    <span>{roles[index]}</span>
    <small>{String(index + 1).padStart(2, '0')} / {String(roles.length).padStart(2, '0')}</small>
  </div>
);

// A spiral pad that flips to the next role every few seconds. Hover pauses it.
export default function Notepad() {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [paused, setPaused] = useState(false);
  const next = (index + 1) % roles.length;

  useEffect(() => {
    if (flipping || paused || roles.length < 2 || reducedMotion()) return;
    const id = setTimeout(() => setFlipping(true), HOLD_MS);
    return () => clearTimeout(id);
  }, [flipping, paused, index]);

  function onFlipped() {
    setIndex(next);
    setFlipping(false);
  }

  return (
    <div className="pad" aria-hidden="true" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="pad-body">
        {/* Every role is laid out invisibly so the pad always fits the longest. */}
        <div className="pad-sizer">{roles.map((r) => <span key={r}>{r}</span>)}</div>
        <Sheet className="pad-sheet" index={flipping ? next : index} />
        {flipping && <Sheet className="pad-sheet is-flipping" index={index} onAnimationEnd={onFlipped} />}
        <div className="pad-rings">{Array.from({ length: RINGS }, (_, i) => <i key={i} />)}</div>
      </div>
    </div>
  );
}
