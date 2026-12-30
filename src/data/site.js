// ------------------------------------------------------------------
//  Trimplin — all site content lives here so it is easy to edit.
// ------------------------------------------------------------------

export const company = {
  name: 'Trimplin',
  tagline: 'Academic, Publication, Design & IT — Under One Roof',
  email: 'support@trimplin.com',
  altEmail: 'trimplin01@gmail.com',
  hrEmail: 'hr@trimplin.com',
  hrAltEmail: 'hr.trimplingroup@gmail.com',
  phone: '+91 8337075844',
  phoneHref: 'tel:+918337075844',
  whatsapp: 'https://wa.me/918337075844',
  address:
    'RDB Boulevard, 5th Floor, Regus Campus, EP & GP Block, Plot K-1, Sector V, Kolkata – 700091, West Bengal',
  mapQuery: 'RDB Boulevard Sector V Salt Lake Kolkata 700091',
  description:
    'Ethical academic writing support, journal publication guidance, graphics design and IT development for researchers and businesses worldwide.',
  socials: [
    { name: 'Facebook', href: 'https://www.facebook.com/trimplin01/', icon: 'facebook' },
    { name: 'X', href: 'https://x.com/TrimplinG', icon: 'x' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/trimplin/', icon: 'linkedin' },
    { name: 'Instagram', href: 'https://www.instagram.com/trimplin/', icon: 'instagram' },
    { name: 'YouTube', href: 'https://youtube.com/@trimplined', icon: 'youtube' },
  ],
  badges: ['ISO 9001:2015 Certified', 'MSME Registered', 'Ranked #1 by Business Talkz'],
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contacts' },
]

export const footerLinks = {
  services: [
    { label: 'Academic Writing', to: '/academic-writing-services-kolkata' },
    { label: 'Journal Publication', to: '/journal-publication-readiness-kolkata' },
    { label: 'Graphics Design', to: '/graphics-designing-kolkata' },
    { label: 'IT & Development', to: '/it-development-services-kolkata' },
    { label: 'Conferences', to: '/services' },
    { label: 'Visa Services', to: '/services' },
  ],
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Process', to: '/process' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact Us', to: '/contacts' },
  ],
  policies: [
    { label: 'Privacy Policy', to: '/privacy_policy' },
    { label: 'Terms & Conditions', to: '/terms_and_conditions' },
    { label: 'Payment Policy', to: '/payment_policy' },
    { label: 'Refund & Cancellation', to: '/refund_and_cancellation_policy' },
  ],
}

export const stats = [
  { value: 20.11, suffix: 'L+', decimals: 2, label: 'Assignments Completed' }, // 20,11,500
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 6, suffix: 'L+', label: 'Happy Clients' },
  { value: 17, suffix: '+', label: 'Countries Served' },
]

export const services = [
  {
    key: 'academic',
    icon: 'book',
    title: 'Academic Writing Support',
    short: 'Thesis, dissertation & research paper guidance, tutoring and editing.',
    description:
      'Thesis writing guidance, dissertations, assignments and editing — aligned to global university standards.',
    points: [
      'PhD thesis guidance, dissertations & coursework help',
      'Assignments, homework & research paper support',
      'Editing, formatting & tutoring — ethical, AI-free and plagiarism-free',
    ],
    to: '/academic-writing-services-kolkata',
  },
  {
    key: 'journal',
    icon: 'journal',
    title: 'Journal Publication Readiness',
    short: 'Journal selection, polishing, formatting, plagiarism checks & reviewer responses.',
    description:
      'End-to-end help with journal selection, manuscript formatting, peer-review responses and submission for top-indexed journals.',
    points: [
      'Journal selection — Scopus, Springer, Elsevier, IEEE',
      'Manuscript formatting & citation alignment (APA / MLA / Chicago / IEEE)',
      'Peer-review responses, plagiarism checks & language editing',
    ],
    to: '/journal-publication-readiness-kolkata',
  },
  {
    key: 'it',
    icon: 'code',
    title: 'IT & Development',
    short: 'Websites, web apps, research dashboards, LMS portals & custom software.',
    description:
      'Custom websites, apps, ERPs, dashboards and EdTech platforms powered by AI, machine learning and data analytics.',
    points: [
      'Websites, web apps & LMS platforms',
      'Data dashboards & visualization — Tableau, Power BI, SPSS',
      'Mobile apps, automation & integrations',
      'Database design, API integration, cloud deployment',
    ],
    to: '/it-development-services-kolkata',
  },
  {
    key: 'design',
    icon: 'pen',
    title: 'Graphics Designing',
    short: 'Figures, covers, infographics, brand identity & presentation design.',
    description:
      'UI/UX, mock-ups, scientific illustrations, infographics and brand visuals for academic and corporate communication.',
    points: [
      'Figures, charts & scientific illustrations',
      'Social media vector images',
      'Cover designs, layouts & academic posters',
      'Branding collateral, infographics & UI assets',
    ],
    to: '/graphics-designing-kolkata',
  },
]

export const extraServices = [
  {
    icon: 'spark',
    title: 'Smart & Easy Tutorials',
    description:
      'Guided, one-to-one tutoring sessions that help you understand complex concepts — at your pace, in your subject.',
    points: ['Concept-first teaching', 'Flexible online sessions', 'Subject-matched tutors'],
  },
  {
    icon: 'plane',
    title: 'Visa Services (UK Only)',
    description:
      'UK visa extensions with quick processing, ECS checks and guidance for students and professionals.',
    points: [
      'Extensions from 6 months to 1 year',
      'Processing in ~20 minutes + ECS right-to-work checks',
      'Support for MS course failures, PSW expiry & restricted emails',
    ],
  },
  {
    icon: 'mic',
    title: 'Conferences',
    description:
      'Support for presenting your research — from abstracts and posters to slide decks that hold the room.',
    points: ['Conference posters', 'Presentation decks', 'Abstract polishing'],
  },
]

export const industries = [
  { icon: 'flask', title: 'Science & Research', text: 'Lab reports, manuscripts, graphical abstracts and data analysis for STEM researchers.' },
  { icon: 'heart', title: 'Healthcare & Medicine', text: 'Clinical research papers, medical illustrations and HealthTech dashboards.' },
  { icon: 'chart', title: 'Business & Economics', text: 'MBA projects, market reports, financial models and investor-ready visuals.' },
  { icon: 'cap', title: 'Education & Academia', text: 'Thesis guidance, LMS portals and course material for students and institutions.' },
  { icon: 'cpu', title: 'Technology & Engineering', text: 'IEEE-style papers, technical diagrams and scalable software builds.' },
  { icon: 'scale', title: 'Law & Policy', text: 'Policy briefs, legal research structure, citation alignment and formatting.' },
]

export const homeProcess = [
  { title: 'Discover', text: 'Free consultation to set scope, deliverables and timelines.' },
  { title: 'Plan', text: 'Outline, methodology, tech stack and style guide agreed upfront.' },
  { title: 'Build & Edit', text: 'Iterative drafting, editing, design and development with reviews.' },
  { title: 'Deliver', text: 'Final QA, plagiarism report on request, and handover.' },
]

export const fullProcess = [
  {
    title: 'Initial Consultation & Requirement Analysis',
    short: 'Consultation',
    points: [
      'Detailed briefing to gather requirements',
      'Identify key goals and deliverables',
      'Align timeline and budget',
      'Assign an expert based on subject or domain',
    ],
    note: 'Scopes projects across academic, IT, design and visa services.',
  },
  {
    title: 'Project Planning & Proposal',
    short: 'Planning',
    points: [
      'Define scope and methodology',
      'Set milestones and timelines',
      'Transparent cost estimate',
      'Client reviews and approves a formal proposal',
    ],
  },
  {
    title: 'Execution & Development',
    short: 'Execution',
    points: [
      'Dedicated subject-matter expert assigned',
      'Regular progress reports and communication',
      'Quality checks at every stage',
      'Revisions based on your feedback',
    ],
  },
  {
    title: 'Quality Review & Refinement',
    short: 'Quality Review',
    points: [
      'Plagiarism and originality checks',
      'Formatting, styling and compliance checks',
      'Review cycles that include client feedback',
      'Final refinements before delivery',
    ],
  },
  {
    title: 'Final Delivery & Ongoing Support',
    short: 'Delivery',
    points: [
      'Delivery in the formats you need',
      'Post-delivery help through online meetings',
      'Revision handling when needed',
      'Long-term collaboration and support',
    ],
  },
]

export const processAdvantages = [
  { icon: 'shield', title: 'Quality Assurance', text: 'Multi-level checks by domain specialists.' },
  { icon: 'clock', title: 'Timely Delivery', text: 'Milestone-based tracking keeps every project on schedule.' },
  { icon: 'chat', title: 'Transparent Communication', text: 'Updates at every step — you always know where things stand.' },
  { icon: 'users', title: 'Expert Collaboration', text: 'Domain specialists on every project.' },
  { icon: 'refresh', title: 'Iterative Refinement', text: 'Flexible revisions until it is right.' },
  { icon: 'lock', title: 'Confidentiality', text: 'NDA, data security and privacy by default.' },
]

export const deliverSteps = [
  { title: 'Consultation', text: 'A free consultation to align goals, scope and expectations.' },
  { title: 'Planning', text: 'A customised strategy with milestones, timelines and deliverables.' },
  { title: 'Execution', text: 'Experts implement the work with regular updates, revisions and your feedback.' },
  { title: 'Delivery', text: 'Final handover with plagiarism checks, quality assurance and post-project support.' },
]

export const team = [
  { name: 'Mr. Sudipto Mondal', role: 'CEO, Chairman', photo: '/team/sudipto-mondal.jpg' },
  { name: 'Mrs. Pousali Ganguly', role: 'CEO, Global Director', photo: '/team/pousali-ganguly.jpg' },
  { name: 'Mr. Tapas Bhowmick', role: 'General Secretary', photo: '/team/tapas-bhowmick.jpg' },
  { name: 'Mr. Abhik Paul', role: 'Operational Head', photo: '/team/abhik-paul.jpg' },
  { name: 'Mr. Shashidhar Naidu', role: 'Business Head', photo: '/team/shashidhar-naidu.jpg' },
]

export const values = [
  { icon: 'shield', title: 'Integrity First', text: 'Ethical, plagiarism-free and AI-generation-free guidance.' },
  { icon: 'star', title: 'Excellence Guaranteed', text: 'Rigorous quality checks on every deliverable.' },
  { icon: 'spark', title: 'Innovation Always', text: 'AI tools, data analytics and future-ready solutions.' },
  { icon: 'chat', title: 'Client-First Collaboration', text: 'Clear communication and milestone-based delivery.' },
  { icon: 'users', title: 'People Powered', text: 'Talent development and an employee-friendly workplace.' },
  { icon: 'lock', title: 'Confidentiality Assured', text: 'NDAs, encrypted platforms and data privacy.' },
]

export const timeline = [
  { year: '2017', title: 'The seed is planted', text: 'Founded as an academic editing service for research papers and theses, soon branching into journal publication support and research consultation.' },
  { year: '2019', title: 'Creative growth', text: 'Launched graphics design services.' },
  { year: '2021', title: 'Digital canopy', text: 'Added IT and development capabilities.' },
  { year: '2023', title: 'Global reach', text: '5000+ projects across 15+ countries with 98% satisfaction.' },
]

// NOTE: these are summaries of the testimonials on the previous site.
// Replace each `quote` with the client's exact words before going live.
export const testimonials = [
  {
    name: 'Dr. Sarah Williams',
    role: 'PhD in Biotechnology',
    service: 'Academic Writing',
    quote:
      'Trimplin helped me structure and format my PhD thesis. The guidance was ethical and my expert genuinely knew my field.',
  },
  {
    name: 'Michael Chen',
    role: 'Research Scholar',
    service: 'Journal Publication',
    quote:
      'Their publication support helped me respond to every reviewer comment — and my paper was accepted in a high-impact journal.',
  },
  {
    name: 'Prof. James Anderson',
    role: 'University Professor',
    service: 'Graphics Design',
    quote:
      'The graphics team produced scientific illustrations that met the journal’s requirements on the first try.',
  },
  {
    name: 'Robert Johnson',
    role: 'MBA Student',
    service: 'Tutoring',
    quote:
      'Tutoring and guidance on my MBA assignments helped me actually understand the complex concepts.',
  },
  {
    name: 'Dr. Emily Rodriguez',
    role: 'Data Scientist',
    service: 'IT & Development',
    quote:
      'The IT team built a custom research dashboard that made analysing and visualising our data effortless.',
  },
  {
    name: 'David Wilson',
    role: 'Doctoral Candidate',
    service: 'Academic Writing',
    quote:
      'A structured approach and expert guidance helped me organise my dissertation and defend it with confidence.',
  },
]

export const videoTestimonials = [
  { name: 'Dr. Sarah Williams', title: 'PhD Success Story', text: 'How she completed her PhD thesis with Trimplin.' },
  { name: 'Michael Chen', title: 'Journal Publication', text: 'His journey from reviewer comments to acceptance.' },
]

// Logos live in public/partners/ (same artwork as the previous trimplin.com).
export const partners = [
  { name: 'Toppr', logo: '/partners/toppr.png' },
  { name: 'Sun Pharma', logo: '/partners/sun-pharma.png' },
  { name: 'Paytm Money', logo: '/partners/paytm-money.png' },
  { name: 'Teesas Education', logo: '/partners/teesas.png' },
  { name: 'GoKampus', logo: '/partners/gokampus.jpg' },
  { name: 'Sprint Corporation', logo: '/partners/sprint.svg' },
  { name: 'Preply', logo: '/partners/preply.png' },
  { name: 'Shikho', logo: '/partners/shikho.png' },
  { name: 'OneMetric', logo: '/partners/onemetric.png' },
  { name: 'Monginis', logo: '/partners/monginis.png' },
  { name: 'Stepapp', logo: '/partners/stepapp.png' },
  { name: 'Lumexa Learning', logo: '/partners/lumexa.png' },
]

// `body` is the article text: blank lines separate paragraphs, a line starting with "## " is a heading.
export const blogPosts = [
  {
    title: 'How to Structure a Research Paper for High-Impact Journals',
    slug: 'how-to-structure-a-research-paper-for-high-impact-journals',
    tag: 'Publication',
    excerpt: 'From abstract to discussion — the structure reviewers expect, and the mistakes that trigger desk rejection.',
    image: '',
    date: '',
    published: true,
    body: '',
  },
  {
    title: 'Data Visualization Best Practices for Academic Research',
    slug: 'data-visualization-best-practices-for-academic-research',
    tag: 'Design',
    excerpt: 'Choosing the right chart, getting DPI and colour models right, and making figures that pass journal checks.',
    image: '',
    date: '',
    published: true,
    body: '',
  },
  {
    title: 'The Complete Guide to Responding to Reviewer Comments',
    slug: 'the-complete-guide-to-responding-to-reviewer-comments',
    tag: 'Publication',
    excerpt: 'How to write point-by-point responses that are polite, evidence-backed and persuasive.',
    image: '',
    date: '',
    published: true,
    body: '',
  },
]

export const faqGroups = [
  {
    group: 'Academic Services',
    items: [
      {
        q: 'Do you provide complete assignment or thesis writing?',
        a: 'We provide academic guidance, editing, formatting and tutoring — not ghostwriting for submission. Our services are plagiarism-free, ethical and university-compliant.',
      },
      {
        q: 'How do you ensure originality?',
        a: 'Every draft is checked for originality and citation alignment. AI-check and plagiarism reports are available on request.',
      },
      {
        q: 'Can you help with urgent deadlines?',
        a: 'Yes. Our 24/7 academic experts handle urgent submissions with priority delivery.',
      },
    ],
  },
  {
    group: 'Journal Publications',
    items: [
      {
        q: 'How do you choose journals for my research?',
        a: 'We shortlist journals from Scopus, Elsevier, Springer and IEEE based on impact factor, scope and acceptance probability — matched to your needs.',
      },
      {
        q: 'What is your success rate?',
        a: '78% first-submission acceptance, rising to 90% after revisions.',
      },
    ],
  },
  {
    group: 'Design Services',
    items: [
      {
        q: 'What file formats do you deliver for design projects?',
        a: 'AI, EPS, SVG, PNG, JPG, PDF, TIFF, PSD, PPTX and more — in both print-ready and digital-friendly formats.',
      },
    ],
  },
  {
    group: 'IT Services',
    items: [
      {
        q: 'What technologies do you use for development?',
        a: 'Machine learning solutions, React, Angular, Node.js, Python, Flutter, Tableau, Power BI, AWS and more — for scalable IT solutions.',
      },
    ],
  },
  {
    group: 'General',
    items: [
      {
        q: 'How do you select experts?',
        a: 'All experts hold Master’s or PhD degrees with proven experience, and are screened through tests, interviews and credential verification.',
      },
      {
        q: 'How do you protect confidentiality?',
        a: 'Every project is covered by NDAs, encrypted channels and secure servers. Client privacy is our top priority.',
      },
    ],
  },
]

// The four questions shown on the home page.
export const homeFaq = [
  {
    q: 'Do you write assignments or theses from scratch?',
    a: 'We provide academic guidance, editing, formatting and tutoring — not ghostwriting for submission. Our services are plagiarism-free, ethical and university-compliant.',
  },
  {
    q: 'How do you ensure the work is plagiarism-free?',
    a: 'Every draft is checked for originality and citation alignment. AI-check and plagiarism reports are available on request.',
  },
  {
    q: 'Can you help with urgent deadlines?',
    a: 'Yes. Our 24/7 academic experts handle urgent submissions with priority delivery.',
  },
  {
    q: 'How are your experts selected?',
    a: 'All experts hold Master’s or PhD degrees with proven experience, and are screened through tests, interviews and credential verification.',
  },
]

export const serviceOptions = [
  'Academic Writing',
  'Journal Publication',
  'Graphics Design',
  'IT & Development',
  'Conferences',
  'Visa Services',
  'Other',
]
