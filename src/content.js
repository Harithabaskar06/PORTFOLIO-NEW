import portfolioImage from './asset/portfolioimage.jpeg';

// All of the site's text lives here.

export const person = {
  firstName: 'Haritha',
  fullName: 'Haritha Baskar',
  role: 'Full-Stack Developer',
  company: 'Orgin3 Systems Private Limited',
  email: 'harithabaskar0610@gmail.com',
  phone: '0505889814',
  location: 'Sharjah, UAE',
  experience: '4+ years experience',
  stats: 'MERN & Web3 · AI-assisted development',
  available: 'Available for new work',
  // replyTime: 'Usually replies within 24 hours',
  // Main portrait image imported from src/asset/portfolioimage.jpeg.
  photo: portfolioImage,
  // Shown in turn on the flip notepad.
  roles: ['Full-Stack Developer', 'React Developer', 'Node.js Engineer', 'Web3 Developer', 'AI-Assisted Developer'],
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
    slug: 'full-stack-platforms',
    nav: 'Full-stack',
    plate: ['Full-Stack', 'Platforms'],
    title: 'Full-Stack Platforms',
    tagline: 'MERN applications built for real users',
    bullets: ['REST API architecture', 'Secure authentication', 'MongoDB optimization', 'Responsive React interfaces', 'Third-party integrations'],
    color: 'navy',
    intro: 'I build complete web applications from responsive interfaces to scalable APIs, with particular care for authentication, performance, and maintainable integrations.',
    service: 'Full-stack web application',
    projects: [
      {
        id: 'kickscout-platform',
        eyebrow: 'MERN · Football networking',
        title: 'KickScout',
        subtitle: 'A scouting and networking platform for players and clubs.',
        description: 'Developed secure backend APIs covering authentication, subscriptions, password recovery, role-based access, contact requests, observations, and club-player matching. Built search, filtering, and map discovery with optimized MongoDB aggregations.',
        tags: ['Node.js', 'Express.js', 'MongoDB', 'React'],
        url: '',
        image: '',
        screenTitle: 'Scout, connect and discover',
        screenTabs: ['Players', 'Clubs', 'Discovery'],
      },
      {
        id: 'travel-admin',
        eyebrow: 'React · Admin platform',
        title: 'Travel Planning Admin',
        subtitle: 'A complete operations website built from the ground up.',
        description: 'Created the frontend and core admin workflows, integrated APIs, and delivered a seamless interface for managing travel operations and planning activities.',
        tags: ['React', 'REST APIs', 'Admin UI', 'JavaScript'],
        url: '',
        image: '',
        screenTitle: 'Plan operations clearly',
        screenTabs: ['Bookings', 'Plans', 'Reports'],
      },
      {
        id: 'assessment-platform',
        eyebrow: 'React · EdTech',
        title: 'TERV Assessment Platform',
        subtitle: 'Student assessments and coding practice with course tools.',
        description: 'Built and integrated interface features for a student assessment platform, coordinated API data flows with backend teams, converted Figma designs, and improved page responsiveness through testing and feedback.',
        tags: ['React', 'Redux', 'JavaScript', 'Bootstrap'],
        url: '',
        image: '',
        screenTitle: 'Learn, practice, improve',
        screenTabs: ['Courses', 'Assessments', 'Practice'],
      },
      {
        id: 'jarith-matrimony',
        eyebrow: 'Freelance · Matrimony platform',
        title: 'Jarith Matrimony',
        subtitle: 'A matrimonial profile platform for individuals and family members.',
        description: 'Developed a matrimony web application for creating, editing, exploring, and managing matrimonial profiles on behalf of oneself, family members, friends, or relatives. Implemented MongoDB profile storage, contact-number privacy, 30-minute free contact access, premium subscription access, and a custom admin panel to manage free and premium usage periods.',
        tags: ['MongoDB', 'Full-Stack Web App', 'Profile Management', 'Subscriptions'],
        url: '',
        image: '',
        screenTitle: 'Find and manage profiles',
        screenTabs: ['Profiles', 'Discovery', 'Premium'],
      },
      {
        id: 'company-portfolio',
        eyebrow: 'Freelance · Company website',
        title: 'Company Portfolio Website',
        subtitle: 'A professional online presence for a company and its services.',
        description: 'Designed and developed a professional, responsive portfolio website to showcase the company brand, introduction, business information, and service offerings. Delivered clear navigation and a consistent experience across mobile and desktop devices.',
        tags: ['Responsive Design', 'HTML', 'CSS', 'JavaScript'],
        url: '',
        image: '',
        screenTitle: 'Present the brand professionally',
        screenTabs: ['About', 'Services', 'Contact'],
      },
      {
        id: 'chef-portfolio',
        eyebrow: 'Freelance · Personal portfolio',
        title: 'Chef Portfolio Website',
        subtitle: 'A polished portfolio for a chef’s experience and culinary work.',
        description: 'Designed and developed a responsive chef portfolio featuring personal introduction, professional profile, culinary skills, specialization, experience, achievements, and work showcase to establish a strong professional online presence.',
        tags: ['Responsive Design', 'HTML', 'CSS', 'JavaScript'],
        url: '',
        image: '',
        screenTitle: 'Showcase culinary expertise',
        screenTabs: ['About', 'Skills', 'Experience'],
      },
    ],
  },
  {
    slug: 'web3-crypto',
    nav: 'Web3',
    plate: ['Web3', 'Crypto'],
    title: 'Web3 & Crypto',
    tagline: 'Wallets, tokens and multi-chain experiences',
    bullets: ['Solana and Move integration', 'Ethereum & BSC support', 'Wallet connectivity', 'Token trading flows', 'Smart contract interaction'],
    color: 'plum',
    intro: 'I implement user-facing Web3 systems and connect them with smart contracts across Solana, Ethereum, and Binance Smart Chain, from wallet setup through contribution and transaction flows.',
    service: 'Web3 or crypto web application',
    projects: [
      {
        id: 'meme-launchpad',
        eyebrow: 'Solana · Move · Trading',
        title: 'Meme Launchpad',
        subtitle: 'Token creation and trading with referral and live features.',
        description: 'Led end-to-end frontend and backend development, implementing Solana and Move-based token trading, meme token creation, referrals, wallet integration, live streaming, and trading charts.',
        tags: ['Solana', 'Move', 'React', 'Node.js'],
        url: '',
        image: '',
        screenTitle: 'Create and trade tokens',
        screenTabs: ['Launch', 'Trade', 'Live'],
      },
      {
        id: 'ico-platform',
        eyebrow: 'Solana · Binance Smart Chain',
        title: 'ICO Contribution Platform',
        subtitle: 'A complete contribution, claim and refund experience.',
        description: 'Implemented the full frontend for ICO participation on Solana and BSC, including wallet connections, contribution, claim and refund flows, plus admin dashboards integrated with existing smart contracts.',
        tags: ['Solana', 'BSC', 'Wallets', 'Smart Contracts'],
        url: '',
        image: '',
        screenTitle: 'Secure cross-chain contributions',
        screenTabs: ['Contribute', 'Claim', 'Refund'],
      },
      {
        id: 'chain-swap',
        eyebrow: 'Crypto · ChangeNOW API',
        title: 'Multi-Chain Swap',
        subtitle: 'Cross-chain exchange with live rates and tracking.',
        description: 'Built a multi-currency swap platform with real-time ChangeNOW rate fetching, swap execution, transaction tracking, and a secure, responsive interface for major cryptocurrencies.',
        tags: ['ChangeNOW', 'Crypto', 'REST APIs', 'React'],
        url: '',
        image: '',
        screenTitle: 'Swap across chains',
        screenTabs: ['Exchange', 'Rates', 'Tracking'],
      },
    ],
  },
  {
    slug: 'ai-commerce',
    nav: 'AI & commerce',
    plate: ['AI', 'Commerce'],
    title: 'AI & Commerce',
    tagline: 'Smarter product workflows and visual experiences',
    bullets: ['AI image generation', 'Image optimization APIs', 'E-commerce integrations', 'Workflow automation', 'Product experience design'],
    color: 'sage',
    intro: 'I combine API-driven AI capabilities with commerce workflows to improve product visuals, speed up content production, and create cleaner customer experiences.',
    service: 'AI-powered e-commerce application',
    projects: [
      {
        id: 'ai-commerce-platform',
        eyebrow: 'AI · E-commerce',
        title: 'AI Commerce Platform',
        subtitle: 'AI-generated and optimized product visuals.',
        description: 'Developed image generation and optimization APIs and integrated AI workflows to improve product imagery, visual consistency, and overall e-commerce performance.',
        tags: ['AI APIs', 'Node.js', 'Image Processing', 'E-commerce'],
        url: '',
        image: '',
        screenTitle: 'Better product visuals',
        screenTabs: ['Generate', 'Optimize', 'Publish'],
      },
      {
        id: 'ai-vibe-coding',
        eyebrow: 'AI · Developer productivity',
        title: 'AI-Assisted Vibe Coding',
        subtitle: 'Using AI tools to build, refine and ship software faster.',
        description: 'Use AI tools for rapid prototyping, requirement analysis, code generation, debugging, testing, documentation, refactoring, and UI/UX exploration. Every generated solution is reviewed, tested, secured, and adapted with engineering judgment before production delivery.',
        tags: ['AI Coding', 'Prototyping', 'Debugging', 'Refactoring'],
        url: '',
        image: '',
        screenTitle: 'From idea to working product',
        screenTabs: ['Prompt', 'Build', 'Review'],
      },
    ],
  },
  {
    slug: 'admin-dashboards',
    nav: 'Dashboards',
    plate: ['Admin', 'Dashboards'],
    title: 'Admin & Dashboards',
    tagline: 'Clear tools for bookings, menus and operations',
    bullets: ['Role-based interfaces', 'Data and booking management', 'Payment integrations', 'Reusable UI components', 'Responsive dashboards'],
    color: 'brown',
    intro: 'I create focused admin applications that turn operational tasks into simple workflows, with responsive interfaces and dependable integrations behind the screen.',
    service: 'Admin dashboard or operations console',
    projects: [
      {
        id: 'metaverse-ai-admin',
        eyebrow: 'React · Stripe · Food operations',
        title: 'Metaverse AI Admin',
        subtitle: 'Food booking and menu management for an admin team.',
        description: 'Built the admin interface and core management features for food bookings and menus, then integrated Stripe for secure payment transactions and connected operational workflows.',
        tags: ['React', 'Stripe', 'Admin UI', 'REST APIs'],
        url: '',
        image: '',
        screenTitle: 'Manage orders and menus',
        screenTabs: ['Bookings', 'Menu', 'Payments'],
      },
    ],
  },
];

// `year` is the big rolling number, so it must be four digits.
// THE YEARS BELOW ARE SAMPLES. Change them to your real start years.
export const timeline = [
  {
    year: '2025',
    date: 'Feb 2025 — present',
    title: 'Full-Stack Developer',
    place: 'Orgin3 Systems Private Limited',
    points: ['Building MERN and Web3 products across frontend, APIs, authentication, and blockchain integrations.', 'Working with frontend, QA, and DevOps teams to ship features and resolve production issues.'],
  },
  {
    year: '2022',
    date: 'Jan 2022 — Nov 2024',
    title: 'Full-Stack Developer',
    place: 'Top Freshers Technology',
    points: ['Built assessment, coding practice, and client website experiences using React, Redux, JavaScript, and Bootstrap.', 'Converted Figma designs, integrated backend APIs, tested responsive pages, and coordinated with cross-functional teams.'],
  },
  {
    year: '2021',
    date: '2017 — 2021',
    title: 'Bachelor of Petrochemical',
    place: 'SVS College of Engineering',
    points: ['Completed undergraduate engineering education.', 'Built a strong foundation for systematic problem-solving and technical work.'],
  },
  {
    year: '2017',
    date: '2016 — 2017',
    title: 'Higher Secondary Certificate',
    place: 'KRM Matriculation School',
    points: ['Completed higher secondary education.', 'Developed an early interest in technology and computer-based problem solving.'],
  },
];

export const story = {
  headline: '4+ years building for the web.',
  intro: "I'm Haritha, a full-stack developer based in Sharjah, UAE. I build scalable MERN applications and add Web3 capabilities with a focus on secure flows, responsive interfaces, and smooth user experiences. I also use AI tools for rapid coding, prototyping, debugging, testing, and continuous improvement.",
  philosophy: [
    { title: 'Build for real users', text: 'Every feature starts with a clear task, a dependable flow, and an understandable interface.' },
    { title: 'Secure by implementation', text: 'Authentication, authorization, API boundaries, and sensitive payment or wallet flows are treated with care.' },
    { title: 'AI-assisted, human validated', text: 'I use AI tools to accelerate research, prototyping, debugging, testing, and refactoring, while reviewing every implementation for quality, security, and maintainability.' },
    { title: 'Fast and responsive', text: 'Interfaces should stay clear and usable across devices, screen sizes, and network conditions.' },
    { title: 'Ship and improve together', text: 'I collaborate closely with frontend, backend, QA, DevOps, and product teams to resolve issues and refine delivery.' },
  ],
  certificates: [
    { title: 'Full-stack Developer', issuer: 'Info-Campus', date: 'Certification', url: '' },
  ],
};

// THE SCORES BELOW ARE SAMPLES. Set your own, from 0 to 100.
export const abilityCard = {
  skills: [
    { name: 'React / Next.js', score: 96 },
    { name: 'Node / Express', score: 95 },
    { name: 'MongoDB / SQL', score: 92 },
    { name: 'Web3 Integration', score: 90 },
    { name: 'AI-Assisted Coding', score: 94 },
  ],
  pills: [
    { label: 'based', value: 'Sharjah' },
    { label: 'works', value: '4+ yrs' },
    // { label: 'replies', value: person.replyTime },
  ],
  back: 'I build complete products across React, Node.js, databases, APIs, and Web3 integrations.',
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
