// ============================================================
//  SAARA CONTENT YAHAN HAI — sirf is file mein text badlein.
//  [Brackets] wali cheezein placeholder hain, Kashif ki asli info se badal dein.
// ============================================================

export const site = {
  name: 'Kashif',
  role: 'Freelance SEO Specialist',
  email: 'kashif@example.com', // TODO: Kashif ki asli email
  phone: '+92 300 0000000', // TODO: Kashif ka asli number
  location: 'Pakistan', // TODO: shehar likh dein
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
  items: [
    {
      title: 'Keyword Research',
      text: 'I find relevant keywords based on search intent, competition, and business goals to help websites target the right audience.',
    },
    {
      title: 'On-Page SEO',
      text: 'I optimize title tags, meta descriptions, headings, content structure, and internal links to improve relevance and user experience.',
    },
    {
      title: 'Technical SEO',
      text: 'I help identify and fix technical issues related to crawling, indexing, website speed, mobile responsiveness, and site structure.',
    },
    {
      title: 'Off-Page SEO & Link Building',
      text: 'I work on relevant link-building strategies to help websites strengthen their authority and improve search visibility.',
    },
    {
      title: 'Content SEO',
      text: 'I optimize website content around relevant keywords and search intent, making it useful, clear, and search-friendly.',
    },
    {
      title: 'Local SEO',
      text: 'I help local businesses improve their visibility in local search results through Google Business Profile optimization and local SEO strategies.',
    },
    {
      title: 'SEO Audit',
      text: 'I analyze websites to identify SEO issues and opportunities, then provide a practical action plan for improvement.',
    },
    {
      title: 'WordPress Website Development',
      text: 'I build clean, responsive WordPress websites designed to provide a good user experience and support SEO best practices.',
    },
  ],
}

export const skills = {
  primary: [
    { icon: '🔍', title: 'Keyword Research', text: 'Finding high-value keywords and understanding search intent to drive targeted traffic.' },
    { icon: '⚡', title: 'On-Page SEO', text: 'Optimizing titles, meta descriptions, headings, content structure, and internal linking.' },
    { icon: '🛠️', title: 'Technical SEO', text: 'Improving crawlability, indexing, site speed, mobile usability, and structured data.' },
    { icon: '📝', title: 'Content Optimization', text: 'Creating and optimizing SEO-focused content that matches user search intent.' },
  ],
  supporting: [
    { icon: '📍', title: 'Local SEO', text: 'Google Business Profile and local search optimization for nearby customers.' },
    { icon: '🔗', title: 'Off-Page SEO & Link Building', text: 'Building quality backlinks and authority through ethical, white-hat methods.' },
    { icon: '📊', title: 'SEO Audits & Analytics', text: 'Site audits, Google Search Console, and performance tracking with clear reports.' },
    { icon: '🌐', title: 'SEO-friendly Website Structure', text: 'Clean site architecture and fundamentals so a website is built to rank from the start.' },
  ],
}

// TODO: Kashif ke asli projects daalein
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