// All of the site's text lives here. Replace everything in [square brackets].

export const person = {
  firstName: 'Nowsath',
  fullName: 'Nowsath',
  role: 'Frontend Engineer',
  company: '[Company]',
  email: 'you@example.com', // <- the "Hire me" form writes to this address
  phone: '', // leave empty to hide it
  location: '[City, Country]',
  experience: '[X]+ years experience',
  stats: '[X]+ projects · [your second stat]',
  available: 'Available for new work',
  replyTime: '[reply time]',
  // Your cut-out portrait. Save a transparent PNG as public/me.png and set this to '/me.png'.
  photo: '',
  // Shown in turn on the flip notepad.
  roles: ['Frontend Engineer', 'React Developer', 'JavaScript Dev', 'UI Engineer', 'Web Developer'],
  // Links with an empty url are hidden.
  links: [
    { label: 'LinkedIn', url: '' },
    { label: 'GitHub', url: '' },
    { label: 'Instagram', url: '' },
  ],
};

const placeholderProjects = (prefix) =>
  ['one', 'two', 'three'].map((n) => ({
    id: `${prefix}-${n}`,
    eyebrow: '[Tech · Type of project]',
    title: `[Project ${n}]`,
    subtitle: '[One line on what it is]',
    description: '[What it does, who uses it, and the hardest problem you solved.]',
    tags: ['[React]', '[JavaScript]', '[CSS]'],
    url: '', // the "Visit preview" button is hidden while this is empty
    image: '', // e.g. '/projects/my-shot.png', saved in the public folder
    screenTitle: '[Short headline]',
    screenTabs: ['[Tab]', '[Tab]', '[Tab]'],
  }));

// Each door leads to its own page of projects.
export const doors = [
  {
    slug: 'frontend-engineering',
    nav: 'Frontend',
    plate: ['Frontend', 'Engineer'],
    title: 'Frontend Engineering',
    tagline: 'React, JavaScript & responsive UI',
    bullets: ['React component architecture', 'Semantic HTML & modern CSS', 'Mobile-first layouts', 'Cross-browser debugging', 'Web performance'],
    color: 'navy',
    intro: '[Two sentences on the frontend work you do and what you care about.]',
    service: 'React / frontend web application',
    projects: placeholderProjects('frontend'),
  },
  {
    slug: 'dashboards',
    nav: 'Dashboards',
    plate: ['Admin', 'Dashboards'],
    title: 'Dashboards',
    tagline: 'Admin panels & data-heavy screens',
    bullets: ['Clear data tables and charts', 'Filters, search and forms', 'Role-based screens', 'Light and dark themes', 'Reusable design tokens'],
    color: 'plum',
    intro: '[Two sentences on the dashboards you have built and who used them.]',
    service: 'Admin dashboard or SaaS console',
    projects: placeholderProjects('dashboard'),
  },
  {
    slug: 'websites',
    nav: 'Websites',
    plate: ['Business', 'Websites'],
    title: 'Websites',
    tagline: 'Fast sites that are easy to update',
    bullets: ['Multi-page business sites', 'Content you can edit yourself', 'Search-friendly markup', 'Contact and booking forms', 'Launch and handover'],
    color: 'sage',
    intro: '[Two sentences on the websites you build and for whom.]',
    service: 'Business website',
    projects: placeholderProjects('website'),
  },
  {
    slug: 'landing-pages',
    nav: 'Landing pages',
    plate: ['Landing', 'Pages'],
    title: 'Landing Pages',
    tagline: 'One page, one clear goal',
    bullets: ['Design to code, accurately', 'Scroll and hover motion', 'Quick loading', 'Responsive at every width', 'Accessible by default'],
    color: 'brown',
    intro: '[Two sentences on the landing pages you have shipped.]',
    service: 'Landing page',
    projects: placeholderProjects('landing'),
  },
];

// `year` is the big rolling number, so it must be four digits.
// THE YEARS BELOW ARE SAMPLES. Change them to your real start years.
export const timeline = [
  { year: '2025', date: '[Month 2025] — present', title: '[Current job title]', place: '[Company · City]', points: ['[What you own and build.]', '[A result you can point to.]'] },
  { year: '2023', date: '[Month 2023] — [Month 2025]', title: '[Previous job title]', place: '[Company · City]', points: ['[What you built.]', '[What improved because of it.]'] },
  { year: '2021', date: '[Month 2021] — [Month 2023]', title: '[First job title]', place: '[Company · City]', points: ['[What you worked on.]', '[What you learned.]'] },
  { year: '2017', date: '[Degree] · [University]', title: '[Your degree]', place: '[College, City]', points: ['[What you studied.]', '[A project or achievement.]'] },
];

export const story = {
  headline: '[X]+ years building for the web.',
  intro: "I'm Nowsath, a frontend engineer based in [your city]. [One or two sentences on your path so far.]",
  philosophy: [
    { title: 'Fast by default', text: 'Pages should load quickly on an ordinary phone, not only on a new laptop.' },
    { title: 'True to the design', text: 'Spacing, type and states are built as drawn, at every screen size.' },
    { title: 'Usable by everyone', text: 'Keyboard, screen reader and reduced-motion support are part of the work.' },
    { title: 'Easy to hand over', text: 'Clear code and plain notes, so the next person can pick it up.' },
  ],
  // Example: { title: 'Course name', issuer: 'Issuer', date: '2025', url: 'https://...' }
  certificates: [],
};

// THE SCORES BELOW ARE SAMPLES. Set your own, from 0 to 100.
export const abilityCard = {
  skills: [
    { name: 'HTML / CSS', score: 90 },
    { name: 'React', score: 90 },
    { name: 'JavaScript', score: 90 },
    { name: 'Performance', score: 80 },
  ],
  pills: [
    { label: 'based', value: '[City]' },
    { label: 'works', value: '[X]+ yrs' },
    { label: 'replies', value: person.replyTime },
  ],
  back: '[A short line about how you work.]',
};

export const hire = {
  question: 'I have a question about this website',
  budgets: {
    USD: { label: 'USD $', tiers: ['Under $500', '$500 – $1,500', '$1,500 – $5,000', '$5,000 or more'] },
    GBP: { label: 'GBP £', tiers: ['Under £400', '£400 – £1,200', '£1,200 – £4,000', '£4,000 or more'] },
    INR: { label: 'INR ₹', tiers: ['Under ₹45,000', '₹45,000 – ₹1.25 lakh', '₹1.25 – ₹4 lakh', '₹4 lakh or more'] },
  },
  starts: ['As soon as possible', 'Within a month', 'In one to three months', 'Just exploring'],
  audiences: ['My own business', 'The company I work for', 'A client of mine', 'A personal project'],
};
