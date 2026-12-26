import { person } from '../content.js';

// Shows your photo, or a neutral silhouette until `person.photo` is set.
export default function Portrait() {
  if (person.photo) return <img src={person.photo} alt={`Portrait of ${person.fullName}`} />;
  return (
    <svg viewBox="-50 -70 520 630" role="img" aria-label="Placeholder for a portrait photo" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id="suit" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3b3737" /><stop offset="1" stopColor="#1f1c1c" /></linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a89c97" /><stop offset="1" stopColor="#857873" /></linearGradient>
      </defs>
      <path d="M178 150h64v72l-32 34-32-34z" fill="#7b6f6a" />
      <path d="M146 92c0-52 28-78 64-78s64 26 64 78c0 50-26 92-64 92s-64-42-64-92z" fill="url(#skin)" />
      <path d="M140 100c-10-62 22-94 70-94 50 0 82 30 70 94-4-26-16-40-34-46-28 8-60 8-78 0-16 8-24 22-28 46z" fill="#4b4441" />
      <path d="M174 204l36 40 36-40 30 14-40 342h-52l-40-342z" fill="#ece7e2" />
      <path d="M172 204c-48 20-92 26-108 62-22 52-34 190-38 294h170l14-250z" fill="url(#suit)" />
      <path d="M248 204c48 20 92 26 108 62 22 52 34 190 38 294H224l-14-250z" fill="url(#suit)" />
      <path d="M172 204l-20 62 26 12-14 16 46 90zM248 204l20 62-26 12 14 16-46 90z" fill="#484343" />
      <path d="M96 350l-10 210M324 350l10 210" stroke="#151313" strokeWidth="2" />
    </svg>
  );
}
