import { useCallback, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { navLinks, useClock } from '../app.js';
import { person } from '../content.js';
import Dialog from './Dialog.jsx';
import { Bars, Close } from './Icons.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { time, date } = useClock();

  return (
    <header className="header shell">
      <nav className="chip nav-chip" aria-label="Primary">
        {navLinks.map((l) => <NavLink key={l.to} to={l.to} end>{l.label}</NavLink>)}
      </nav>
      <button type="button" className="chip menu-button" aria-label="Open navigation menu" onClick={() => setOpen(true)}>
        <Bars /><span>Menu</span>
      </button>
      <p className="chip clock">
        <span>Local time</span> <strong>{time}</strong> <span className="clock-date"><i>•</i>{date}</span>
      </p>
      {open && (
        <Dialog className="menu" label="Menu" onClose={close}>
          <div className="shell">
            <div className="menu-top">
              <strong>{person.firstName}</strong>
              <button type="button" className="chip" onClick={close}><Close /> Close</button>
            </div>
            <ol>
              {navLinks.map((l, i) => (
                <li key={l.to} style={{ '--i': i }}>
                  <Link to={l.to} onClick={close}><small>0{i + 1}</small>{l.label}</Link>
                </li>
              ))}
            </ol>
          </div>
        </Dialog>
      )}
    </header>
  );
}
