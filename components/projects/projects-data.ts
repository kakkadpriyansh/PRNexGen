export type ProjectCategory =
  | "All"
  | "Travel & Blog"
  | "E-commerce"
  | "Enterprise"
  | "Social Impact"
  | "AI / ML"
  | "Education"

export type ProjectStatus = "Completed" | "Ongoing"

/* ── Detail-page only types ──────────────────────────────── */
export interface ProjectStat {
  value: string
  label: string
}

export interface Challenge {
  title: string
  problem: string
  solution: string
}

export interface Testimonial {
  name: string
  role: string
  company: string
  review: string
  rating: number
  avatar?: string  // initials fallback used when not set
}

export interface ProjectDetail {
  clientBackground: string
  businessProblem: string
  projectGoals: string[]
  ourSolution: string
  finalOutcome: string
  gallery: string[]           // image paths under /public/projects/<id>/
  features: string[]
  stats: ProjectStat[]
  challenges: Challenge[]
  testimonial?: Testimonial
}

/* ── Base Project type ───────────────────────────────────── */
export interface Project {
  id: string
  name: string
  shortDesc: string
  longDesc: string
  category: Exclude<ProjectCategory, "All">
  tags: string[]
  status: ProjectStatus
  image: string
  accentColor: string
  liveUrl: string
  clientName: string
  featured?: boolean
  detail: ProjectDetail
}

/* ══════════════════════════════════════════════════════════ */
export const projects: Project[] = [
  /* ── 1. Biloak – Luxury Diamond Jewellery Configurator ─── */
  {
    id: "biloak",
    name: "Biloak",
    shortDesc: "A real-time diamond jewellery configurator that prices made-to-measure pieces from 667,000 live certified GIA stones.",
    longDesc: "Built for an Italian luxury fine-jewellery brand, this full-stack platform lets customers configure eternity rings, tennis bracelets, necklaces and earrings — selecting diamond shape, carat, colour, clarity and size — and instantly see a price sourced from real, in-stock certified diamonds. A min-cost max-flow algorithm assigns stones uniquely per piece. It covers EU VAT across 27 countries, 5 languages, and a supplier reservation API, all backed by a comprehensive admin price-audit dashboard.",
    category: "E-commerce",
    tags: ["Next.js 15", "TypeScript", "MariaDB", "Node.js", "Tailwind CSS", "Framer Motion", "Algorithms", "i18n", "Stripe"],
    status: "Ongoing",
    image: "/Biloak Image/Screenshot 2026-11-23 122335.png",
    accentColor: "#b8860b",
    liveUrl: "https://next.biloak.com",
    clientName: "Bruno Di Stefano – Alta Gioielleria",
    featured: true,
    detail: {
      clientBackground: "Bruno Di Stefano is the founder of Alta Gioielleria, an Italian fine-jewellery brand offering made-to-measure diamond pieces — eternity rings, tennis bracelets, necklaces and earrings — each built from GIA-certified stones sourced from multiple international suppliers.",
      businessProblem: "The brand needed an online configurator that showed customers real, live prices based on actual certified diamonds in stock — not a fixed price list — while handling 667,000+ stone records from multiple suppliers, 2,232 products, complex EU VAT rules across 27 countries, and 5 languages.",
      projectGoals: [
        "Build a step-by-step jewellery configurator showing only priceable combinations in real time",
        "Price 44,640 configurations daily from live certified diamond inventory in under 3 minutes",
        "Assign GIA certificates uniquely per piece using a min-cost max-flow algorithm",
        "Handle EU VAT for 27 countries, multi-currency pricing, and 5 fully translated languages",
        "Deliver a full admin dashboard with price audit, inventory management, and order handling",
        "Integrate supplier stone reservation API and harden the platform with a full security audit",
      ],
      ourSolution: "PRNexGen architected and built the entire platform — frontend, backend, database, deployment and documentation. The pricing engine moved from slow SQL queries to in-memory processing of a filtered inventory snapshot, cutting the daily price-list calculation from 3 hours 10 minutes to under 3 minutes. A min-cost max-flow algorithm assigns stones to bill-of-materials lines ensuring each GIA certificate is used exactly once at the lowest total cost. An automatic multi-step fallback raised priced configurations from ~45% to over 80%. The customer-facing configurator shows live prices at every step, displays the exact certified stones selected, and detects the visitor's country via IP geolocation to apply the correct VAT rate.",
      finalOutcome: "A production-ready luxury CPQ platform currently in final testing, with daily pricing reduced from 3+ hours to under 3 minutes, over 80% of 44,640 configurations priced from real inventory, full EU VAT compliance across 27 countries, and a five-language storefront with per-language SEO.",
      gallery: [
        "/Biloak Image/Screenshot 2026-11-23 122335.png",
        "/Biloak Image/Screenshot 2026-11-23 122357.png",
        "/Biloak Image/Screenshot 2026-11-23 122431.png",
        "/Biloak Image/Screenshot 2026-11-23 122536.png",
        "/Biloak Image/Screenshot 2026-11-23 122555.png",
      ],
      features: [
        "Real-Time Diamond Configurator (shape, carat, colour, clarity, size)",
        "Min-Cost Max-Flow Stone Assignment Engine",
        "667,000+ Live GIA-Certified Diamond Inventory",
        "EU VAT for 27 Countries + Multi-Currency Pricing",
        "5 Languages with Localized URLs & SEO Metadata",
        "Admin Price Audit — Full Price Breakdown per Configuration",
        "Supplier Stone Reservation API Integration",
        "Full Security Hardening (JWT, PBKDF2, CSP, HSTS, Rate Limiting)",
      ],
      stats: [
        { value: "3 min", label: "Daily Price List (was 3h 10m)" },
        { value: "80%+", label: "Configurations Priced" },
        { value: "667k+", label: "Live Diamonds in Inventory" },
        { value: "27", label: "EU Countries with VAT" },
      ],
      challenges: [
        {
          title: "Pricing 44,640 Configurations Daily at Speed",
          problem: "Running the full price list via SQL queries took over 3 hours each day, making real-time pricing impossible.",
          solution: "Moved to in-memory processing of a pre-filtered inventory snapshot. The same calculation now completes in under 3 minutes with identical results, verified line by line against the original output.",
        },
        {
          title: "Unique Stone Assignment Across Thousands of Pieces",
          problem: "Each GIA certificate can only appear in one piece, and stones within a piece must be uniform — with bill-of-materials lines often having overlapping size ranges competing for the same stones.",
          solution: "Implemented a min-cost max-flow assignment algorithm that respects uniqueness and uniformity constraints while minimising total stone cost across all competing configurations.",
        },
        {
          title: "EU VAT Compliance Across 27 Countries",
          problem: "EU OSS rules require displaying and charging the correct VAT rate per customer country, with different rates per country and product type, plus non-EU handling.",
          solution: "Built an IP geolocation detection layer with a manual country selector, a full VAT and countries table in the admin, and per-country order legal confirmations including withdrawal rights.",
        },
      ],
      testimonial: {
        name: "Bruno Di Stefano",
        role: "Founder",
        company: "Alta Gioielleria",
        avatar: "BD",
        review: "Every price line was checked. The configurator works exactly as the business requires — real stones, real prices, real certificates. The technical depth here is exceptional.",
        rating: 5,
      },
    },
  },

  /* ── 2. CallUp AI ──────────────────────────────────────── */
  {
    id: "callup-ai",
    name: "CallUp AI",
    shortDesc: "A multi-tenant SaaS platform automating customer interactions through intelligent, human-like voice agents.",
    longDesc: "Combines RAG-powered knowledge bases, natural multilingual voice conversations, and real-time appointment booking. Features intelligent call transfers, post-call AI analysis, SMS/email automation, full call recording & analytics, role-based access, and Stripe subscription billing.",
    category: "AI / ML",
    tags: ["Next.js 14", "Node.js", "MongoDB", "Redis", "Twilio", "Stripe", "AWS EC2"],
    status: "Completed",
    image: "/callupia/screenshot-1.png",
    accentColor: "#8b5cf6",
    liveUrl: "#",
    clientName: "CallUp AI",
    featured: true,
    detail: {
      clientBackground: "An AI startup aiming to revolutionize customer interactions for restaurants, law firms, healthcare, real estate, salons, and e-commerce.",
      businessProblem: "Needed a robust, scalable multi-tenant SaaS architecture to handle complex AI voice interactions and seamless business onboarding.",
      projectGoals: [
        "Develop a multi-tenant AI voice platform",
        "Integrate RAG-powered knowledge bases for intelligent responses",
        "Implement real-time appointment booking and intelligent call transfers",
        "Create a comprehensive Super Admin and client dashboard",
        "Integrate Stripe for SaaS billing"
      ],
      ourSolution: "Built a state-of-the-art AI SaaS using Next.js 14, Node.js, and MongoDB. Integrated Twilio for voice, Redis for caching, and deployed on AWS EC2. Implemented sophisticated RAG pipelines for contextual, human-like voice conversations.",
      finalOutcome: "A highly advanced, production-ready enterprise AI platform capable of handling automated multilingual calls and intricate booking workflows for diverse industries.",
      gallery: [
        "/callupia/screenshot-1.png",
      ],
      features: [
        "RAG-powered Knowledge Bases",
        "Natural Multilingual Voice Conversations",
        "Real-time Appointment Booking",
        "Intelligent Call Transfers",
        "Post-call AI Analysis & Recording",
        "Multi-tenant SaaS with Stripe Billing"
      ],
      stats: [
        { value: "1000+", label: "AI Calls/Day" },
        { value: "6+", label: "Industries Served" },
        { value: "8wks", label: "Development Time" },
        { value: "99.9%", label: "Uptime" },
      ],
      challenges: [
        {
          title: "Low Latency Voice AI",
          problem: "Voice agents require ultra-low latency to feel natural and human-like during phone conversations.",
          solution: "Optimized the entire pipeline utilizing Node.js streams, Redis caching for RAG context, and high-performance AWS EC2 instances, achieving seamless conversational flow."
        }
      ],
      testimonial: {
        name: "CallUp AI Founders",
        role: "Founders",
        company: "CallUp AI",
        avatar: "C",
        review: "PRNexGen engineered an absolute masterpiece. The AI voice agents are incredibly natural, and the multi-tenant architecture is perfectly primed for scale.",
        rating: 5,
      },
    },
  },

  /* ── 3. ANS Square – Real Estate CRM & Field Sales ─────── */
  {
    id: "ans-square-crm",
    name: "ANS Square CRM",
    shortDesc: "A real estate CRM and field-sales platform that runs the full sales cycle, from raw lead lists to booked units.",
    longDesc: "Built for a real estate developer, the platform connects the office team, on-ground sales agents and channel partners (brokers) in one system, with GPS-verified site visits, unit inventory, broker commissions, WhatsApp automation and live analytics.",
    category: "Enterprise",
    tags: ["Next.js 14", "React", "TypeScript", "MongoDB", "Tailwind CSS", "Recharts", "JWT"],
    status: "Completed",
    image: "/ans/1.png",
    accentColor: "#1e3a8a",
    liveUrl: "#",
    clientName: "ANS Square",
    featured: true,
    detail: {
      clientBackground: "ANS Square is a real estate developer whose sales team, field agents and outside brokers all work on the same projects and units.",
      businessProblem: "Sales ran on Excel sheets, WhatsApp chats and phone calls. Leads were split by hand and some went untracked, site visits couldn't be verified, brokers disputed commissions, and management had no real-time view of the pipeline, inventory or attendance.",
      projectGoals: [
        "Import and distribute leads fairly and automatically",
        "Verify that site visits and office attendance really happen",
        "Give brokers a transparent record of their clients and commissions",
        "Give management a live view of pipeline, inventory and team performance",
      ],
      ourSolution: "PRNexGen built a single Next.js platform with Excel/CSV lead import and round-robin assignment, a 7-stage pipeline, geofenced site visits and attendance checked on the server, unit-level inventory with audit logs, a broker portal with client protection and automatic commissions, WhatsApp automation and Recharts dashboards, all behind role-based access control.",
      finalOutcome: "One platform replaced spreadsheets and manual coordination. Lead distribution is fair and automatic, site visits and attendance are verifiable, commissions are transparent, and management sees the whole sales pipeline live.",
      gallery: [
        "/ans/1.png",
        "/ans/2.png",
        "/ans/3.png",
        "/ans/4.png",
      ],
      features: [
        "Excel/CSV Lead Import with Column Mapping",
        "Automatic Round-Robin Lead Assignment",
        "7-Stage Sales Pipeline",
        "GPS-Geofenced Site Visits",
        "Unit-Level Property Inventory",
        "Broker Portal with Client Protection",
        "Automatic Commission Records",
        "WhatsApp Automation",
        "Geofenced Office Attendance",
        "Analytics Dashboards & Guided Tour",
      ],
      stats: [
        { value: "7", label: "Pipeline Stages" },
        { value: "100%", label: "GPS-Verified Visits" },
        { value: "3", label: "User Groups Connected" },
        { value: "0", label: "Spreadsheets Needed" },
      ],
      challenges: [
        {
          title: "Verifying Field Visits",
          problem: "Management couldn't confirm whether agents actually visited sites, and browser location can be faked.",
          solution: "Each project has a configurable geofence, and the check runs on the server, so a visit or attendance can only be logged from inside it. Visit photos are watermarked.",
        },
        {
          title: "Broker Commission Disputes",
          problem: "Brokers had no clear record of which client they brought in, leading to disputes and bypassed deals.",
          solution: "When a broker registers a client, the claim is locked to that broker. Booking a unit automatically creates the commission record at the broker's rate.",
        },
        {
          title: "Messy Lead Spreadsheets",
          problem: "Lead lists arrived in different, inconsistent formats from many sources.",
          solution: "Built a flexible import engine with a column-mapping screen that matches any sheet to CRM fields, then assigns leads round-robin across selected agents.",
        },
      ],
    },
  },

  /* ── 4. Kevalam Education – Online University Discovery ── */
  {
    id: "kevalam-education",
    name: "Kevalam Education",
    shortDesc: "An online university discovery platform where students explore, compare and apply to UGC-approved online universities.",
    longDesc: "Built for a Gujarat-based admissions consultancy, the platform lets students browse universities, see real course fees, compare up to 3 universities side by side and send an enquiry. A custom admin CMS with 20 content modules lets the client run everything without touching code.",
    category: "Education",
    tags: ["Next.js 16", "React 19", "TypeScript", "MySQL", "Node.js", "CSS Modules"],
    status: "Completed",
    image: "/kevalam/1.png",
    accentColor: "#1d4ed8",
    liveUrl: "https://kevalameducation.com/",
    clientName: "Kevalam Education",
    featured: true,
    detail: {
      clientBackground: "Kevalam Education is a Gujarat-based admissions consultancy that helps students choose online and distance degrees from UGC-approved universities.",
      businessProblem: "Students struggled to compare online universities because fees, approvals and rankings were scattered and inconsistent. The client needed to capture every interested student as a lead, and their non-technical team had to manage all content themselves.",
      projectGoals: [
        "Let students explore universities and courses with real, per-university fees",
        "Make side-by-side university comparison simple, including on mobile",
        "Capture every interested student as a lead without driving them away",
        "Give the team a CMS to manage universities, courses, fees, blogs and homepage content",
      ],
      ourSolution: "PRNexGen built the platform from the ground up: database-driven university and course pages, a comparison tool for up to 3 universities (fees, NAAC grades, NIRF rankings, approvals, exam mode, placements, syllabus and certificate PDFs), smart lead capture that shows the enquiry form only once, and a full admin CMS powered by a config-driven CRUD engine.",
      finalOutcome: "A fast, mobile-first platform with 21 universities, 52 courses and 33 specialisations managed entirely by the client. Every enquiry, contact message and newsletter signup is captured as a lead, and no developer is needed for day-to-day updates.",
      gallery: [
        "/kevalam/1.png",
        "/kevalam/2.png",
        "/kevalam/3.png",
        "/kevalam/4.png",
      ],
      features: [
        "University Comparison Tool (up to 3)",
        "Smart One-Time Lead Capture",
        "Site-wide Search & Filters",
        "Automatic Course Icons",
        "Admin CMS with 20 Modules",
        "Leads Dashboard",
        "Mobile-First Comparison Tables",
        "Secure Admin Login (bcrypt + signed sessions)",
      ],
      stats: [
        { value: "21", label: "Universities Listed" },
        { value: "52", label: "Courses Managed" },
        { value: "80%", label: "Lighter Homepage" },
        { value: "20", label: "CMS Modules" },
      ],
      challenges: [
        {
          title: "Capturing Leads Without Losing Visitors",
          problem: "Showing an enquiry form too often makes students leave, but the client needed every interested student as a lead.",
          solution: "Built a one-time enquiry gate before comparing or downloading a brochure. Returning visitors go straight through, and every enquiry lands in the admin panel.",
        },
        {
          title: "Heavy Pages on Mobile",
          problem: "Rich university content made the homepage 1.1 MB and the university listing 2 MB, too slow for students on phones.",
          solution: "Kept heavy HTML on the server and sent only what each page shows, cutting the homepage to 218 KB and the listing to 221 KB.",
        },
        {
          title: "Content Managed by a Non-Technical Team",
          problem: "The team had to manage universities, courses, fees, blogs and banners without a developer.",
          solution: "Built a config-driven CRUD engine: each of the 20 modules is a short config, with one shared API and UI handling create, edit, delete, search, status toggles and uploads.",
        },
      ],
    },
  },

  /* ── 5. AvidExplorers ──────────────────────────────────── */
  {
    id: "avid-explorers",
    name: "AvidExplorers",
    shortDesc: "A comprehensive travel experience platform featuring dynamic trip planning, rich media blogs, and a robust admin dashboard.",
    longDesc: "Built for scalability and performance with SSR and MongoDB Atlas, Avid Explorers showcases destinations with immersive imagery, smooth animations, and a clean navigation structure designed to inspire and convert travellers.",
    category: "Travel & Blog",
    tags: ["Next.js", "MongoDB", "Node.js", "AWS", "Tailwind"],
    status: "Completed",
    image: "/projects/avid-explorers.png",
    accentColor: "#10b981",
    liveUrl: "https://avidexplorers.in/",
    clientName: "Avid Explorers",
    featured: true,
    detail: {
      clientBackground: "Avid Explorers is a travel and adventure company that organises group trips, treks, and travel packages.",
      businessProblem: "The client needed a dedicated platform to showcase destinations professionally and capture leads at scale.",
      projectGoals: [
        "Create an immersive travel website that inspires visitors to book",
        "Showcase destinations with high-quality imagery and compelling copy",
        "Build an easy-to-use dynamic trip planning system",
        "Enable lead capture through robust admin dashboard"
      ],
      ourSolution: "PRNexGen designed and developed a visually immersive travel platform using Next.js, Node.js, and MongoDB Atlas. We integrated SSR for performance and SEO, and provided a complete admin dashboard.",
      finalOutcome: "Avid Explorers launched a robust scalable platform that serves as their primary lead generation channel with highly dynamic trip planning capabilities.",
      gallery: [
        "/projects/avid-explorers.png",
        "/Avid Image/Screenshot 2026-02-17 171318.png",
        "/Avid Image/Screenshot 2026-02-17 171333.png",
        "/Avid Image/Screenshot 2026-02-17 171403.png",
        "/Avid Image/Screenshot 2026-02-17 171416.png",
      ],
      features: [
        "Dynamic Trip Planning",
        "Rich Media Blogs",
        "Robust Admin Dashboard",
        "SSR Performance",
        "MongoDB Atlas Integration",
        "AWS Hosting"
      ],
      stats: [
        { value: "15+", label: "Destinations Featured" },
        { value: "95", label: "Lighthouse Score" },
        { value: "4wks", label: "Delivery Time" },
        { value: "100%", label: "Client Satisfaction" },
      ],
      challenges: [
        {
          title: "Scalability and SSR",
          problem: "The platform required fast loading times with rich media and good SEO.",
          solution: "Implemented Next.js Server-Side Rendering (SSR) along with MongoDB Atlas to ensure rapid data retrieval and high performance."
        }
      ],
      testimonial: {
        name: "Avid Explorers Team",
        role: "Founder",
        company: "Avid Explorers",
        avatar: "A",
        review: "Our travel website perfectly captures the spirit of exploration. The design is stunning, and the admin dashboard is incredibly robust.",
        rating: 5,
      },
    },
  },

  /* ── 6. Zeovus ─────────────────────────────────────────── */
  {
    id: "zeovus",
    name: "Zeovus",
    shortDesc: "A multinational corporate portal showcasing global wellness, food, lifestyle, and consumer goods divisions.",
    longDesc: "Engineered for international corporate presence, Zeovus connects global footprints across the UK, India, Europe, Middle East, and Asia. Features interactive global mapping, multi-business showcases, investor relations, and sustainability standards.",
    category: "Enterprise",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL", "Global Architecture"],
    status: "Completed",
    image: "/projects/zeovus/hero.jpg",
    accentColor: "#0284c7",
    liveUrl: "https://zeovus.com",
    clientName: "Zeovus Group",
    featured: true,
    detail: {
      clientBackground: "Zeovus is a global wellness and consumer goods corporation with multinational operations across food, personal care, and lifestyle products.",
      businessProblem: "Required an authoritative international portal to establish brand trust, display disparate business verticals, and capture cross-border B2B partnership opportunities.",
      projectGoals: [
        "Design a sophisticated corporate presence aligned with international branding",
        "Showcase diversified business verticals under one unified architectural structure",
        "Deliver multilingual & high-performance global infrastructure",
        "Integrate dynamic quality assurance certifications and career portals"
      ],
      ourSolution: "Developed a modern Next.js and Tailwind CSS portal featuring interactive visual geography, robust dynamic content modules, responsive typography, and top-tier SEO architecture.",
      finalOutcome: "A world-class digital flagship representing the Zeovus conglomerate, enhancing brand perception across overseas partners and corporate stakeholders.",
      gallery: [
        "/projects/zeovus/hero.jpg",
        "/projects/zeovus/hero.png",
        "/projects/zeovus/admin-dashboard.png",
        "/projects/zeovus/quality-assurance.png",
      ],
      features: [
        "Global Corporate Division Showcase",
        "Interactive International Footprint",
        "Enterprise Quality Assurance Standards",
        "Dynamic News & Media Center",
        "B2B Partnership Inquiries",
        "Ultra-Fast Global Edge Performance"
      ],
      stats: [
        { value: "5+", label: "Global Regions" },
        { value: "99+", label: "Lighthouse Performance" },
        { value: "4wks", label: "Delivery Time" },
        { value: "100%", label: "Client Satisfaction" },
      ],
      challenges: [
        {
          title: "Multi-Vertical Brand Harmonization",
          problem: "Displaying distinct divisions (food, cosmetics, lifestyle) without muddying the master group identity.",
          solution: "Implemented modular brand design systems with dedicated division sections and cohesive navigation flows."
        }
      ],
      testimonial: {
        name: "Zeovus Leadership",
        role: "Corporate Management",
        company: "Zeovus Group",
        avatar: "Z",
        review: "PRNexGen delivered a platform that truly matches our international aspirations. The visual hierarchy, performance, and attention to detail are exceptional.",
        rating: 5,
      },
    },
  },

  /* ── 7. Gauri Siddhivinayak Temple of Houston ──────────── */
  {
    id: "gauri-siddhivinayak",
    name: "Gauri Siddhivinayak Temple",
    shortDesc: "A full-featured community and non-profit web platform for a Houston-based Hindu temple.",
    longDesc: "Features puja/service bookings with deposit-based pricing, an events calendar, blog, photo gallery, priest/about pages, and an integrated donation flow (via Zelle) supporting a $3M capital campaign for a new permanent temple in Needville, TX.",
    category: "Social Impact",
    tags: ["Next.js", "Lovable", "Zelle Integration", "CMS/Blog"],
    status: "Completed",
    image: "/gaurisiddhi/ss-1.png",
    accentColor: "#f59e0b",
    liveUrl: "https://www.gaurisiddhivinayak.org/",
    clientName: "Gauri Siddhivinayak Temple of Houston",
    featured: true,
    detail: {
      clientBackground: "A Houston-based Hindu temple (est. 2014) undergoing a $3M capital campaign for a new permanent temple in Needville, TX.",
      businessProblem: "Needed a comprehensive digital platform to manage community engagement, service bookings, and critically, a streamlined donation flow to support their capital campaign.",
      projectGoals: [
        "Create a professional community platform",
        "Implement puja/service bookings with deposit-based pricing",
        "Integrate seamless Zelle donation flow for the $3M campaign",
        "Build a CMS for events, blogs, and photo galleries"
      ],
      ourSolution: "Delivered a Next.js platform integrating Lovable and a CMS. Built an intuitive booking system for temple services and a frictionless Zelle donation portal to maximize capital campaign contributions.",
      finalOutcome: "A vibrant, fully-featured community hub that successfully streamlines bookings and actively drives donations for the temple's expansion.",
      gallery: [
        "/gaurisiddhi/ss-1.png",
        "/gaurisiddhi/ss-2.png",
        "/gaurisiddhi/ss-3.png",
      ],
      features: [
        "Puja & Service Bookings",
        "Deposit-based Pricing System",
        "Integrated Zelle Donation Flow",
        "Events Calendar & Blog CMS",
        "Photo Gallery",
        "Priest & Community Pages"
      ],
      stats: [
        { value: "$3M", label: "Campaign Supported" },
        { value: "100+", label: "Monthly Bookings" },
        { value: "4wks", label: "Delivery Time" },
        { value: "100%", label: "Satisfaction" },
      ],
      challenges: [
        {
          title: "Complex Booking & Deposit Logic",
          problem: "Different services required distinct deposit amounts and specific scheduling constraints with temple priests.",
          solution: "Engineered a flexible booking module that allows administrators to set custom deposit rules and availability schedules per service."
        }
      ],
      testimonial: {
        name: "Temple Committee",
        role: "Board Member",
        company: "Gauri Siddhivinayak Temple",
        avatar: "G",
        review: "The platform has brought our community together digitally. The booking system is flawless and the donation flow is greatly helping our new temple campaign.",
        rating: 5,
      },
    },
  },

  /* ── 8. happy-feet.in ──────────────────────────────────── */
  {
    id: "happy-feet",
    name: "happy-feet.in",
    shortDesc: "A high-performance e-commerce platform with real-time analytics, secure payment processing via Razorpay, and a custom CMS for inventory management.",
    longDesc: "Developed with Next.js and PostgreSQL, happy-feet.in delivers sub-2-second load times, structured SEO data, optimised images, and a pixel-perfect responsive layout across all devices.",
    category: "E-commerce",
    tags: ["Next.js", "Razorpay", "Analytics", "PostgreSQL"],
    status: "Completed",
    image: "/projects/happy-feet.png",
    accentColor: "#2563eb",
    liveUrl: "https://happy-feet.in/",
    clientName: "Happy Feet",
    featured: true,
    detail: {
      clientBackground: "Happy Feet is a growing footwear retail brand based in India, offering a curated collection of footwear.",
      businessProblem: "The client needed a fast, visually appealing, and scalable e-commerce platform with integrated inventory management and secure payments.",
      projectGoals: [
        "Build a high-performance e-commerce website from scratch",
        "Integrate secure Razorpay payment gateway",
        "Provide real-time analytics and custom CMS for inventory",
        "Achieve sub-2-second page load times"
      ],
      ourSolution: "We built the platform using Next.js and PostgreSQL, providing a robust custom CMS. We seamlessly integrated Razorpay for transactions and implemented advanced real-time analytics for the admin.",
      finalOutcome: "The Happy Feet e-commerce site launched successfully with a 98 Lighthouse performance score, significantly increasing online sales and inventory tracking efficiency.",
      gallery: [
        "/projects/happy-feet.png",
        "/happyfeet-ss.png",
      ],
      features: [
        "Real-time Analytics",
        "Secure Payments via Razorpay",
        "Custom CMS for Inventory Management",
        "Responsive E-commerce Design",
        "SEO Optimised",
        "Lightning Fast Load Times"
      ],
      stats: [
        { value: "98", label: "Lighthouse Score" },
        { value: "<1.8s", label: "Page Load Time" },
        { value: "3wks", label: "Delivery Time" },
        { value: "100%", label: "Client Satisfaction" },
      ],
      challenges: [
        {
          title: "Custom Inventory CMS",
          problem: "The client required a bespoke inventory system tied directly to their sales analytics.",
          solution: "Developed a tailored CMS with PostgreSQL that updates inventory in real-time alongside Razorpay transaction webhooks."
        }
      ],
      testimonial: {
        name: "Happy Feet Team",
        role: "Client",
        company: "Happy Feet",
        avatar: "H",
        review: "PRNexGen built us a stunning e-commerce platform. The custom CMS and real-time analytics have completely transformed how we manage our online store.",
        rating: 5,
      },
    },
  },

  /* ── 9. Jeel Mobile ────────────────────────────────────── */
  {
    id: "jeel-mobile",
    name: "Jeel Mobile",
    shortDesc: "A modern omnichannel retail storefront and direct WhatsApp lead engine for pre-owned smartphones and laptops.",
    longDesc: "Engineered for conversion and trust, Jeel Mobile showcases certified pre-owned devices, clear condition grading, brand-specific filters, and direct WhatsApp negotiation flows that allow the seller to close deals seamlessly without cart friction.",
    category: "E-commerce",
    tags: ["React", "TypeScript", "Tailwind CSS", "WhatsApp Commerce", "Lucide Icons"],
    status: "Completed",
    image: "/projects/jeel-mobile/hero.png",
    accentColor: "#059669",
    liveUrl: "#",
    clientName: "Jeel Mobile",
    featured: true,
    detail: {
      clientBackground: "Jeel Mobile is a trusted regional tech retailer offering refurbished and certified pre-owned Apple, Samsung, and Android devices as well as premium laptops.",
      businessProblem: "Needed an online showroom to display rapidly changing device inventory with transparent condition ratings while directing leads to WhatsApp for rapid closure.",
      projectGoals: [
        "Build a sleek, high-trust digital storefront optimized for mobile users",
        "Implement device grading transparently (Mint, Good, Fair)",
        "Create frictionless 1-click WhatsApp enquiry buttons with pre-filled device details",
        "Include client wishlist and category filtering by brand and price"
      ],
      ourSolution: "Developed a modern, mobile-first web storefront featuring fast filtering, condition badges, instant product sharing, and deep-linked WhatsApp enquiry triggers.",
      finalOutcome: "A high-conversion digital catalog that replaced manual messaging, resulting in higher sales volume and faster customer response cycles.",
      gallery: [
        "/projects/jeel-mobile/hero.png",
        "/projects/jeel-mobile/admin-dashboard.png",
        "/projects/jeel-mobile/logo.png",
      ],
      features: [
        "Mobile-First Responsive Interface",
        "1-Click WhatsApp Direct Inquiries",
        "Multi-Tier Condition Grading Badges",
        "Device Brand & Specification Filters",
        "Local Wishlist & Sharing Support",
        "Instant Customer Conversion Flow"
      ],
      stats: [
        { value: "500+", label: "Devices Listed" },
        { value: "4x", label: "Faster Inquiries" },
        { value: "2wks", label: "Turnaround Time" },
        { value: "100%", label: "Satisfaction" },
      ],
      challenges: [
        {
          title: "Eliminating E-commerce Friction for Second-Hand Tech",
          problem: "Standard shopping carts deter buyers of second-hand electronics who demand direct negotiation and reassurance on device condition.",
          solution: "Replaced conventional checkout with automated WhatsApp messaging containing exact device specs and condition ratings."
        }
      ],
      testimonial: {
        name: "Jeel Mobile Team",
        role: "Store Manager",
        company: "Jeel Mobile",
        avatar: "JM",
        review: "Customers love browsing our inventory on their phones and messaging us directly on WhatsApp. It made our entire selling process effortless.",
        rating: 5,
      },
    },
  },

  /* ── 10. BDVH Institute ─────────────────────────────────── */
  {
    id: "bdvh-institute",
    name: "BDVH Institute",
    shortDesc: "A conversion-focused website for a Mid Brain Activation training institute, showcasing their cognitive-development curriculum.",
    longDesc: "Includes dedicated course, franchise, and contact pages to drive enrollments and franchise inquiries across its Ludhiana-based center for students aged 5–20. Features memory enhancement, focus, blindfold reading, and digital detox programs.",
    category: "Enterprise",
    tags: ["Next.js", "Tailwind CSS", "Franchise Landing Page"],
    status: "Completed",
    image: "/projects/bdvh-institute.png",
    accentColor: "#ea580c",
    liveUrl: "https://bdvh.prnexgen.in/",
    clientName: "BDVH Institute",
    featured: true,
    detail: {
      clientBackground: "BDVH Institute is a specialized educational center based in Ludhiana offering Mid Brain Activation and cognitive development programs for students.",
      businessProblem: "Needed a highly conversion-focused online presence to educate parents about their unique curriculum and drive franchise expansion.",
      projectGoals: [
        "Design a conversion-focused marketing website",
        "Highlight cognitive programs (memory enhancement, blindfold reading)",
        "Build a dedicated franchise inquiry pipeline",
        "Ensure mobile-responsive and fast performance"
      ],
      ourSolution: "Crafted a vibrant Next.js and Tailwind CSS website with clear calls-to-action, engaging program descriptions, and targeted landing pages for both student enrollments and franchise opportunities.",
      finalOutcome: "A powerful marketing asset that successfully educates prospects and captures high-quality leads for their Ludhiana center and wider franchise network.",
      gallery: [
        "/projects/bdvh-institute.png",
        "/BDVH image/Screenshot 2026-02-17 171904.png",
        "/BDVH image/Screenshot 2026-02-17 171921.png",
        "/BDVH image/Screenshot 2026-02-17 171945.png",
        "/BDVH image/Screenshot 2026-02-17 172013.png",
      ],
      features: [
        "Conversion-focused Design",
        "Cognitive Curriculum Showcase",
        "Dedicated Franchise Landing Page",
        "Responsive Tailwind CSS UI",
        "Lead Generation Forms",
        "SEO Optimization"
      ],
      stats: [
        { value: "5-20", label: "Student Age Group" },
        { value: "3x", label: "Increase in Leads" },
        { value: "3wks", label: "Delivery Time" },
        { value: "100%", label: "Satisfaction" },
      ],
      challenges: [
        {
          title: "Communicating Niche Concepts",
          problem: "Concepts like 'Blindfold Reading' and 'Mid Brain Activation' needed to be presented professionally to build trust with parents.",
          solution: "Utilized clean, authoritative design patterns and structured copy to clearly explain the scientific approach and tangible benefits of the programs."
        }
      ],
      testimonial: {
        name: "BDVH Director",
        role: "Director",
        company: "BDVH Institute",
        avatar: "B",
        review: "The website perfectly balances professionalism with engaging design. It has become our most valuable tool for driving new student enrollments and franchise inquiries.",
        rating: 5,
      },
    },
  },

  /* ── 11. BDVH Platform ──────────────────────────────────── */
  {
    id: "bdvh-platform",
    name: "BDVH Platform",
    shortDesc: "Enterprise-grade management platform built for a mid-brain-activation training franchise network.",
    longDesc: "Automating student enrollments, commission payouts, and certification generation with queue-based processing (Redis & BullMQ) for reliability at scale.",
    category: "Enterprise",
    tags: ["Next.js", "Redis", "BullMQ", "MongoDB"],
    status: "Completed",
    image: "/projects/bdvh-crm.png",
    accentColor: "#4f46e5",
    liveUrl: "#",
    clientName: "BDVH Institute",
    featured: true,
    detail: {
      clientBackground: "BDVH is a training franchise network specializing in mid-brain activation.",
      businessProblem: "The network required an enterprise-grade system to automate their expanding franchise operations, including enrollments and commission payouts.",
      projectGoals: [
        "Automate student enrollments across franchises",
        "Systematize commission payouts",
        "Generate certifications dynamically",
        "Ensure queue-based processing for reliability"
      ],
      ourSolution: "We developed a Next.js and MongoDB platform utilizing Redis and BullMQ for robust, scalable queue-based processing of heavy tasks like certification generation and mass commission calculations.",
      finalOutcome: "A highly reliable enterprise management platform that seamlessly handles thousands of concurrent operations, drastically reducing manual administrative overhead.",
      gallery: [
        "/projects/bdvh-crm.png",
        "/BDVH Software/Screenshot 2026-02-12 131730.png",
        "/BDVH Software/Screenshot 2026-02-12 131806.png",
        "/BDVH Software/Screenshot 2026-02-12 131937.png",
        "/BDVH Software/Screenshot 2026-02-12 132011.png",
        "/BDVH Software/Screenshot 2026-02-12 132751.png",
      ],
      features: [
        "Franchise Management System",
        "Automated Student Enrollments",
        "Commission Payouts Automation",
        "Dynamic Certification Generation",
        "Queue-based Processing (BullMQ)",
        "Role-Based Access Control"
      ],
      stats: [
        { value: "1000+", label: "Students Managed" },
        { value: "99.9%", label: "Uptime Reliability" },
        { value: "6wks", label: "Delivery Time" },
        { value: "100%", label: "Client Satisfaction" },
      ],
      challenges: [
        {
          title: "Reliable Certification & Payouts at Scale",
          problem: "Generating thousands of certificates and calculating complex commissions simultaneously caused system timeouts.",
          solution: "Implemented BullMQ with Redis to process heavy tasks asynchronously in background queues, ensuring 100% reliability."
        }
      ],
      testimonial: {
        name: "BDVH Institute Admin",
        role: "Administrator",
        company: "BDVH",
        avatar: "B",
        review: "The enterprise platform is incredibly reliable. The automated enrollments and commission payouts have saved us countless hours of manual work.",
        rating: 5,
      },
    },
  },

  /* ── 12. Zeovus Life ────────────────────────────────── */
  {
    id: "zeovus-life",
    name: "Zeovus Life",
    shortDesc: "A modern B2B manufacturing and formulation platform with an extensive catalog of 800+ nutraceutical and cosmetic products.",
    longDesc: "Built for contract manufacturing and B2B formulations, Zeovus Life delivers interactive product exploration across 19 categories (Nutraceuticals and Cosmetics), complete with detailed ingredient profiles, packaging types, and sample inquiry workflows.",
    category: "Enterprise",
    tags: ["Next.js 14", "Tailwind CSS", "TypeScript", "B2B Catalog", "CMS"],
    status: "Completed",
    image: "/projects/zeovus-life/hero.png",
    accentColor: "#15A859",
    liveUrl: "https://zeovuslife.com",
    clientName: "Zeovus Life",
    featured: true,
    detail: {
      clientBackground: "Zeovus Life is a premier B2B manufacturer specializing in high-efficacy nutraceutical supplements and premium cosmetic formulations.",
      businessProblem: "Needed an organized, searchable digital catalog to demonstrate extensive manufacturing capabilities and generate B2B formulation inquiries.",
      projectGoals: [
        "Architect an enterprise formulation directory organizing 800+ SKUs across diverse dosage forms",
        "Provide full administrative dashboard for real-time SKU, category, and inquiry oversight",
        "Highlight certifications (GMP, US FDA, ISO, Halal) to instill trust with global distributors",
        "Streamline contract manufacturing inquiry and custom formulation requests",
        "Maintain visual synergy with the parent Zeovus brand guidelines"
      ],
      ourSolution: "Engineered a responsive Next.js 14 web platform structured into intuitive dosage categories with instant search, category filtering, sample inquiry generator, and a dedicated admin portal.",
      finalOutcome: "A robust digital showroom enabling overseas buyers and brand owners to review manufacturing specs and initiate bulk orders rapidly.",
      gallery: [
        "/projects/zeovus-life/hero.png",
        "/projects/zeovus-life/admin-dashboard.png",
        "/projects/zeovus-life/preview.png",
      ],
      features: [
        "800+ SKU Formulation Directory",
        "Dedicated Admin Catalog Management",
        "Nutraceutical and Cosmetic Categorization",
        "Contract Manufacturing Process Flow",
        "Regulatory Certification Display",
        "Custom Formulation Request Generator",
        "Clean Responsive B2B Architecture"
      ],
      stats: [
        { value: "800+", label: "Products Cataloged" },
        { value: "19", label: "Specialty Categories" },
        { value: "3wks", label: "Delivery Time" },
        { value: "100%", label: "Satisfaction" },
      ],
      challenges: [
        {
          title: "Complex High-Volume SKU Data Structuring",
          problem: "Managing hundreds of pharmaceutical and cosmetic specifications without overwhelming site visitors.",
          solution: "Structured category databases with granular filters by delivery format, benefit, and target demographic."
        }
      ],
      testimonial: {
        name: "Zeovus Life Operations",
        role: "Production & Sales Lead",
        company: "Zeovus Life",
        avatar: "ZL",
        review: "The new platform has streamlined our client discussions dramatically. Buyers can explore our exact formulas and capabilities in seconds.",
        rating: 5,
      },
    },
  },
]

/* ── Supporting exports ──────────────────────────────────── */
export const CATEGORIES: ProjectCategory[] = [
  "All",
  "Travel & Blog",
  "E-commerce",
  "Enterprise",
  "Social Impact",
  "AI / ML",
  "Education",
]

export const projectStats = [
  { value: "12", label: "Projects Completed" },
  { value: "12", label: "Happy Clients" },
  { value: "7", label: "Industries Served" },
]

export const projectTestimonials = [
  {
    name: "Avid Explorers Team",
    role: "Founder",
    company: "Avid Explorers",
    review: "Our travel website perfectly captures the spirit of exploration. Beautiful design, smooth animations, and an experience our visitors love.",
    rating: 5,
    project: "AvidExplorers",
  },
  {
    name: "Happy Feet Team",
    role: "Client",
    company: "Happy Feet",
    review: "PRNexGen built us a stunning website that loads fast, looks great on mobile, and ranks well on Google. Highly professional team.",
    rating: 5,
    project: "happy-feet.in",
  },
  {
    name: "CallUp AI Founders",
    role: "Founders",
    company: "CallUp AI",
    review: "PRNexGen engineered an absolute masterpiece. The AI voice agents are incredibly natural, and the multi-tenant architecture is perfectly primed for scale.",
    rating: 5,
    project: "CallUp AI",
  },
]
