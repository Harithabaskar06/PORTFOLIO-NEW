import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { about, experience, person, projects, skills } from './content.js';

function useTitle(title) {
  useEffect(() => {
    document.title = `${title} | ${person.name}`;
  }, [title]);
}

const shapeCount = { bars: 5, panels: 3, pills: 4 };

function Art({ project }) {
  if (project.image) return <img className="shot" src={project.image} alt={`Screenshot of ${project.title}`} />;
  return (
    <div className={`art art-${project.art}`} aria-hidden="true">
      {Array.from({ length: shapeCount[project.art] }, (_, i) => <i key={i} />)}
    </div>
  );
}

// Each word starts as a wireframe box, then resolves into finished type.
function WireframeHeading({ text }) {
  return (
    <h1>
      {text.split(' ').map((word, i) => (
        <span key={i}><span className="word" style={{ '--i': i }}>{word}</span>{' '}</span>
      ))}
    </h1>
  );
}

function ContactPanel({ as: Heading = 'h2' }) {
  return (
    <section className="contact">
      <Heading>Have something that needs building?</Heading>
      <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
      <p>{person.links.map((l) => <a className="link" href={l.url} key={l.label}>{l.label}</a>)}</p>
    </section>
  );
}

export function Home() {
  useTitle(person.role);
  return (
    <>
      <section className="hero">
        <WireframeHeading text={person.headline} />
        <div className="hero-foot">
          <p>{person.intro}</p>
          <div className="actions">
            <a className="button" href="#work">See my work</a>
            <Link className="link" to="/contact" viewTransition>Get in touch</Link>
          </div>
        </div>
      </section>
      <section id="work">
        <h2>Selected work</h2>
        {projects.map((p) => (
          <article className="project" key={p.slug}>
            <Art project={p} />
            <div className="copy">
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <p className="stack">{p.stack}</p>
              <Link className="link" to={`/work/${p.slug}`} viewTransition>
                Read about it<span className="sr">: {p.title}</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <ContactPanel />
    </>
  );
}

export function Project() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;
  // The key replays the page's entrance when moving between projects.
  return <ProjectDetail key={slug} project={projects[index]} next={projects[(index + 1) % projects.length]} />;
}

function ProjectDetail({ project, next }) {
  useTitle(project.title);
  return (
    <>
      <section className="page-head">
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
        <div className="actions">
          <a className="button" href={project.url}>Visit project</a>
          <span>{project.stack}</span>
        </div>
      </section>
      <section className="feature"><Art project={project} /></section>
      <section className="story">
        <h2>The problem</h2><p>{project.problem}</p>
        <h2>What I did</h2><p>{project.approach}</p>
        <h2>The result</h2><p>{project.result}</p>
      </section>
      <section className="next">
        <p>Next project</p>
        <Link to={`/work/${next.slug}`} viewTransition>{next.title}</Link>
      </section>
    </>
  );
}

export function About() {
  useTitle('About');
  return (
    <>
      <section className="page-head">
        <h1>{about.title}</h1>
        {about.paragraphs.map((text) => <p className="lead" key={text}>{text}</p>)}
      </section>
      <section className="split">
        <h2>What I work with</h2>
        <dl>{skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}</dl>
      </section>
      <section className="split">
        <h2>Experience</h2>
        <ol>
          {experience.map((job) => (
            <li key={job.when}>
              <span className="when">{job.when}</span>
              <div><h3>{job.role}</h3><p>{job.text}</p></div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

export function Contact() {
  useTitle('Contact');
  return <ContactPanel as="h1" />;
}

export function NotFound() {
  useTitle('Page not found');
  return (
    <section className="page-head">
      <h1>This page doesn't exist</h1>
      <p className="lead">The address may have changed.</p>
      <Link className="button" to="/">Go to my work</Link>
    </section>
  );
}
