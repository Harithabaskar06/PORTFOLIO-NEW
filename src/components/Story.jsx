import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { timeline } from '../content.js';

const GLOWS = [['#f0a070', '#a9cf8f'], ['#f0a070', '#e9b9c4'], ['#a5cb8c', '#a3b9e4'], ['#a3b9e4', '#f0c68a']];
const DIGITS = Array.from({ length: 10 }, (_, i) => i);
const pad = (n) => String(n).padStart(2, '0');

export default function Story() {
  const [current, setCurrent] = useState(0);
  const section = useRef(null);
  const list = useRef(null);
  const job = timeline[current];
  const glow = GLOWS[current % GLOWS.length];

  useEffect(() => {
    function update(self) {
      section.current.style.setProperty('--p', self.progress);
      const mark = innerHeight * 0.62;
      const passed = [...list.current.children].filter((li) => li.getBoundingClientRect().top < mark).length;
      setCurrent(Math.max(0, passed - 1));
    }
    const trigger = ScrollTrigger.create({ trigger: list.current, start: 'top 50%', end: 'bottom 50%', onUpdate: update, onRefresh: update });
    return () => trigger.kill();
  }, []);

  return (
    <section className="story" ref={section} aria-labelledby="story-title" style={{ '--g1': glow[0], '--g2': glow[1] }}>
      <div className="story-backdrop" aria-hidden="true"><div><i /><i /></div></div>
      <div className="shell story-grid">
        <div className="story-side">
          <svg className="story-clock" viewBox="0 0 400 400" aria-hidden="true">
            {[60, 95, 130, 165, 198].map((r, i) => <circle key={r} cx="200" cy="200" r={r} strokeDasharray={i % 2 ? '1 9' : 'none'} />)}
            {Array.from({ length: 24 }, (_, i) => <path key={i} d={i % 2 ? 'M200 14v10' : 'M200 48v14'} transform={`rotate(${i * 15} 200 200)`} />)}
          </svg>
          <p className="eyebrow">My story</p>
          <h2 id="story-title">Let's go back in time.</h2>
          <div className="odometer" role="img" aria-label={job.year}>
            {job.year.split('').map((digit, i) => (
              <span key={i} aria-hidden="true"><span style={{ transform: `translateY(${-digit * 10}%)`, transitionDelay: `${i * 60}ms` }}>{DIGITS.map((d) => <b key={d}>{d}</b>)}</span></span>
            ))}
          </div>
          <p className="mono">{job.date}</p>
          <p className="story-count"><b>{pad(current + 1)}</b> / {pad(timeline.length)} <i><span /></i></p>
        </div>
        <div className="story-track">
          <div className="story-line" aria-hidden="true"><i /><b /></div>
          <ol ref={list}>
            {timeline.map((entry, i) => (
              <li key={i} className={i === current ? 'is-current' : ''}>
                <p className="mono">{entry.date}</p>
                <h3>{entry.title}</h3>
                <p className="story-place">{entry.place}</p>
                <ul>{entry.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
