import { Link } from 'react-router';
import { socialLinks, useApp, useClock } from '../app.js';
import { doors, person } from '../content.js';
import Pill from './Pill.jsx';
import Robot from './Robot.jsx';

export default function Footer() {
  const { openHire, scrollTo } = useApp();
  const { time } = useClock();
  return (
    <footer className="footer">
      <div className="shell">
        <p className="footer-status"><i />{person.available}</p>
        <h2>Need something built?<span>Let's make it happen.</span></h2>
        <p className="footer-text">
          I'm available for frontend work: web apps, dashboards, websites and landing pages. Tell me what you need and I'll get back to you.
        </p>
        <div className="actions">
          <Pill onClick={openHire}>Hire me</Pill>
          <Pill quiet to={`/${doors[0].slug}`}>See my work</Pill>
        </div>
        <div className="footer-line"><Robot /></div>
        <div className="footer-columns">
          <nav aria-labelledby="footer-work">
            <h3 id="footer-work">Work</h3>
            <ul className="two-up">{doors.map((d) => <li key={d.slug}><Link to={`/${d.slug}`}>{d.title}</Link></li>)}</ul>
          </nav>
          <nav aria-labelledby="footer-nav">
            <h3 id="footer-nav">Navigate</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/my-story">My story</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div>
            <h3>Status</h3>
            <ul>
              <li>{person.available}</li>
              <li>{person.location} · {person.experience}</li>
              <li>Local time {time}</li>
            </ul>
          </div>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} {person.fullName}. {person.role}.</p>
          {socialLinks.length > 0 && <p>{socialLinks.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}</p>}
          <button type="button" onClick={() => scrollTo(0)}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
