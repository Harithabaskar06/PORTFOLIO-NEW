// All of the site's text lives here. Replace everything in [square brackets].

export const person = {
  name: 'Nowsath',
  role: 'Frontend Engineer',
  email: 'you@example.com',
  headline: 'I build interfaces that hold up when people actually use them.',
  intro:
    "I'm Nowsath, a frontend engineer based in [your city]. I care about fast pages, clear layouts and code the next person can read.",
  links: [
    { label: 'GitHub', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Résumé', url: '#' },
  ],
};

// `slug` is the page address: /work/project-one
// `art` picks the placeholder graphic: bars, panels or pills.
// To use a screenshot, put it in /public and add: image: '/my-screenshot.png'
export const projects = [
  {
    slug: 'project-one',
    title: '[Project one]',
    summary: '[What it does, who uses it, and the hardest problem you solved.]',
    stack: '[React, TypeScript, Node]',
    art: 'bars',
    url: '#',
    problem: '[What was wrong or missing before you started?]',
    approach: '[What did you build, and which decisions mattered most?]',
    result: '[What changed? Use a real number if you have one.]',
  },
  {
    slug: 'project-two',
    title: '[Project two]',
    summary: '[What it does, and what changed because you built it.]',
    stack: '[Next.js, Tailwind CSS]',
    art: 'panels',
    url: '#',
    problem: '[What was wrong or missing before you started?]',
    approach: '[What did you build, and which decisions mattered most?]',
    result: '[What changed? Use a real number if you have one.]',
  },
  {
    slug: 'project-three',
    title: '[Project three]',
    summary: '[What it does, and what you would do differently now.]',
    stack: '[JavaScript, CSS]',
    art: 'pills',
    url: '#',
    problem: '[What was wrong or missing before you started?]',
    approach: '[What did you build, and which decisions mattered most?]',
    result: '[What changed? Use a real number if you have one.]',
  },
];

export const about = {
  title: 'How I got here',
  paragraphs: [
    '[How you started building for the web.]',
    '[The kind of work you do now and what you are good at.]',
    '[What you want to work on next.]',
  ],
};

export const skills = [
  { group: 'Languages', items: '[TypeScript, JavaScript, HTML, CSS]' },
  { group: 'Frameworks', items: '[React, Next.js]' },
  { group: 'Quality', items: '[Testing, accessibility, performance]' },
  { group: 'Tools', items: '[Git, Figma, Vite]' },
];

export const experience = [
  {
    when: '[Year] to now',
    role: '[Job title], [Company]',
    text: '[One or two sentences on what you own and a result you can point to.]',
  },
  { when: '[Year] to [year]', role: '[Job title], [Company]', text: '[What you built and what you learned.]' },
];
