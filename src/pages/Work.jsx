import { usePageMeta } from '../app.js';
import { ArrowLeft } from '../components/Icons.jsx';
import Pill from '../components/Pill.jsx';
import { person } from '../content.js';
import { Link } from 'react-router';

function Device({ project }) {
  return (
    <div className="device" aria-hidden={!project.image}>
      {project.image ? <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" /> : (
        <div className="device-screen">
          <b>{project.title}</b>
          <p>{project.screenTabs.map((t, i) => <span key={i}>{t}</span>)}</p>
          <strong>{project.screenTitle}</strong>
          <div><i /><i /><i /></div>
        </div>
      )}
    </div>
  );
}

export default function Work({ door }) {
  usePageMeta(`${door.title} — ${person.fullName}`, `${door.title} projects by ${person.fullName}. ${door.tagline}.`);
  return (
    <div className="page">
      <header className="shell page-head">
        <h1>{door.title}</h1>
        <p>{door.intro}</p>
      </header>
      <div className="shell projects">
        {door.projects.map((p, i) => (
          <article className="project" key={p.id} style={{ '--i': i, '--bg': `var(--card-${(i % 3) + 1})` }}>
            <div className="project-copy">
              <p className="mono">{p.eyebrow}</p>
              <h2>{p.title}</h2>
              <p className="project-sub">{p.subtitle}</p>
              <p>{p.description}</p>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.url && <Pill href={p.url}>Visit preview</Pill>}
            </div>
            <Device project={p} />
          </article>
        ))}
      </div>
      <Link className="back-doors" to="/#works"><ArrowLeft /> Back to the doors</Link>
    </div>
  );
}
