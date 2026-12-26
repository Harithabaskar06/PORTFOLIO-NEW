import { usePageMeta } from '../app.js';
import Pill from '../components/Pill.jsx';
import { person } from '../content.js';

export default function NotFound() {
  usePageMeta(`Page not found — ${person.fullName}`, 'This page does not exist.');
  return (
    <div className="page">
      <header className="shell page-head not-found">
        <p className="eyebrow">404</p>
        <h1>There's nothing behind this door.</h1>
        <p>The address may have changed.</p>
        <div className="actions"><Pill to="/">Go home</Pill></div>
      </header>
    </div>
  );
}
