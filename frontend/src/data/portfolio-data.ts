export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  link: string;
  displayUrl: string;
  technologies: string[];
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface MotionReelItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  format: string;
  description: string;
  link: string;
  tools: string[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "vode",
    title: "Vode",
    subtitle: "WhatsApp-First Digital Financial Utility Platform",
    category: "FinTech // WhatsApp",
    description:
      "Built and contributed to a WhatsApp-centric fintech platform enabling Nigerian users to manage dedicated NUBAN accounts, send and receive money, and execute seamless payment flows ('Speak to Pay' & 'Snap & Pay') without a standalone mobile app.",
    image: "/projects/vode.png",
    link: "https://usevode.com",
    displayUrl: "usevode.com",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "RESTful APIs",
      "Payment Integrations",
    ],
    featured: true,
  },
  {
    id: "kredibly",
    title: "Kredibly",
    subtitle: "SaaS Storefront & Merchant Platform",
    category: "SaaS // Multi-Merchant",
    description:
      "Engineered a multi-merchant SaaS storefront platform empowering businesses to launch instant online shops, manage product inventories, and accept automated Paystack and digital payments.",
    image: "/projects/kredibly.png",
    link: "https://usekredibly.com",
    displayUrl: "usekredibly.com",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    id: "mobiletrends",
    title: "MobileTrends",
    subtitle: "Enterprise Electronics E-Commerce Platform",
    category: "E-Commerce // Retail",
    description:
      "Developed a high-performance full-stack e-commerce storefront featuring fast product search, a smooth cart and checkout experience, and an inventory admin dashboard for gadget retail.",
    image: "/projects/mobiletrends.png",
    link: "https://mobiletrends.ng",
    displayUrl: "mobiletrends.ng",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Paystack",
    ],
  },
  {
    id: "afkit",
    title: "Afkit (v2)",
    subtitle: "E-Commerce, Device Swap & Warranty Platform",
    category: "Retail // Operations",
    description:
      "Built a production gadget retail platform supporting direct online purchases, device trade-in/swap workflows, warranty tracking, and a complete admin inventory dashboard.",
    image: "/projects/afkit.png",
    link: "https://afkit.ng",
    displayUrl: "afkit.ng",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Paystack",
    ],
  },
  {
    id: "threadline",
    title: "Threadline (FitID)",
    subtitle: "UK Women's Workwear & Personalised FitID Platform",
    category: "UK // FashionTech",
    description:
      "Built for a UK-based workwear brand, Threadline's FitID platform guides women through a personalised diagnostic flow to identify fit issues and recommend tailored workwear sizing.",
    image: "/projects/threadline.png",
    link: "https://threadline.work",
    displayUrl: "threadline.work",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Diagnostic Engine",
    ],
  },
  {
    id: "statiq",
    title: "StatIQ",
    subtitle: "AI Football Prediction & Intelligence Platform",
    category: "AI // Sports Analytics",
    description:
      "Built a private-beta quantitative football intelligence platform featuring a 5-gate AI prediction pipeline, live match data synchronization, and passkey-gated workspace access.",
    image: "/projects/statiq.png",
    link: "https://stat-iq-gules.vercel.app/",
    displayUrl: "stat-iq-gules.vercel.app",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "AI Pipeline",
      "Live Sync",
    ],
  },
  {
    id: "roote",
    title: "Roote Ancestral Learning Hub",
    subtitle: "Canada-Based EdTech & Admissions Platform",
    category: "Canada // EdTech",
    description:
      "Developed for a Canada-based Yoruba language institute, featuring an interactive placement quiz engine, guided onboarding workflow, Stripe checkout, and automated email notifications.",
    image: "/images/roote.png",
    link: "https://rooteancestrallearninghub.com",
    displayUrl: "rooteancestrallearninghub.com",
    technologies: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express",
      "MongoDB",
      "Stripe",
      "Resend",
    ],
  },
  {
    id: "chizzykids",
    title: "Chizzykids Group of Schools",
    subtitle: "School Management Platform",
    category: "Education // Portal",
    description:
      "Built a school web platform and real-time attendance & student record-keeping system with JWT authentication, reducing manual administrative data errors by 50%.",
    image:
      "https://res.cloudinary.com/djbtdlzrj/image/upload/v1738102417/Screenshot_2025-01-28_231209_wmkvwt.png",
    link: "https://chizzykidsgroupofschools.com.ng",
    displayUrl: "chizzykidsgroupofschools.com.ng",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
  },
];

export const MOTION_REELS: MotionReelItem[] = [
  {
    id: "tomicinema",
    title: "TomiCinema",
    subtitle: "AI Cinema Commercial",
    category: "AI Cinema",
    format: "Vertical Commercial",
    description:
      "Directed a full generative AI commercial balancing shot-to-shot continuity, cinematic pacing, and custom AI voiceover and soundtrack design.",
    link: "https://www.instagram.com/p/Dgp7gb9x4LL/",
    tools: ["Google Veo 3.1", "ElevenLabs", "Suno", "Motion Studio"],
    featured: true,
  },
  {
    id: "afkit-relaunch",
    title: "Afkit (v2) Relaunch",
    subtitle: "Tech & Gadget Product Launch Film",
    category: "Product Launch",
    format: "Vertical & Widescreen",
    description:
      "Produced a high-impact product relaunch video showcasing bold motion typography, UI transitions, and tight beat-synced pacing for a Nigerian gadget platform.",
    link: "https://www.instagram.com/p/DgxWI89tcuZ/",
    tools: ["Remotion", "Motion Studio", "TypeScript", "Sound Design"],
  },
  {
    id: "chowdeck-spec",
    title: "Chowdeck Spec Commercial",
    subtitle: "Consumer Brand Motion Ad",
    category: "Brand Commercial",
    format: "Social Ad",
    description:
      "Concepted and directed a fast-paced spec commercial built for scroll-stopping social feeds with bold brand typography and rhythmic transitions.",
    link: "https://www.instagram.com/p/DhBEJ5pNsuN/",
    tools: ["Remotion", "Motion Studio", "Motion Typography"],
  },
  {
    id: "dear-santa",
    title: "Dear Santa, Clear My Cart",
    subtitle: "Interactive Retail Campaign Film",
    category: "Retail Campaign",
    format: "34s Campaign Reel",
    description:
      "Reusable retail campaign video built for WhatsApp & Instagram DM commerce — easily customized for new brands and products within 24–36 hours.",
    link: "https://www.instagram.com/p/DhDabu9NyFV/",
    tools: ["Remotion", "ElevenLabs", "Suno", "Motion Studio"],
  },
  {
    id: "creator-intro",
    title: "Creator Intro / Brand Ident",
    subtitle: "Personal Motion Showreel",
    category: "Brand Intro",
    format: "Short-Form Reel",
    description:
      "Editorial motion piece demonstrating clean visual hierarchy, bold typography, and smooth 3D & motion craft built inside Motion Studio.",
    link: "https://www.instagram.com/p/Dg2nkiztlmu/",
    tools: ["Motion Studio", "Blender", "Remotion"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Full-Stack Software Developer",
    company: "Freelance / Contract (Remote)",
    period: "11/2024 — Present",
    highlights: [
      "Architected and launched multiple production fintech, SaaS, EdTech, and e-commerce platforms using Next.js, TypeScript, Node.js, PostgreSQL, and MongoDB.",
      "Engineered role-based JWT authentication and integrated Paystack & Stripe payment gateways, reducing checkout friction by 30%.",
      "Optimized database indexing and REST API query performance across PostgreSQL and MongoDB backends, cutting load times by up to 40%.",
    ],
  },
  {
    role: "AI Video Director & Creator of Motion Studio",
    company: "Independent / Freelance (Remote)",
    period: "2024 — Present",
    highlights: [
      "Built Motion Studio, an in-house video production system with 20+ reusable commercial and motion templates delivered in vertical and widescreen formats.",
      "Direct end-to-end AI cinema commercials and product launch films combining Google Veo 3.1, Blender, ElevenLabs voiceovers, and Suno sound design.",
      "Created repeatable retail ad frameworks (including 'Dear Santa, Clear My Cart'), cutting custom client delivery timelines to 24–36 hours.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "GoMyCode Nigeria",
    period: "08/2024 — 02/2025",
    highlights: [
      "Contributed to 5+ full-stack web projects in Agile (Scrum) teams, delivering sprint milestones across 2-week cycles.",
      "Developed 15+ reusable React components and scalable REST API endpoints using Node.js and Express.",
      "Conducted peer code reviews and systematic debugging, resolving 12+ critical backend and UI issues.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    description:
      "Architecting fast, responsive, type-safe user interfaces with modern React & Next.js patterns.",
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "Framer Motion",
    ],
  },
  {
    index: "02",
    title: "Backend & Databases",
    description:
      "Designing resilient APIs, secure authentication systems, and indexed relational & document databases.",
    skills: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "RESTful APIs",
      "JWT Authentication",
      "Database Indexing",
    ],
  },
  {
    index: "03",
    title: "Payments & Integrations",
    description:
      "Shipping seamless checkout flows, multi-merchant billing, and automated transactional messaging.",
    skills: [
      "Paystack",
      "Stripe",
      "WhatsApp APIs",
      "Resend",
      "Nodemailer",
      "Webhooks",
    ],
  },
  {
    index: "04",
    title: "DevOps & Workflow",
    description:
      "Maintaining clean CI/CD pipelines, collaborative codebases, and high-velocity Agile delivery.",
    skills: [
      "Git & GitHub",
      "CI/CD Pipelines",
      "Vercel / Render",
      "Chrome DevTools",
      "Agile (Scrum)",
      "Code Reviews",
    ],
  },
  {
    index: "05",
    title: "Motion Design & AI Video",
    description:
      "Directing custom motion graphics and generative AI commercials via my in-house production system, Motion Studio.",
    skills: [
      "Remotion",
      "Motion Studio",
      "Google Veo 3.1",
      "Blender",
      "ElevenLabs",
      "Suno",
      "Motion Typography",
      "Social & Widescreen Video",
    ],
  },
];
