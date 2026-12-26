import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router';
import { person } from './content.js';
import Inspector from './Inspector.jsx';

function initialTheme() {
  return (
    document.documentElement.dataset.theme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  );
}

export default function Layout() {
  const [theme, setTheme] = useState(initialTheme);
  const [inspecting, setInspecting] = useState(false);
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    setTheme(nextTheme);
    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <Link className="mark" to="/" viewTransition>{person.name}</Link>
        <nav aria-label="Main">
          <NavLink to="/" end viewTransition>Work</NavLink>
          <NavLink to="/about" viewTransition>About</NavLink>
          <NavLink to="/contact" viewTransition>Contact</NavLink>
        </nav>
        <div className="tools">
          <button type="button" aria-pressed={inspecting} onClick={() => setInspecting(!inspecting)}>
            Inspect
          </button>
          <button type="button" aria-label={`Switch to ${nextTheme} theme`} onClick={toggleTheme}>
            {nextTheme === 'dark' ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      {inspecting && <Inspector onClose={() => setInspecting(false)} />}
      <ScrollRestoration />
    </>
  );
}
