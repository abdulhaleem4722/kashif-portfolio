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
  intro:
    'My SEO services cover every stage of search optimization, from research and strategy to technical fixes, content, and local visibility. The goal is a website that is easy for Google to understand, easy for people to use, and built to grow steadily over time.',
  items: [
    {
      title: 'Keyword Research & Strategy',
      text: 'I identify the keywords your customers actually search for, based on search intent and competition, and turn them into a clear plan for your pages and content.',
    },
    {
      title: 'On-Page SEO',
      text: 'I optimize title tags, meta descriptions, heading structure, URLs, images, and internal linking so every page clearly answers the search query.',
    },
    {
      title: 'Technical SEO',
      text: 'I work on crawlability, indexing, page speed, mobile usability, site structure, sitemaps, and structured data, so search engines can access and understand your site properly.',
    },
    {
      title: 'Content Optimization',
      text: 'I optimize existing content and plan new content around search intent. Natural, structured, and genuinely useful, never keyword stuffing.',
    },
    {
      title: 'Local SEO',
      text: 'I help local businesses show up in nearby searches through Google Business Profile optimization, local keywords, and consistent business listings.',
    },
    {
      title: 'SEO Audits & Reporting',
      text: 'I review your site for issues and opportunities, give you a prioritized action plan, and track progress with Google Search Console and analytics.',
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
export const work = {
  intro: 'Live projects showcasing SEO-optimized websites',
  projects: [
    {
      icon: '🛠️',
      title: '[Project One Name]',
      text: 'Short description of the project and what SEO work was done on it.',
      bullets: ['Optimized meta tags and descriptions', 'Semantic HTML structure', 'Mobile-responsive design', 'Fast loading speed'],
      tags: ['HTML/CSS/JS', 'SEO'],
      link: '#',
    },
    {
      icon: '🎯',
      title: '[Project Two Name]',
      text: 'Short description of the project and what SEO work was done on it.',
      bullets: ['Comprehensive keyword optimization', 'Schema markup integration', 'Performance-optimized code', 'SEO-friendly URL structure'],
      tags: ['SEO', 'Analytics'],
      link: '#',
    },
    {
      icon: '⚡',
      title: '[Project Three Name]',
      text: 'Short description of the project and what SEO work was done on it.',
      bullets: ['Clean navigation structure', 'Optimized page titles', 'Fast load times', 'Mobile-first design'],
      tags: ['Web', 'Utilities'],
      link: '#',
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