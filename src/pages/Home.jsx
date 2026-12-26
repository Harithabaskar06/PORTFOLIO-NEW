import { usePageMeta } from '../app.js';
import Doors from '../components/Doors.jsx';
import Hero from '../components/Hero.jsx';
import Story from '../components/Story.jsx';
import { person } from '../content.js';

export default function Home() {
  usePageMeta(`${person.fullName} — ${person.role}`, `Portfolio of ${person.fullName}, ${person.role.toLowerCase()}.`);
  return <><Hero /><Doors /><Story /></>;
}
