import { socialLinks, useClock, usePageMeta } from '../app.js';
import HireForm from '../components/HireForm.jsx';
import { person } from '../content.js';

export default function Contact() {
  const { time } = useClock();
  usePageMeta(`Contact — ${person.fullName}`, `Get in touch with ${person.fullName} about a project.`);
  return (
    <div className="page shell contact">
      <div>
        <p className="eyebrow">Contact</p>
        <h1>Don't be shy. Let's build something great.</h1>
        <p className="contact-intro">Have a project, an idea or a question? Send me a note and tell me what you're working on.</p>
        <dl>
          <div><dt className="mono">Mail me</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
          {person.phone && <div><dt className="mono">Call me</dt><dd><a href={`tel:${person.phone.replace(/\s/g, '')}`}>{person.phone}</a></dd></div>}
          <div><dt className="mono">Based in</dt><dd>{person.location}</dd></div>
          <div><dt className="mono">Availability</dt><dd>{person.available}</dd></div>
          <div><dt className="mono">Local time</dt><dd>{time}</dd></div>
        </dl>
        {socialLinks.length > 0 && <p className="contact-links">{socialLinks.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</p>}
      </div>
      <div className="contact-card"><HireForm /></div>
    </div>
  );
}
