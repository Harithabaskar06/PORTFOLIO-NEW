import { useApp, usePageMeta } from '../app.js';
import Pill from '../components/Pill.jsx';
import Story from '../components/Story.jsx';
import { person, story } from '../content.js';

export default function MyStory() {
  const { openCard } = useApp();
  usePageMeta(`My story — ${person.fullName}`, `The path of ${person.fullName}, ${person.role.toLowerCase()}, so far.`);
  return (
    <div className="page">
      <header className="shell page-head">
        <p className="eyebrow">My story</p>
        <h1>{story.headline}</h1>
        <p>{story.intro}</p>
        <div className="actions">
          <Pill onClick={openCard}>Inspect ability card</Pill>
          <Pill quiet to="/contact">Start a project</Pill>
        </div>
      </header>
      <Story />
      <section className="philosophy">
        <div className="shell">
          <h2>Working philosophy</h2>
          <ol>
            {story.philosophy.map((p, i) => <li key={p.title}><span className="mono">0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></li>)}
          </ol>
        </div>
        {story.certificates.length > 0 && (
          <div className="shell certificates">
            <h2>Certificates</h2>
            <ul>
              {story.certificates.map((c) => (
                <li key={c.title}><p className="mono">{c.issuer} · {c.date}</p><h3>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.title} ↗</a> : c.title}</h3></li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
