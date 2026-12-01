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

// TODO: sirf asli client reviews rakhein — in placeholders ko publish na karein
export const testimonials = [
  { name: '[Client Name]', role: 'Business Owner', text: 'Client review yahan aayega. Asli feedback hi use karein.' },
  { name: '[Client Name]', role: 'Blogger', text: 'Client review yahan aayega. Asli feedback hi use karein.' },
  { name: '[Client Name]', role: 'Startup Founder', text: 'Client review yahan aayega. Asli feedback hi use karein.' },
]

export const faqs = [
  {
    q: 'What does an SEO specialist do?',
    a: 'An SEO specialist improves a website’s visibility in Google and other search engines: keyword research, on-page SEO (title tags, meta descriptions, headings, internal linking), content optimization matched to search intent, and technical basics like crawlability, mobile responsiveness, and page speed.',
  },
  {
    q: 'How long does SEO take to show results?',
    a: 'SEO is a long-term investment. Most websites start seeing meaningful movement in 3 to 6 months, depending on competition, the site’s current state, and how consistently the work is done.',
  },
  {
    q: 'Do you guarantee first-page Google rankings?',
    a: 'No honest SEO specialist can guarantee a #1 ranking. What I guarantee is clean, structured, white-hat SEO work: proper keyword targeting, optimized on-page elements, quality content, and a technically sound website.',
  },
  {
    q: 'Which SEO tools do you use?',
    a: 'Google Keyword Planner and Ubersuggest for keyword research, Google Search Console for indexing and performance monitoring, and manual SERP analysis to understand search intent and competition.',
  },
  {
    q: 'How can I hire you for SEO work?',
    a: 'Send an email or call using the details in the Contact section below, or fill in the contact form and I will get back to you.',
  },
]