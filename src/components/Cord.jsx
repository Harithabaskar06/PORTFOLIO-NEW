import { useEffect, useRef } from 'react';
import { reducedMotion, useApp } from '../app.js';

const WIDTH = 420;
const HEIGHT = 640;
const SEGMENTS = 14;
const STEP = 1 / 120;
const PULL_TO_TOGGLE = 40;

const layout = () => {
  if (innerWidth < 640) return { right: 15, length: 78, scale: 0.75 };
  if (innerWidth < 1200) return { right: 36, length: 268, scale: 1 };
  return { right: 85, length: 268, scale: 1 };
};

// The light switch: a rope simulated with Verlet points and drawn on canvas.
// A real button sits over the handle, so clicks and keys work too.
export default function Cord() {
  const { mode, toggleMode } = useApp();
  const canvasRef = useRef(null);
  const buttonRef = useRef(null);
  const wasDragged = useRef(false);
  const tug = useRef(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const button = buttonRef.current;
    const ctx = canvas.getContext('2d');
    const still = reducedMotion();
    let place = layout();
    let points = [];
    let grab = null;
    let frame = 0;
    let last = 0;
    let quietFor = 0;

    function reset() {
      place = layout();
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = WIDTH * ratio;
      canvas.height = HEIGHT * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const x = WIDTH - place.right;
      points = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
        const y = (place.length * i) / SEGMENTS;
        return { x, y, px: x, py: y };
      });
      draw();
      wake();
    }

    function step() {
      const gravity = 2600 * STEP * STEP;
      for (let i = 1; i <= SEGMENTS; i++) {
        const p = points[i];
        const vx = (p.x - p.px) * 0.993;
        const vy = (p.y - p.py) * 0.993;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + gravity;
      }
      const end = points[SEGMENTS];
      let rest = place.length / SEGMENTS;
      if (grab) {
        end.x = grab.x;
        end.y = grab.y;
        rest = Math.max(rest, Math.hypot(grab.x - points[0].x, grab.y) / SEGMENTS);
      }
      for (let n = 0; n < 24; n++) {
        for (let i = 0; i < SEGMENTS; i++) {
          const a = points[i];
          const b = points[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const shift = (dist - rest) / dist;
          const aFixed = i === 0;
          const bFixed = grab && i + 1 === SEGMENTS;
          const share = aFixed || bFixed ? 1 : 0.5;
          if (!aFixed) { a.x += dx * shift * share; a.y += dy * shift * share; }
          if (!bFixed) { b.x -= dx * shift * share; b.y -= dy * shift * share; }
        }
      }
    }

    function draw() {
      const end = points[SEGMENTS];
      const before = points[SEGMENTS - 1];
      const angle = Math.atan2(end.y - before.y, end.x - before.x) - Math.PI / 2;
      const dark = document.documentElement.dataset.mode === 'dark';
      const s = place.scale;
      ctx.clearRect(0, 0, WIDTH, HEIGHT);

      const rope = () => {
        ctx.beginPath();
        ctx.moveTo(points[0].x, -4);
        points.forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.stroke();
      };
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.save();
      ctx.translate(6, 4);
      ctx.strokeStyle = dark ? 'rgba(0,0,0,.45)' : 'rgba(26,24,24,.12)';
      ctx.lineWidth = 5 * s;
      rope();
      ctx.restore();
      ctx.strokeStyle = '#8d7a60';
      ctx.lineWidth = 5 * s;
      rope();
      ctx.strokeStyle = '#e4d8c2';
      ctx.lineWidth = 3.6 * s;
      ctx.setLineDash([3, 1.4]);
      rope();
      ctx.setLineDash([]);

      ctx.save();
      ctx.translate(end.x, end.y);
      ctx.rotate(angle);
      ctx.scale(s, s);
      ctx.shadowColor = dark ? 'rgba(0,0,0,.6)' : 'rgba(26,24,24,.3)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 6;
      ctx.shadowOffsetY = 5;
      const wood = ctx.createLinearGradient(-13, 0, 13, 0);
      wood.addColorStop(0, '#4e2814');
      wood.addColorStop(0.35, '#a8683c');
      wood.addColorStop(0.6, '#7d4524');
      wood.addColorStop(1, '#371a0b');
      ctx.fillStyle = wood;
      ctx.beginPath();
      ctx.moveTo(-5, 8);
      ctx.bezierCurveTo(-8, 16, -13, 22, -13, 32);
      ctx.bezierCurveTo(-13, 50, 13, 50, 13, 32);
      ctx.bezierCurveTo(13, 22, 8, 16, 5, 8);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      const brass = ctx.createLinearGradient(-6, 0, 6, 0);
      brass.addColorStop(0, '#8a6526');
      brass.addColorStop(0.4, '#f0d58e');
      brass.addColorStop(1, '#7c5a20');
      ctx.fillStyle = brass;
      ctx.fillRect(-5.5, -1, 11, 10);
      ctx.fillStyle = 'rgba(60,40,10,.5)';
      ctx.fillRect(-5.5, 3, 11, 1);
      ctx.restore();

      const reach = 24 * s;
      const cx = end.x - Math.sin(angle) * reach;
      const cy = end.y + Math.cos(angle) * reach;
      button.style.transform = `translate(${cx - WIDTH}px, ${cy}px) translate(-50%, -50%)`;
    }

    function loop(now) {
      let elapsed = Math.min((now - last) / 1000, 0.05);
      last = now;
      while (elapsed > 0) {
        step();
        elapsed -= STEP;
      }
      draw();
      const speed = points.reduce((sum, p) => sum + Math.abs(p.x - p.px) + Math.abs(p.y - p.py), 0);
      quietFor = speed < 0.12 && !grab ? quietFor + 1 : 0;
      frame = quietFor > 30 ? 0 : requestAnimationFrame(loop);
    }

    function wake() {
      if (still || frame) return;
      quietFor = 0;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }

    // Pointer position in canvas coordinates.
    const toLocal = (e) => ({ x: e.clientX - (document.documentElement.clientWidth - WIDTH), y: e.clientY });
    let start = null;
    let pulled = 0;

    function onDown(e) {
      if (still || e.button !== 0) return;
      const p = toLocal(e);
      const end = points[SEGMENTS];
      start = { ...p, dx: end.x - p.x, dy: end.y - p.y };
      pulled = 0;
      wasDragged.current = false;
      button.setPointerCapture(e.pointerId);
    }
    function onMove(e) {
      if (!start) return;
      const p = toLocal(e);
      if (!grab && Math.hypot(p.x - start.x, p.y - start.y) < 5) return;
      wasDragged.current = true;
      let x = p.x + start.dx - points[0].x;
      let y = Math.max(20, p.y + start.dy);
      const dist = Math.hypot(x, y);
      const max = place.length + 110;
      if (dist > max) { x *= max / dist; y *= max / dist; }
      grab = { x: x + points[0].x, y };
      pulled = Math.max(pulled, Math.min(dist, max) - place.length);
      wake();
    }
    function onUp() {
      if (!start) return;
      if (grab && pulled > PULL_TO_TOGGLE) toggleMode();
      start = null;
      grab = null;
      wake();
    }

    tug.current = () => {
      if (still) return;
      const end = points[SEGMENTS];
      end.px = end.x - 2.5;
      end.py = end.y + 6;
      wake();
    };

    // Redraw when the theme changes, since the shadows differ.
    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, { attributeFilter: ['data-mode'] });
    reset();
    tug.current();
    button.addEventListener('pointerdown', onDown);
    button.addEventListener('pointermove', onMove);
    button.addEventListener('pointerup', onUp);
    button.addEventListener('pointercancel', onUp);
    addEventListener('resize', reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      button.removeEventListener('pointerdown', onDown);
      button.removeEventListener('pointermove', onMove);
      button.removeEventListener('pointerup', onUp);
      button.removeEventListener('pointercancel', onUp);
      removeEventListener('resize', reset);
    };
  }, [toggleMode]);

  function onClick() {
    if (wasDragged.current) {
      wasDragged.current = false;
      return;
    }
    tug.current();
    toggleMode();
  }

  return (
    <div className="cord">
      <canvas ref={canvasRef} style={{ width: WIDTH, height: HEIGHT }} aria-hidden="true" />
      <button ref={buttonRef} type="button" role="switch" aria-checked={mode === 'dark'} aria-label="Dark mode (pull the cord)" onClick={onClick} />
    </div>
  );
}
