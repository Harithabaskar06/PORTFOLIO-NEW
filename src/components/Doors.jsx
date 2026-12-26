import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { reducedMotion, useApp } from '../app.js';
import { doors } from '../content.js';
import { Check } from './Icons.jsx';

const isCarousel = () => matchMedia('(max-width: 860px)').matches;

export default function Doors() {
  const { navigate, veil } = useApp();
  const [active, setActive] = useState(null); // hovered or focused door
  const [centered, setCentered] = useState(0); // door in the middle of the mobile carousel
  const stage = useRef(null);
  const row = useRef(null);
  const cursor = useRef(null);
  const entering = useRef(null);

  useEffect(() => () => entering.current?.kill(), []);

  function enter(index) {
    if (entering.current) return;
    const path = `/${doors[index].slug}`;
    if (reducedMotion()) return navigate(path);
    const door = row.current.children[index].querySelector('.door');
    const box = door.getBoundingClientRect();
    const frame = stage.current.getBoundingClientRect();
    const origin = `${box.left + box.width / 2 - frame.left}px ${box.top + box.height / 2 - frame.top}px`;
    cursor.current.classList.remove('is-visible');
    entering.current = gsap
      .timeline({ onComplete: () => navigate(path) })
      .to(door.querySelector('.door-leaf'), { rotateY: 88, duration: 0.6, ease: 'power2.inOut' })
      .to(stage.current, { scale: 5, transformOrigin: origin, duration: 0.9, ease: 'power3.in' }, 0.2)
      .to(veil.current, { autoAlpha: 1, duration: 0.45, ease: 'power1.in' }, 0.62);
  }

  function goTo(index) {
    const cell = row.current.children[index];
    row.current.scrollTo({ left: cell.offsetLeft - (row.current.clientWidth - cell.clientWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }

  function onClick(index) {
    if (isCarousel() && index !== centered) goTo(index);
    else enter(index);
  }

  function onRowScroll() {
    const middle = row.current.scrollLeft + row.current.clientWidth / 2;
    const distances = [...row.current.children].map((c) => Math.abs(c.offsetLeft + c.clientWidth / 2 - middle));
    setCentered(distances.indexOf(Math.min(...distances)));
  }

  function onPointerMove(e) {
    if (e.pointerType !== 'mouse') return;
    cursor.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -130%)`;
  }

  return (
    <section className="doors" id="works" aria-labelledby="doors-title">
      <div className="doors-stage" ref={stage}>
        <h2 id="doors-title" className="shell">Magic happens behind the doors</h2>
        <div className="doors-caption shell" aria-live="polite">
          <h3>{doors[centered].title}</h3>
          <p className="mono">{doors[centered].tagline}</p>
        </div>
        <div className={`doors-row ${active !== null ? 'has-active' : ''}`} ref={row} onScroll={onRowScroll}>
          {doors.map((door, i) => (
            <div className={`door-cell ${active === i ? 'is-active' : ''} ${i >= doors.length / 2 ? 'opens-left' : ''}`} key={door.slug}>
              <button type="button" className="door" aria-label={`Enter ${door.title}`} aria-describedby={`door-info-${i}`} onClick={() => onClick(i)}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !isCarousel()) { onPointerMove(e); setActive(i); cursor.current.classList.add('is-visible'); } }}
                onPointerMove={onPointerMove}
                onPointerLeave={() => { setActive(null); cursor.current.classList.remove('is-visible'); }}
                onFocus={(e) => e.target.matches(':focus-visible') && !isCarousel() && setActive(i)}
                onBlur={() => setActive(null)}>
                <span className="door-room" />
                <span className="door-leaf" data-color={door.color}>
                  <span className="door-panel" />
                  <span className="door-plate">{door.plate.map((line) => <span key={line}>{line}</span>)}</span>
                  <span className="door-lever" /><span className="door-key" />
                </span>
              </button>
              <div className="door-info" id={`door-info-${i}`}>
                <h3>{door.title}</h3>
                <p className="mono">{door.tagline}</p>
                <ul>{door.bullets.map((b) => <li key={b}><span><Check /></span>{b}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
        <div className="doors-dots">
          {doors.map((d, i) => <button type="button" key={d.slug} aria-label={`Show ${d.title}`} aria-current={i === centered} onClick={() => goTo(i)} />)}
        </div>
      </div>
      <div className="door-cursor" ref={cursor} aria-hidden="true">Click to enter</div>
    </section>
  );
}
