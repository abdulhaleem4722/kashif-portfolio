// ============================================================
//  SAARA CONTENT YAHAN HAI — sirf is file mein text badlein.
//  [Brackets] wali cheezein placeholder hain, Kashif ki asli info se badal dein.
// ============================================================

export const site = {
  name: 'Kashif',
  role: 'Freelance SEO Specialist',
  email: 'kashif@example.com', // TODO: Kashif ki asli email
  phone: '+92 314 7553491',
  location: 'Gulfishan Colony, opposite Moon Pharmacy, AS Institution, Faisalabad, Pakistan',
  photo: '/profile.jpg', // photo public/ folder mein profile.jpg naam se rakhein
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'How I Help', href: '#how-i-help' },
  { label: 'Skills', href: '#skills' },
  { label: 'My Work', href: '#work' },
  { label: 'Projects', href: '#experience' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  title: 'Kashif – Freelance SEO Specialist & Digital Marketer',
  subtitle: 'Helping Businesses Improve Google Rankings Through SEO',
  text:
    'I help small businesses and websites improve their search visibility through keyword research, on-page SEO, technical SEO, and content optimization. My approach focuses on practical, user-friendly SEO strategies that support long-term growth.',
  badges: ['SEO Expert', 'Technical SEO', 'Local SEO'],
}

export const howIHelp = {
  title: 'How I Help Businesses Grow Through SEO',
  intro:
    'I help businesses improve their online visibility through practical SEO strategies. From keyword research and on-page optimization to technical SEO and link building, I focus on helping websites reach the right audience and build sustainable organic growth.',
  // icon options: search, file, code, link, pen, pin, clipboard, monitor
  items: [
    {
      title: 'Keyword Research',
      icon: 'search',
      text: 'I find relevant keywords based on search intent, competition, and business goals to help websites target the right audience.',
    },
    {
      title: 'On-Page SEO',
      icon: 'file',
      text: 'I optimize title tags, meta descriptions, headings, content structure, and internal links to improve relevance and user experience.',
    },
    {
      title: 'Technical SEO',
      icon: 'code',
      text: 'I help identify and fix technical issues related to crawling, indexing, website speed, mobile responsiveness, and site structure.',
    },
    {
      title: 'Off-Page SEO & Link Building',
      icon: 'link',
      text: 'I work on relevant link-building strategies to help websites strengthen their authority and improve search visibility.',
    },
    {
      title: 'Content SEO',
      icon: 'pen',
      text: 'I optimize website content around relevant keywords and search intent, making it useful, clear, and search-friendly.',
    },
    {
      title: 'Local SEO',
      icon: 'pin',
      text: 'I help local businesses improve their visibility in local search results through Google Business Profile optimization and local SEO strategies.',
    },
    {
      title: 'SEO Audit',
      icon: 'clipboard',
      text: 'I analyze websites to identify SEO issues and opportunities, then provide a practical action plan for improvement.',
    },
    {
      title: 'WordPress Website Development',
      icon: 'monitor',
      text: 'I build clean, responsive WordPress websites designed to provide a good user experience and support SEO best practices.',
    },
  ],
}

// ------------------------------------------------------------
//  SKILLS: har card ka title, icon aur points yahan se badalte hain.
//  icon options: search, file, code, link, pen, pin, chart, layers
// ------------------------------------------------------------
export const skills = [
  {
    icon: 'search',
    title: 'Keyword Research',
    points: [
      'Finding what users search for',
      'Understanding search intent (informational, commercial, transactional, navigational)',
      'Finding long-tail and low-competition keywords',
      'Competitor keyword analysis',
    ],
  },
  {
    icon: 'file',
    title: 'On-Page SEO',
    points: [
      'Writing title tags and meta descriptions',
      'Structuring headings (H1, H2, H3) properly',
      'URL structure, internal linking, and image alt text',
      'Optimizing content for search intent',
    ],
  },
  {
    icon: 'code',
    title: 'Technical SEO',
    points: [
      'Fixing crawling and indexing issues',
      'Improving site speed and Core Web Vitals (LCP, INP, CLS)',
      'Mobile-friendly design',
      'XML sitemaps, robots.txt, canonical tags, and redirects',
      'Schema markup (structured data)',
    ],
  },
  {
    icon: 'link',
    title: 'Off-Page SEO',
    points: [
      'Building quality backlinks',
      'Guest posting and digital PR',
      'Writing outreach emails',
      'Identifying and avoiding spam links',
    ],
  },
  {
    icon: 'pen',
    title: 'Content',
    points: [
      'Content strategy and topic clusters',
      'Writing clear, helpful content',
      'Updating older content',
      'Following E-E-A-T (Experience, Expertise, Authoritativeness, Trust)',
    ],
  },
  {
    icon: 'pin',
    title: 'Local & E-commerce SEO',
    points: [
      'Optimizing Google Business Profile',
      'Reviews and local citations',
      'Optimizing product and category pages',
    ],
  },
  {
    icon: 'chart',
    title: 'Analytics & Reporting',
    points: ['Tracking traffic, rankings, and conversions', 'Creating client reports'],
  },
  {
    icon: 'layers',
    title: 'Additional Skills',
    points: [
      'Basic HTML, CSS, and WordPress',
      'Optimizing for AI search (Google AI Overviews, ChatGPT)',
      'Staying up to date with Google algorithm updates',
      'Communication and client handling',
    ],
  },
]

// ------------------------------------------------------------
//  TOOLS: neeche ki patti (marquee) mein ye chalte hain.
//  Naya tool add karne ke liye { name: 'Tool Name', cat: 'category' } likhein.
//  cat options: google, allinone, keyword, technical, speed, content,
//               wordpress, backlinks, local, reporting, bing
// ------------------------------------------------------------
export const toolsIntro =
  'I use different tools depending on each project. These are the ones I rely on most often.'

export const toolCategories = {
  google: '#4285f4',
  allinone: '#f97316',
  keyword: '#14b8a6',
  technical: '#8b5cf6',
  speed: '#22c55e',
  content: '#ec4899',
  wordpress: '#0ea5e9',
  backlinks: '#eab308',
  local: '#ef4444',
  reporting: '#6366f1',
  bing: '#0891b2',
}

export const tools = [
  { name: 'Search Console', cat: 'google' },
  { name: 'Google Analytics (GA4)', cat: 'google' },
  { name: 'Keyword Planner', cat: 'google' },
  { name: 'Google Trends', cat: 'google' },
  { name: 'Tag Manager', cat: 'google' },
  { name: 'Business Profile', cat: 'google' },
  { name: 'Semrush', cat: 'allinone' },
  { name: 'Ahrefs', cat: 'allinone' },
  { name: 'Moz Pro', cat: 'allinone' },
  { name: 'SE Ranking', cat: 'allinone' },
  { name: 'Ubersuggest', cat: 'allinone' },
  { name: 'Serpstat', cat: 'allinone' },
  { name: 'KWFinder', cat: 'keyword' },
  { name: 'AnswerThePublic', cat: 'keyword' },
  { name: 'Keywords Everywhere', cat: 'keyword' },
  { name: 'AlsoAsked', cat: 'keyword' },
  { name: 'Screaming Frog', cat: 'technical' },
  { name: 'Sitebulb', cat: 'technical' },
  { name: 'PageSpeed Insights', cat: 'speed' },
  { name: 'Lighthouse', cat: 'speed' },
  { name: 'GTmetrix', cat: 'speed' },
  { name: 'WebPageTest', cat: 'speed' },
  { name: 'Surfer SEO', cat: 'content' },
  { name: 'Clearscope', cat: 'content' },
  { name: 'Frase', cat: 'content' },
  { name: 'Yoast SEO', cat: 'wordpress' },
  { name: 'Rank Math', cat: 'wordpress' },
  { name: 'All in One SEO', cat: 'wordpress' },
  { name: 'Majestic', cat: 'backlinks' },
  { name: 'Hunter.io', cat: 'backlinks' },
  { name: 'BuzzStream', cat: 'backlinks' },
  { name: 'Pitchbox', cat: 'backlinks' },
  { name: 'BrightLocal', cat: 'local' },
  { name: 'Whitespark', cat: 'local' },
  { name: 'Looker Studio', cat: 'reporting' },
  { name: 'Google Sheets', cat: 'reporting' },
  { name: 'Excel', cat: 'reporting' },
  { name: 'Bing Webmaster Tools', cat: 'bing' },
]

// ------------------------------------------------------------
//  PROJECTS EDIT KARNE KA TAREEQA:
//  - text    : project ki description
//  - bullets : SEO ke kaam ki list (jitne chahein add/remove karein)
//              Agar bullets khali hain ([]) to "SEO Work" wala hissa card mein nahi dikhta.
//  - tags    : chhote labels (jaise 'Client Project')
//  - link    : "View Website" ka link
// ------------------------------------------------------------
export const work = {
  intro: 'SEO projects I have worked on, from my own blog to international client websites.',
  projects: [
    {
      icon: '📝',
      title: 'Nexascopes.com',
      text: 'My personal blogging website where I work on SEO, keyword research, content optimization, and technical improvements to build organic search visibility.',
      bullets: [
        'Keyword Research',
        'On-Page SEO',
        'Content Optimization',
        'Technical SEO',
        'WordPress Website Management',
      ],
      tags: ['Personal Project', 'SEO & Blogging'],
      link: 'https://nexascopes.com',
    },
    {
      icon: '🤖',
      title: 'Futurepedia.io',
      text: 'SEO work for an AI-focused platform that helps users discover AI tools, explore workflows, and learn about practical AI applications.',
      // TODO: Kashif ke asli SEO tasks yahan likhein, jaise 'Keyword research for AI tool categories'
      bullets: [],
      tags: ['Foreign Client Project', 'AI Platform'],
      link: 'https://www.futurepedia.io/',
    },
    {
      icon: '🧭',
      title: 'TourTexas.com',
      text: 'SEO work for a Texas travel and tourism website featuring destinations, attractions, travel guides, and visitor information.',
      // TODO: Kashif ke asli SEO tasks yahan likhein
      bullets: [],
      tags: ['Foreign Client Project', 'Travel & Tourism'],
      link: 'https://www.tourtexas.com/',
    },
  ],
}

// TODO: asli experience daalein
export const experience = [
  {
    title: 'Portfolio Website SEO Optimization',
    sub: 'Personal Project – SEO Implementation',
    text: 'Built a responsive portfolio site with SEO-ready structure. Optimized title tags, meta descriptions, heading hierarchy, internal linking and semantic HTML.',
  },
  {
    title: 'Small Business Website SEO Setup',
    sub: 'Practice Project – On-Page Optimization',
    text: 'Keyword research for local search terms, restructured content with proper headings, optimized meta tags and improved internal linking.',
  },
  {
    title: 'Freelance SEO Specialist',
    sub: 'Self-Employed – Ongoing',
    text: 'Keyword research, on-page SEO and content optimization for small websites, with focus on crawlability and mobile optimization.',
  },
]

// Client reviews. Naya review add karne ke liye ek { name, role, text } block copy karein.
export const testimonials = [
  {
    name: 'Jason Reynolds',
    photo: '/clients/jason-reynolds.jpg', // photo public/clients/ folder mein hai (khali chhorein to initials dikhte hain)
    role: 'Digital Growth Lead',
    text: 'Great experience! He handled everything from technical SEO fixes to content optimization seamlessly. Our website runs smoother and ranks much better on Google now. Highly recommended for anyone looking to grow their blog or business.',
  },
  {
    name: 'Emily Carter',
    photo: '/clients/emily-carter.jpg', // photo public/clients/ folder mein hai (khali chhorein to initials dikhte hain)
    role: 'Content & Marketing Manager',
    text: 'He truly understands the fast-moving AI space. From optimizing tool comparison pages to structuring content around practical AI workflows, he helped us capture high-intent organic search traffic consistently.',
  },
  {
    name: 'Zain Ahmed',
    photo: '/clients/zain-ahmed.jpg', // photo public/clients/ folder mein hai (khali chhorein to initials dikhte hain)
    role: 'Founder & Blogger',
    text: 'Fantastic SEO specialist for travel & tourism! Boosted our organic rankings for regional destinations, attractions, and visitor guides.',
  },
]

// FAQ edit karne ke liye: sirf q (sawal) aur a (jawab) badlein. Google ke liye FAQ structured data khud update ho jata hai.
export const faqs = [
  {
    q: 'What SEO services do you offer?',
    a: 'I offer keyword research, on-page SEO, technical SEO, content optimization, local SEO, link building, and SEO audits to help improve website visibility.',
  },
  {
    q: 'How do you start an SEO project?',
    a: 'I start by understanding your business goals and reviewing your website. Then I identify SEO opportunities and create a practical plan based on your needs.',
  },
  {
    q: 'How long does SEO take to show results?',
    a: 'SEO usually takes several months to show meaningful results. The timeline depends on your website, competition, current SEO condition, and consistency of implementation.',
  },
  {
    q: 'Do you guarantee first-page Google rankings?',
    a: 'No one can guarantee specific Google rankings. I focus on ethical SEO practices, quality optimization, and long-term organic growth.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes, I work with businesses and websites targeting international markets, including the USA, UK, Canada, and other countries.',
  },
  {
    q: 'How do you measure SEO performance?',
    a: 'I monitor key metrics such as organic clicks, impressions, keyword visibility, and website performance using tools like Google Search Console and Google Analytics.',
  },
  {
    q: 'How much do your SEO services cost?',
    a: 'Pricing depends on your website\u2019s needs, project scope, and competition. Contact me with your requirements for a tailored quote.',
  },
]