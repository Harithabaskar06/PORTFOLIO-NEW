import { createContext, useContext, useEffect, useState } from 'react';
import { doors, person } from './content.js';

export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const navLinks = [
  { to: '/', label: 'Home' },
  ...doors.map((d) => ({ to: `/${d.slug}`, label: d.nav })),
  { to: '/my-story', label: 'My story' },
  { to: '/contact', label: 'Contact' },
];

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
  }, [title, description]);
}

export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return {
    time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }).replace(' ', '').toLowerCase(),
    date: now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

export const socialLinks = person.links.filter((l) => l.url);
