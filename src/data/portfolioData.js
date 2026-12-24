export const PROFILE = {
  name: 'Ritesh Pandey',
  monogram: 'RP',
  role: 'Aspiring UI/UX Designer & Web Developer',
  headlineTop: 'Designing Digital',
  headlineMid: 'Experiences That',
  headlineAccent: 'Matter.',
  education: 'B.Tech Information Technology',
  college: 'JECRC Foundation, Jaipur',
  graduationYear: '2027',
  location: 'Jaipur, Rajasthan, India',
  targetCompany: 'Celebal Technologies, Jaipur',
  github: 'https://github.com/Riteshpandey-source',
  linkedin: 'https://linkedin.com/in/ritesh-pandey-038879295/',
  email: 'riteshpandey.it27@gmail.com',
  isEmailPlaceholder: false,
};

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'webapp', label: 'Web Apps' },
  { id: 'website', label: 'Websites' },
  { id: 'creative', label: 'Creative 3D' },
];

export const PROJECTS = [
  {
    id: 'cherrygold',
    index: '01',
    title: 'Cherry Gold Interiors',
    subtitle: 'Interior Design Website',
    category: 'website',
    categoryLabel: 'Brand Website · Interiors',
    year: '2025',
    liveUrl: 'https://cherrygoldinteriors.space/',
    displayUrl: 'cherrygoldinteriors.space',
    repoUrl: 'https://github.com/Riteshpandey-source/cherry-gold-interiors',
    accent: '#C99A5B',
    surfaceTint: 'rgba(155, 34, 52, 0.14)',
    summary:
      'A full-featured interior design brand website blending a dark crimson-and-gold luxury hero with warm alabaster editorial sections, a 5-step process walkthrough, and warranty highlights.',
    detailedOverview:
      'Built for Cherry Gold Interiors Pvt. Ltd., the site presents residential and commercial interior services through structured storytelling—moving from an atmospheric hero with a living-space showcase carousel into an editorial about section, transparent 5-step execution workflow, warranty promise cards, and client testimonials.',
    verifiedHighlights: [
      'Strong contrast between dark atmospheric hero framing and light alabaster content sections',
      'Interactive hero showcase carousel featuring rating and written warranty callouts',
      'Structured navigation spanning About, Offers, Portfolio, Services, Refer & Earn, Tools, Login, and Sign Up',
      'Step-by-step "How Our Company Works" section from consultation through final delivery',
    ],
    contribution:
      'Authored and published the full project repository (frontend and Express/MongoDB backend) on GitHub at Riteshpandey-source/cherry-gold-interiors.',
    technologies: ['React', 'Vite', 'React Router', 'JavaScript', 'Tailwind CSS', 'Lucide Icons', 'Express', 'MongoDB'],
    images: [
      {
        src: '/screenshots/cherrygold.webp',
        alt: 'Cherry Gold Interiors luxury hero section with living room carousel',
        caption: 'Hero Section — Editorial serif typography & interactive showcase card',
      },
      {
        src: '/screenshots/cherrygold-process.webp',
        alt: 'Cherry Gold Interiors About section with warm off-white palette and value pillars',
        caption: 'About Section — Warm alabaster layout with four key service pillars',
      },
    ],
  },
  {
    id: 'cryptionk',
    index: '02',
    title: 'CryptionK',
    subtitle: 'Web3 Intelligence Platform',
    category: 'webapp',
    categoryLabel: 'Web3 · Platform UI',
    year: '2025',
    liveUrl: 'https://cryptionk.com/',
    displayUrl: 'cryptionk.com',
    repoUrl: 'https://github.com/Riteshpandey-source/cryptionk',
    accent: '#6E95F5',
    surfaceTint: 'rgba(67, 97, 238, 0.11)',
    summary:
      'A light-themed Web3 and crypto market intelligence platform presenting a live asset ticker, structured product pillars, educational academy links, and multi-section navigation.',
    detailedOverview:
      'The live CryptionK experience pairs crisp light slate surfaces and Poppins typography with bold dark-navy and indigo accents. Key elements include a horizontal crypto market ticker (BTC, ETH, SOL, DOGE, BNB, XRP, ADA, and more), four foundational offering cards (Proprietary Signals, Elite Reports, Academy, 1:1 Strategy), and gated report/cookie prompts.',
    verifiedHighlights: [
      'Clean light-surface information hierarchy with indigo gradient headline emphasis',
      'Live market price ticker displaying asset prices and directional percentage changes',
      'Comprehensive multi-level navigation across Swap, Research, Education, Membership, News, Services, and AI Tools',
      'Structured footer directory organizing Services, Education, Information, Corporate, and CSR links',
    ],
    contribution:
      'Published the React + Vite + Tailwind CSS project repository at Riteshpandey-source/cryptionk; note that the live production deployment at cryptionk.com is served via Next.js.',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML / CSS', 'Next.js (Live)'],
    images: [
      {
        src: '/screenshots/cryptionk.webp',
        alt: 'CryptionK live hero section with Private Market Intelligence headline and navigation',
        caption: 'Live Hero — Clean market intelligence layout (overlays dismissed for preview)',
      },
    ],
  },
  {
    id: 'campusbuddy',
    index: '03',
    title: 'CampusBuddy',
    subtitle: 'School Management System',
    category: 'webapp',
    categoryLabel: 'Web App · EdTech',
    year: 'Live Portal',
    liveUrl: 'https://campusbuddy-edu.vercel.app/',
    displayUrl: 'campusbuddy-edu.vercel.app',
    repoUrl: null,
    accent: '#E0B467',
    surfaceTint: 'rgba(224, 180, 103, 0.09)',
    summary:
      'A unified school management portal interface (branded live as SchoolBuddy) combining academics, attendance, fees, bus transport, and circulars behind a clean split-screen entry experience.',
    detailedOverview:
      'The live application opens with a high-contrast two-column layout: a dark navy orientation panel outlining core modules—Real-time Attendance, Academic Portal, and Multi-Role Access—paired with a focused light-surface sign-in card for school workspaces, parents, and platform administrators.',
    verifiedHighlights: [
      'Split-screen authentication layout separating module context from the sign-in form',
      'Clear pathways for School Portal, Parent Portal, and Platform Super Admin Console',
      'High-contrast typography using Inter with clear form hierarchy and password visibility toggle',
      'Covers core workflows listed on the portal: attendance, marks & grades, fees, transport, and circulars',
    ],
    contribution:
      'Built with the MERN stack (MongoDB, Express.js, React.js, Node.js) and deployed live on Vercel. Public source repository is not linked on GitHub.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Vite', 'Vercel'],
    images: [
      {
        src: '/screenshots/campusbuddy.webp',
        alt: 'CampusBuddy (SchoolBuddy) live split-screen portal login interface',
        caption: 'Live Portal Entry — Split-screen overview & sign-in flow',
      },
    ],
  },
  {
    id: 'diwali',
    index: '04',
    title: 'Shubh Deepawali 3D',
    subtitle: 'Creative Web Experience',
    category: 'creative',
    categoryLabel: 'Interactive 3D · Cultural',
    year: '2026',
    liveUrl: 'https://diwali-i7j4.onrender.com/',
    displayUrl: 'diwali-i7j4.onrender.com',
    repoUrl: 'https://github.com/Riteshpandey-source/diwali',
    accent: '#F5A641',
    surfaceTint: 'rgba(245, 166, 65, 0.11)',
    summary:
      'An interactive 3D Diwali celebration and virtual courtyard experience featuring sacred diya lighting, customizable shareable greetings, fireworks, mini-games, and real-time multiplayer.',
    detailedOverview:
      'Designed as an immersive festive web world, Shubh Deepawali 3D sets warm golden typography and ember particle motion against a deep midnight-indigo canvas. Visitors can kindle five interactive earthen diyas, personalize and share greeting cards via WhatsApp or copy link, and step into a Three.js Gokuldham Society courtyard with keyboard/touch controls, mini-games, and live WebSocket multiplayer.',
    verifiedHighlights: [
      'Interactive "Light the Sacred Deepams" experience with five clickable diyas and live counter',
      'Personalized greeting card form with instant preview, WhatsApp sharing, and shareable link copying',
      'Three.js 3D courtyard portal with WASD/arrow keyboard controls and mobile touch joystick support',
      'Includes festival mini-games (Diya Sprint, Rangoli Artisan, Trivia), sky fireworks, and SEO metadata',
    ],
    contribution:
      'Authored and open-sourced at Riteshpandey-source/diwali with modular 3D scene scripts, WebSocket multiplayer server, README, and QA/SEO documentation.',
    technologies: ['JavaScript', 'Three.js (WebGL)', 'WebSockets', 'HTML5', 'CSS3', 'Render'],
    images: [
      {
        src: '/screenshots/diwali.webp',
        alt: 'Shubh Deepawali 3D landing screen with Sanskrit shloka and five interactive diyas',
        caption: 'Greeting Experience — Midnight canvas, golden glow & 5 interactive deepams',
      },
      {
        src: '/screenshots/diwali-world.webp',
        alt: 'Gokuldham Society 3D celebration entrance portal inside Shubh Deepawali 3D',
        caption: '3D Courtyard Portal — Gateway to the interactive WebGL celebration world',
      },
    ],
  },
];

export const DESIGN_PRINCIPLES = [
  {
    number: '01',
    title: 'User-Centered Design',
    description:
      'Starting every layout by clarifying who is visiting, what they need first, and which actions deserve immediate visibility—reducing friction before adding ornament.',
  },
  {
    number: '02',
    title: 'Visual Hierarchy',
    description:
      'Guiding attention deliberately through typographic scale, weight contrast, spacing rhythm, and restrained accent color so important information reads effortlessly.',
  },
  {
    number: '03',
    title: 'Responsive Design',
    description:
      'Building fluid grids, flexible media frames, and touch-friendly controls that adapt naturally across wide desktops, tablets, and mobile screens.',
  },
  {
    number: '04',
    title: 'Consistent Components',
    description:
      'Reusing predictable spacing tokens, button states, card geometry, and icon styling across sections so an interface feels unified and easy to scan.',
  },
  {
    number: '05',
    title: 'Accessibility',
    description:
      'Prioritizing readable color contrast, semantic HTML landmarks, keyboard-friendly focus states, descriptive alt text, and support for reduced-motion preferences.',
  },
  {
    number: '06',
    title: 'Usability & Navigation',
    description:
      'Structuring concise navigation labels, predictable page flow, and clear interactive feedback so visitors always know where they are and what happens next.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    span: 'lg:col-span-4',
    subtitle: 'Core logic & problem solving',
    items: ['C++', 'JavaScript (ES6+)'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    span: 'lg:col-span-8',
    subtitle: 'Responsive interfaces with a focus on layout, typography & usability',
    items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
    highlight: true,
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & APIs',
    span: 'lg:col-span-7',
    subtitle: 'Server-side architecture, authentication & structured data flows',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'CRUD Operations'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    span: 'lg:col-span-5',
    subtitle: 'Relational & document data modeling',
    items: ['SQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'testing',
    index: '05',
    title: 'Testing & Debugging',
    span: 'lg:col-span-4',
    subtitle: 'API verification & request inspection',
    items: ['Postman'],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Developer Tools',
    span: 'lg:col-span-8',
    subtitle: 'Version control & modern AI-assisted workflows',
    items: ['Git', 'GitHub'],
    secondaryLabel: 'AI & Productivity',
    secondaryItems: ['ChatGPT', 'Claude', 'GitHub Copilot', 'Antigravity'],
  },
];
