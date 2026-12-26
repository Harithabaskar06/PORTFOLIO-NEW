import { useApp } from '../app.js';
import { person } from '../content.js';
import Notepad from './Notepad.jsx';
import Pill from './Pill.jsx';
import Portrait from './Portrait.jsx';

export default function Hero() {
  const { openCard, openHire, scrollTo } = useApp();
  return (
    <section className="hero" aria-label="Introduction">
      <div className="shell hero-main">
        <div className="hero-copy">
          <p className="eyebrow">{person.role} · {person.company}</p>
          <h1>
            Hi, I'm {person.firstName}.
            <span>I am a<span className="sr"> {person.roles[0]}</span></span>
          </h1>
          <Notepad />
          <div className="actions">
            <Pill onClick={openHire}>Hire me</Pill>
            <Pill quiet onClick={() => scrollTo('#works')}>See my work</Pill>
          </div>
        </div>
        <div className="hero-portrait">
          <Portrait />
          <button type="button" className="ability-pill" onClick={openCard}>My ability card</button>
        </div>
      </div>
      <div className="hero-bar">
        <div className="shell">
          <span>{person.stats}</span>
          <span className="hero-place">{person.location} · {person.experience}</span>
          <button type="button" onClick={() => scrollTo('#works')}>Scroll to explore <i>↓</i></button>
        </div>
      </div>
    </section>
  );
}
