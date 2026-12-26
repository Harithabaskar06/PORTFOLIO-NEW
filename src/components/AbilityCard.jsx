import { useEffect, useRef } from 'react';
import { reducedMotion } from '../app.js';
import { abilityCard, person } from '../content.js';
import Dialog from './Dialog.jsx';
import { Close } from './Icons.jsx';
import Portrait from './Portrait.jsx';

function Sparks() {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const spawn = (y) => ({ x: Math.random() * innerWidth, y, r: 1 + Math.random() ** 3 * 13, vx: (Math.random() - 0.5) * 12, vy: -8 - Math.random() * 22, phase: Math.random() * 6.3 });
    let sparks = [];
    let frame = 0;
    let last = performance.now();
    function resize() {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
      sparks = Array.from({ length: Math.min(60, innerWidth / 18) }, () => spawn(Math.random() * innerHeight));
    }
    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparks.forEach((s, i) => {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.y < -20) sparks[i] = spawn(innerHeight + 20);
        ctx.globalAlpha = 0.45 + 0.35 * Math.sin(now / 700 + s.phase);
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, '#ffce85');
        g.addColorStop(0.3, '#d9853b');
        g.addColorStop(1, 'rgba(160,80,20,0)');
        ctx.fillStyle = g;
        ctx.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
      });
      frame = requestAnimationFrame(tick);
    }
    resize();
    frame = requestAnimationFrame(tick);
    addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="sparks" aria-hidden="true" />;
}

function Skill({ name, score }) {
  const filled = Math.round(score / 10);
  return (
    <li>
      <span>{name}</span>
      <span className="diamonds" aria-hidden="true">{'◆'.repeat(filled)}{'◇'.repeat(10 - filled)}</span>
      <b>{score}</b>
    </li>
  );
}

export default function AbilityCard({ onClose }) {
  const card = useRef(null);
  const flip = useRef(() => {});

  // Tilt with the pointer, rotate on drag, flip on tap.
  useEffect(() => {
    const el = card.current;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let base = 0;
    let drag = null;
    let frame = 0;
    let last = 0;

    function render(time) {
      const dt = Math.min(Math.max(time - last, 0) / 1000, 0.05);
      last = time;
      const ease = reducedMotion() ? 1 : 1 - Math.exp(-dt * 8);
      now.x += (target.x - now.x) * ease;
      now.y += (target.y + base - now.y) * ease;
      el.style.transform = `rotateX(${now.x}deg) rotateY(${now.y}deg)`;
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y + base - now.y) > 0.02;
      frame = moving ? requestAnimationFrame(render) : 0;
    }
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(render);
    };

    function onMove(e) {
      if (drag) {
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 6) drag.moved = true;
        target.y = drag.y + dx * 0.5;
      } else if (e.pointerType === 'mouse' && !reducedMotion()) {
        const px = e.clientX / innerWidth - 0.5;
        const py = e.clientY / innerHeight - 0.5;
        target.x = -py * 22;
        target.y = px * 28;
        el.style.setProperty('--mx', `${50 + px * 90}%`);
        el.style.setProperty('--my', `${50 + py * 90}%`);
      }
      wake();
    }
    function onDown(e) {
      drag = { x: e.clientX, y: target.y, moved: false };
      el.setPointerCapture(e.pointerId);
    }
    function onUp() {
      if (!drag) return;
      const { moved } = drag;
      drag = null;
      if (moved) {
        // Settle on whichever face is nearest.
        base = Math.round((base + target.y) / 180) * 180;
        target.y = 0;
      } else base += 180;
      wake();
    }
    flip.current = () => { base += 180; wake(); };

    el.addEventListener('pointerdown', onDown);
    addEventListener('pointermove', onMove);
    addEventListener('pointerup', onUp);
    addEventListener('pointercancel', onUp);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerdown', onDown);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerup', onUp);
      removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <Dialog className="ability" label={`${person.fullName}: ability card`} onClose={onClose}>
      <Sparks />
      <p className="ability-name"><span className="mono">{person.fullName}</span><i>Ability card</i></p>
      <button type="button" className="ability-close" onClick={onClose}><Close /> Close</button>
      <div className="ability-stage">
        <div className="burn">
          <div className="tcard" ref={card}>
            <div className="tface">
              <div className="tinner">
                <h2>{person.fullName}</h2>
                <div className="tphoto"><Portrait /></div>
                <p className="trole">{person.role}</p>
                <ul className="tskills">{abilityCard.skills.map((s) => <Skill key={s.name} {...s} />)}</ul>
                <ul className="tpills">{abilityCard.pills.map((p) => <li key={p.label}>{p.label} <b>{p.value}</b></li>)}</ul>
              </div>
            </div>
            <div className="tface tback"><div className="tinner"><span className="tmark">{person.firstName[0]}</span><p>{abilityCard.back}</p></div></div>
          </div>
        </div>
        <button type="button" className="ability-hint mono" onClick={() => flip.current()} aria-label="Flip the card">Move to tilt · Drag to rotate · Tap to flip</button>
      </div>
    </Dialog>
  );
}
