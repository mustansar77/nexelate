export const COMPANY = {
  name: "Nexelate",
  tagline: "Elevate Your Digital Presence",
  domain: "nexelate.com",
  email: "hello@nexelate.com",
  phone: "+1 (555) 000-0000",
  address: "Your City, Country",
  social: {
    facebook: "https://facebook.com/nexelate",
    linkedin: "https://linkedin.com/company/nexelate",
    instagram: "https://instagram.com/nexelate",
    tiktok: "https://tiktok.com/@nexelate",
    discord: "https://discord.gg/nexelate",
  },
};

export const SERVICES = [
  {
    id: "uiux",
    icon: "FiLayout",
    title: "UI/UX Design",
    shortDesc: "Beautiful, user-centric designs that convert visitors into customers.",
    description: "We craft pixel-perfect interfaces with deep user research, wireframing, interactive prototypes, and design systems — all in Figma.",
    longDescription: "Our UI/UX design process starts with understanding your users and business goals, then moves through information architecture, wireframing, and high-fidelity design. Every deliverable is production-ready with complete developer handoff specifications.",
    features: ["User Research & Personas", "Wireframes & Prototypes", "Design Systems", "Responsive UI Design", "Figma Handoff"],
    deliverables: ["User research report", "Low-fidelity wireframes", "High-fidelity mockups (all breakpoints)", "Interactive Figma prototype", "Design system / component library", "Developer handoff file with specs"],
    timeline: "1–4 weeks",
    color: "from-violet-500 to-purple-600",
    bgColor: "rgba(124,58,237,0.1)",
    borderColor: "rgba(124,58,237,0.6)",
    price: "From $285",
    technologies: ["Figma", "Adobe XD", "FigJam", "Maze", "Hotjar"],
  },
  {
    id: "software",
    icon: "FiCode",
    title: "Software Development",
    shortDesc: "Scalable, custom software built for your exact business needs.",
    description: "From SaaS platforms to enterprise dashboards, we build robust, scalable software using modern tech stacks.",
    longDescription: "We architect and develop end-to-end software products — from the database schema to the admin dashboard. Our team builds with scalability in mind from day one, using microservices, proper CI/CD pipelines, and comprehensive test coverage.",
    features: ["SaaS Platforms", "CRM & ERP Systems", "Admin Dashboards", "REST & GraphQL APIs", "Cloud Architecture"],
    deliverables: ["Technical architecture document", "Source code (Git repository)", "API documentation", "Admin panel", "Deployment on your chosen cloud", "30-day post-launch support"],
    timeline: "6–20 weeks",
    color: "from-cyan-500 to-blue-600",
    bgColor: "rgba(6,182,212,0.1)",
    borderColor: "rgba(6,182,212,0.6)",
    price: "From $4,750",
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Docker"],
  },
  {
    id: "web",
    icon: "FiGlobe",
    title: "Website Development",
    shortDesc: "Fast, SEO-optimized websites that represent your brand perfectly.",
    description: "Modern, performant websites using React, Next.js, and cutting-edge frontend technologies.",
    longDescription: "We build websites that load in under 2 seconds, score 90+ on Core Web Vitals, and are structured for long-term SEO success. Every site is fully responsive, accessibility-compliant, and CMS-enabled if needed.",
    features: ["Next.js / React", "SEO Optimized", "Performance Tuned", "CMS Integration", "Responsive Design"],
    deliverables: ["Fully deployed website", "CMS setup & training", "SEO foundation (meta, schema, sitemap)", "Performance report (Lighthouse)", "Browser compatibility verified", "Deployment on Vercel/Netlify"],
    timeline: "2–6 weeks",
    color: "from-emerald-500 to-teal-600",
    bgColor: "rgba(16,185,129,0.1)",
    borderColor: "rgba(16,185,129,0.6)",
    price: "From $475",
    technologies: ["Next.js", "TailwindCSS", "Framer Motion", "Sanity CMS", "Vercel"],
  },
  {
    id: "app",
    icon: "FiSmartphone",
    title: "App Development",
    shortDesc: "Native-feel iOS & Android apps that users love.",
    description: "Cross-platform mobile apps with React Native and Flutter that perform like native applications.",
    longDescription: "We build mobile apps that feel native on both iOS and Android from a single codebase — saving you time and money without sacrificing performance. Our apps include push notifications, offline support, and full App Store / Google Play submission.",
    features: ["React Native / Flutter", "iOS & Android", "Push Notifications", "App Store Submission", "Offline Support"],
    deliverables: ["Production-ready iOS & Android app", "App Store & Google Play submission", "Push notification setup", "Analytics integration", "Backend APIs (if required)", "Crash reporting (Sentry/Firebase)"],
    timeline: "8–16 weeks",
    color: "from-orange-500 to-pink-600",
    bgColor: "rgba(249,115,22,0.1)",
    borderColor: "rgba(249,115,22,0.6)",
    price: "From $4,750",
    technologies: ["React Native", "Flutter", "Firebase", "Expo", "Redux"],
  },
  {
    id: "wordpress",
    icon: "FiLayers",
    title: "WordPress Development",
    shortDesc: "Custom WordPress & WooCommerce solutions for easy content management.",
    description: "Fully custom WordPress sites, themes, and plugins with WooCommerce for powerful eCommerce.",
    longDescription: "We build WordPress sites that don't look or feel like templates. Custom themes from scratch, bespoke plugins for your exact business logic, and WooCommerce stores optimized for conversion — all blazing fast with proper caching.",
    features: ["Custom Themes", "Custom Plugins", "WooCommerce", "Headless WordPress", "Performance Optimization"],
    deliverables: ["Custom WordPress theme", "Required plugins (custom & third-party)", "WooCommerce setup (if applicable)", "Performance optimization", "Basic SEO setup", "Admin training session"],
    timeline: "2–8 weeks",
    color: "from-blue-500 to-indigo-600",
    bgColor: "rgba(59,130,246,0.1)",
    borderColor: "rgba(59,130,246,0.6)",
    price: "From $760",
    technologies: ["WordPress", "PHP", "WooCommerce", "ACF", "Elementor (optional)"],
  },
  {
    id: "extension",
    icon: "FiPackage",
    title: "Extension Development",
    shortDesc: "Powerful browser extensions for Chrome, Firefox, and Edge.",
    description: "Manifest V3-compliant browser extensions that enhance productivity or extend your web app.",
    longDescription: "We build Manifest V3-compliant browser extensions for Chrome, Firefox, and Edge. Whether it's a productivity tool, a web app companion, or a data extraction utility — we handle everything from development to store publishing.",
    features: ["Chrome Extensions", "Firefox Add-ons", "Edge Extensions", "Manifest V3", "Store Publishing"],
    deliverables: ["Published extension (Chrome Web Store + others)", "Extension source code", "Store listing assets", "User documentation", "Update mechanism"],
    timeline: "2–6 weeks",
    color: "from-yellow-500 to-orange-600",
    bgColor: "rgba(234,179,8,0.1)",
    borderColor: "rgba(234,179,8,0.65)",
    price: "From $475",
    technologies: ["Chrome Extensions API", "React", "TypeScript", "Manifest V3"],
  },
  {
    id: "bot",
    icon: "FiCpu",
    title: "Bot Development",
    shortDesc: "Intelligent bots and automation for Telegram, WhatsApp, Discord & more.",
    description: "AI-powered conversational bots and workflow automation systems that save your team hours daily.",
    longDescription: "From simple command bots to fully autonomous AI agents, we build bots that integrate with your existing tools and workflows. Powered by OpenAI, Anthropic, or open-source models — with proper error handling and monitoring.",
    features: ["Telegram Bots", "WhatsApp Business", "Discord Bots", "AI Chatbots (GPT/Claude)", "Workflow Automation"],
    deliverables: ["Fully deployed bot", "Admin dashboard (for managing bot)", "Analytics & usage reports", "Documentation for operators", "API integrations (CRM, Sheets, etc.)", "30-day support"],
    timeline: "1–4 weeks",
    color: "from-pink-500 to-rose-600",
    bgColor: "rgba(236,72,153,0.1)",
    borderColor: "rgba(236,72,153,0.6)",
    price: "From $285",
    technologies: ["Python", "Node.js", "OpenAI API", "Telegram API", "Redis"],
  },
  {
    id: "mvp",
    icon: "FiZap",
    title: "MVP Development",
    shortDesc: "Launch your startup idea in 4–8 weeks, not months.",
    description: "We help founders go from idea to launchable MVP fast — strategy, design, and development in one sprint.",
    longDescription: "We've helped 20+ founders launch their MVPs and raise their first rounds. Our MVP process is opinionated and fast — we help you cut scope ruthlessly, design for conversion, and ship a product that tests your core hypothesis, not a toy.",
    features: ["Product Strategy", "Rapid Prototyping", "4–8 Week Delivery", "Investor-Ready", "Post-Launch Support"],
    deliverables: ["Product roadmap & scope doc", "Full UI/UX design", "Working MVP (web + optional mobile)", "User authentication", "Core feature set", "Hosted & deployed"],
    timeline: "4–8 weeks",
    color: "from-violet-500 to-cyan-500",
    bgColor: "rgba(124,58,237,0.1)",
    borderColor: "rgba(124,58,237,0.6)",
    price: "From $4,750",
    technologies: ["Next.js", "Supabase", "Stripe", "Vercel", "Figma"],
  },
  {
    id: "b2b",
    icon: "FiBriefcase",
    title: "B2B Software",
    shortDesc: "Enterprise-grade software built for scale, security, and compliance.",
    description: "Complex multi-tenant platforms, ERP systems, API integrations, and white-label solutions for B2B companies.",
    longDescription: "We specialize in building the kind of software that enterprise sales teams can actually sell — multi-tenant SaaS with role-based access, SSO/LDAP integration, audit logs, API access, and the security posture that enterprise procurement demands.",
    features: ["Multi-tenant Architecture", "Enterprise Security", "SSO / LDAP", "API Integrations", "White-Label Solutions"],
    deliverables: ["Multi-tenant platform", "Role-based access control", "SSO integration (SAML/OAuth)", "Admin portal + user portal", "API with documentation", "Security audit report"],
    timeline: "12–32 weeks",
    color: "from-slate-500 to-gray-600",
    bgColor: "rgba(100,116,139,0.1)",
    borderColor: "rgba(100,116,139,0.55)",
    price: "From $19,000",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Redis", "AWS", "Docker", "Kubernetes"],
  },
];

export const STATS = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "+", label: "Years Experience" },
];

export const TECHNOLOGIES = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Wordpress", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "TailwindCSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
  { name: "Node.js", category: "Backend" },
  { name: "Laravel", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Wordpress", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Vercel", category: "Deployment" },
  { name: "Figma", category: "Design" },
  { name: "React Native", category: "Mobile" },
  { name: "Flutter", category: "Mobile" },
  { name: "WordPress", category: "CMS" },
];

export const TESTIMONIALS = [
  { name: "James Carter", role: "CEO, TechVault Inc.", avatar: "JC", rating: 5, text: "Nexelate delivered our entire SaaS platform in 8 weeks. Clean code, beautiful design, and they were responsive every step of the way. Couldn't recommend them more." },
  { name: "Sarah Mitchell", role: "Founder, Bloom eCommerce", avatar: "SM", rating: 5, text: "Our WooCommerce store went from ugly and slow to stunning and converting. Sales increased 40% in the first month after launch. Best investment we made." },
  { name: "Ahmed Al-Rashid", role: "CTO, NexaLogic", avatar: "AR", rating: 5, text: "We hired Nexelate for our MVP and they nailed it. The design was world-class and the backend was bulletproof. We closed our seed round partly thanks to the product quality." },
  { name: "Priya Sharma", role: "Product Manager, DataBridge", avatar: "PS", rating: 5, text: "The B2B dashboard they built handles millions of data points flawlessly. The team understood our complex requirements quickly and delivered a robust, scalable solution." },
  { name: "Marcus Dubois", role: "Founder, AutoBot AI", avatar: "MD", rating: 5, text: "Our Telegram bot with AI integration was built in 2 weeks. The quality was exceptional — it handles thousands of users daily without a single issue." },
  { name: "Elena Kovacs", role: "Head of Digital, RetailFlow", avatar: "EK", rating: 5, text: "From wireframes to launch in 6 weeks. The UI/UX work alone was worth the price — our users consistently praise how intuitive the interface is." },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: 949,
    period: "one-time",
    description: "Perfect for small businesses needing a professional online presence.",
    features: ["5-page website", "Responsive design", "Basic SEO setup", "Contact form", "1 round of revisions", "2-week delivery", "30-day support"],
    notIncluded: ["Custom animations", "CMS integration", "E-commerce"],
    popular: false,
    color: "from-slate-400 to-slate-500",
  },
  {
    name: "Growth",
    price: 3799,
    period: "one-time",
    description: "Full-featured web platform for growing businesses.",
    features: ["Up to 15 pages", "Custom UI/UX design", "CMS integration", "SEO optimized", "Animations & interactions", "Blog setup", "3 rounds of revisions", "3-week delivery", "60-day support"],
    notIncluded: ["Backend / API", "E-commerce"],
    popular: true,
    color: "from-violet-600 to-purple-700",
  },
  {
    name: "Enterprise",
    price: 0,
    period: "custom",
    description: "Custom solutions for complex platforms and enterprise systems.",
    features: ["Unlimited pages", "Full custom development", "Backend & APIs", "Database architecture", "Authentication system", "Admin dashboard", "Unlimited revisions", "Priority delivery", "90-day support", "Dedicated PM"],
    notIncluded: [],
    popular: false,
    color: "from-cyan-500 to-blue-600",
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    slug: "techvault-saas",
    title: "TechVault SaaS Platform",
    category: "Software Development",
    description: "Multi-tenant B2B analytics platform with real-time dashboards and team collaboration.",
    fullDescription: "TechVault needed a robust multi-tenant SaaS platform that could serve enterprise clients with isolated data environments, real-time analytics dashboards, and granular role-based access control. We designed and built the entire platform from scratch in 12 weeks.",
    challenge: "Building a multi-tenant architecture that could handle 10,000+ concurrent users while keeping data completely isolated between tenants — without sacrificing query performance.",
    solution: "We implemented a schema-per-tenant PostgreSQL approach with a connection pooler, combined with Redis caching for dashboard queries. The frontend uses React Query for real-time data sync.",
    results: ["300% reduction in query response time", "Supports 500+ enterprise tenants", "$2M ARR within 6 months of launch", "99.99% uptime in first year"],
    tags: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    color: "from-violet-500/20 to-purple-600/20",
    accentColor: "#7C3AED",
    duration: "12 weeks",
    year: "2025",
  },
  {
    id: 2,
    slug: "bloom-ecommerce",
    title: "Bloom eCommerce",
    category: "WordPress Development",
    description: "High-converting WooCommerce store with custom product configurator and checkout flow.",
    fullDescription: "Bloom needed a complete eCommerce overhaul — their existing site was losing customers due to slow load times and a confusing checkout. We rebuilt the entire store with a custom WordPress theme and bespoke WooCommerce extensions.",
    challenge: "The product catalog had 5,000+ items with complex attribute combinations. The previous solution couldn't handle product filtering without timing out.",
    solution: "We built a custom PHP solution using transient caching for product queries and a JavaScript-powered product configurator that updates pricing in real time without page reloads.",
    results: ["40% increase in sales in month 1", "Page load time reduced from 8s to 1.2s", "Cart abandonment reduced by 28%", "Mobile conversion up 65%"],
    tags: ["WordPress", "WooCommerce", "PHP", "Stripe"],
    color: "from-emerald-500/20 to-teal-600/20",
    accentColor: "#10B981",
    duration: "6 weeks",
    year: "2025",
  },
  {
    id: 3,
    slug: "autobot-ai",
    title: "AutoBot AI Assistant",
    category: "Bot Development",
    description: "AI-powered Telegram & WhatsApp bot serving 50,000+ users with GPT-4 integration.",
    fullDescription: "AutoBot AI needed an intelligent assistant that could handle customer support, lead qualification, and appointment booking across Telegram and WhatsApp — simultaneously, at scale.",
    challenge: "Managing context across long conversations while keeping API costs under control. The bot needed to handle 5,000+ daily conversations without hitting rate limits.",
    solution: "We built a message queuing system with context summarization — instead of sending full conversation history to GPT, we maintain a rolling summary. This reduced token usage by 70%.",
    results: ["50,000+ active monthly users", "85% of support queries resolved without human", "70% reduction in API costs vs naive approach", "4.8/5 user satisfaction rating"],
    tags: ["Python", "OpenAI", "Telegram", "Redis"],
    color: "from-pink-500/20 to-rose-600/20",
    accentColor: "#EC4899",
    duration: "4 weeks",
    year: "2025",
  },
  {
    id: 4,
    slug: "retailflow-mobile",
    title: "RetailFlow Mobile App",
    category: "App Development",
    description: "Cross-platform inventory management app for retail chains with offline support.",
    fullDescription: "RetailFlow manages inventory across 200+ retail locations. They needed a mobile app that store managers could use reliably — even in locations with poor connectivity.",
    challenge: "Store managers needed to scan barcodes, update stock levels, and process transfers in real time, but many stores had unreliable internet connections.",
    solution: "We built the app with an offline-first architecture using WatermelonDB for local storage. Changes queue locally and sync automatically when connectivity is restored, with conflict resolution.",
    results: ["200+ store locations using the app", "Offline sync reliability: 99.8%", "Inventory discrepancies reduced by 62%", "Manager onboarding time cut from 2 days to 2 hours"],
    tags: ["React Native", "Firebase", "Redux", "iOS/Android"],
    color: "from-orange-500/20 to-amber-600/20",
    accentColor: "#F97316",
    duration: "10 weeks",
    year: "2024",
  },
  {
    id: 5,
    slug: "nexalogic-mvp",
    title: "NexaLogic MVP",
    category: "MVP Development",
    description: "Investor-ready fintech MVP built and launched in 6 weeks, securing $500K seed funding.",
    fullDescription: "NexaLogic's founder had a clear vision for a B2B payments platform but needed to validate it with real users before raising. We helped scope, design, and build an MVP that demonstrated the core value proposition.",
    challenge: "Building a payments platform with strict compliance requirements (KYC, AML) in 6 weeks without cutting corners that would create technical debt.",
    solution: "We used Stripe for all payment processing and Persona for KYC — letting us focus on the product differentiation rather than compliance infrastructure. We built the compliance layer on top of battle-tested APIs.",
    results: ["$500K seed round closed 3 months after launch", "200 beta users onboarded in first month", "Passed due diligence technical review", "Zero critical security vulnerabilities"],
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Stripe"],
    color: "from-cyan-500/20 to-blue-600/20",
    accentColor: "#06B6D4",
    duration: "6 weeks",
    year: "2024",
  },
  {
    id: 6,
    slug: "databridge-extension",
    title: "DataBridge Extension",
    category: "Extension Development",
    description: "Chrome extension for data extraction and automation used by 10,000+ professionals.",
    fullDescription: "DataBridge needed a Chrome extension that could extract structured data from any website and push it directly to their SaaS platform — no copy-pasting required.",
    challenge: "Every website structures its data differently. Building a universal extractor that works reliably across thousands of different page layouts without constant maintenance.",
    solution: "We built a machine learning-assisted element selector that learns from user corrections. After 3 corrections on a new site type, the extension can auto-extract future pages with 95%+ accuracy.",
    results: ["10,000+ active users on Chrome Web Store", "4.7/5 star rating (800+ reviews)", "95% extraction accuracy on trained sites", "Featured in Chrome Web Store 'Editor's Choice'"],
    tags: ["Chrome Extension", "React", "TypeScript", "REST API"],
    color: "from-yellow-500/20 to-orange-600/20",
    accentColor: "#EAB308",
    duration: "8 weeks",
    year: "2024",
  },
];

export const BLOG_POSTS = [
  {
    slug: "why-your-mvp-should-be-built-in-6-weeks",
    title: "Why Your MVP Should Be Built in 6 Weeks, Not 6 Months",
    excerpt: "The biggest mistake startups make is over-building their MVP. Here's our framework for shipping a testable product fast without cutting the wrong corners.",
    category: "MVP Development",
    date: "April 28, 2026",
    readTime: "6 min read",
    color: "from-violet-500/20 to-purple-600/20",
    accentColor: "#7C3AED",
    content: `
## The Over-Building Trap

Most founders I talk to have been working on their MVP for 6–12 months. They've built user profiles, notification systems, admin panels, export features, and a settings page with 40 options. They haven't launched yet.

This is the over-building trap. And it kills startups.

An MVP isn't your product. It's a hypothesis test. The only question it needs to answer is: "Do people want this enough to use it?"

## The 6-Week Framework

Here's how we scope and build every MVP at Nexelate:

**Week 1: Ruthless scoping**
We take your feature list and cut 80% of it. Seriously. For each feature, we ask: "Can we test the core hypothesis without this?" If yes, it's out.

**Weeks 2–3: Design sprint**
UI/UX only. No code. We design the entire user journey and prototype it in Figma. You can test with real users before we write a single line of code.

**Weeks 4–5: Build the core**
We build exactly what's in the approved designs. No scope creep, no "just one more feature."

**Week 6: Polish, test, deploy**
QA, performance, and launch prep. By the end of week 6 you're live.

## What to Cut

Here's a quick guide on what almost never belongs in an MVP:

- **Advanced settings** — Default to sensible settings. Let users change them later.
- **Notification preferences** — Just email them. Preferences come in V2.
- **Export to CSV/PDF** — Build the core first.
- **Mobile app** — Launch web first. Validate. Then build mobile.
- **Admin analytics** — Use Mixpanel or Posthog for free.
- **User invitations / teams** — Solo users first.

## The Real Risk

The real risk isn't shipping something imperfect. It's spending 6 months building the wrong thing.

Ship in 6 weeks. Talk to 50 users. Iterate.
    `,
    author: "Alex Morgan",
    authorRole: "Founder & CEO",
    authorInitials: "AM",
  },
  {
    slug: "10-uiux-principles-that-separate-good-apps-from-great",
    title: "10 UI/UX Principles That Separate Good Apps from Great Ones",
    excerpt: "After designing 80+ interfaces, we've identified the 10 principles that consistently create delightful, high-converting user experiences.",
    category: "UI/UX Design",
    date: "April 15, 2026",
    readTime: "8 min read",
    color: "from-cyan-500/20 to-blue-600/20",
    accentColor: "#06B6D4",
    content: `## The 10 Principles

After shipping 80+ interfaces, these are the principles that consistently separate products users love from products they tolerate.

**1. Reduce time-to-value**
Users should reach the "aha moment" in under 60 seconds. Every step between sign-up and value is a potential drop-off.

**2. Progressive disclosure**
Show only what users need right now. Reveal complexity as they need it. Don't dump every feature on the first screen.

**3. Fail fast, fail clearly**
Error states should tell users exactly what went wrong and exactly how to fix it. "Something went wrong" is not an error message.

**4. Defaults are decisions**
Every default setting you choose either helps or hurts the user. Choose defaults that work for 80% of users.

**5. Motion with purpose**
Animation should convey meaning, not entertain. A loading spinner doesn't need to be a bouncing cartoon character.

**6. Consistency over creativity**
Use your design system. Consistent patterns reduce cognitive load. Save creativity for differentiation, not navigation.

**7. Mobile-first, not mobile-afterthought**
Design mobile first. Then scale up. Every feature you add should start with "how does this work on a 375px screen?"

**8. Empty states tell a story**
First-time user experience is critical. Empty states should guide users toward their first action, not show a blank table with a sad face.

**9. Copy is part of design**
Bad microcopy kills good UI. Every button, label, and tooltip should be written by someone who cares.

**10. Measure, don't guess**
Use session recordings (Hotjar, FullStory) and A/B tests. Your opinion about what users want is probably wrong. The data isn't.
    `,
    author: "Sara Chen",
    authorRole: "Lead UI/UX Designer",
    authorInitials: "SC",
  },
  {
    slug: "nextjs-vs-wordpress-2026",
    title: "Next.js vs WordPress in 2026: When to Use Which",
    excerpt: "The framework debate continues. We break down exactly when you should choose Next.js, when WordPress wins, and when a headless approach makes sense.",
    category: "Web Development",
    date: "April 5, 2026",
    readTime: "7 min read",
    color: "from-emerald-500/20 to-teal-600/20",
    accentColor: "#10B981",
    content: `## The Honest Answer

Both are excellent tools. The question is which is right for your specific situation.

## Choose Next.js when:

- Your team includes developers comfortable with React
- You need high performance (Core Web Vitals matter to you)
- The site has complex interactivity or dynamic content
- You're building a web app, not just a content site
- SEO is critical and you need fine-grained control over rendering strategies
- You want a modern developer experience with TypeScript, hot reload, etc.

**Next.js projects:** SaaS dashboards, eCommerce with complex filtering, portfolios with animations, web apps.

## Choose WordPress when:

- Non-technical team members need to manage content regularly
- You need a fast time-to-market for a content-heavy site
- Your budget doesn't include ongoing developer support
- You need a proven eCommerce solution (WooCommerce)
- You're building a blog, news site, or marketing site

**WordPress projects:** Marketing sites, blogs, eCommerce stores, membership sites, directories.

## The Headless Middle Ground

Headless WordPress (WordPress as CMS + Next.js as frontend) gives you the best of both worlds: easy content management for non-technical users + full developer control over the frontend.

The trade-off: more complex setup, higher initial cost, requires a developer to manage.

**Use headless when:** You need both great content management AND high-performance frontend, and you have the budget for it.

## Our 2026 Recommendation

For marketing sites: WordPress, unless you have a strong developer on staff.
For web apps and SaaS: Next.js, without hesitation.
For large content sites with high traffic: Headless WordPress or Next.js with a headless CMS like Sanity.
    `,
    author: "James Okonkwo",
    authorRole: "Senior Full-Stack Developer",
    authorInitials: "JO",
  },
  {
    slug: "how-to-build-ai-telegram-bot-users-actually-use",
    title: "How to Build an AI Telegram Bot That Users Actually Use",
    excerpt: "AI chatbots have a 90% abandonment rate. Here's how we've built bots with 70%+ weekly retention by focusing on utility over novelty.",
    category: "Bot Development",
    date: "March 22, 2026",
    readTime: "9 min read",
    color: "from-pink-500/20 to-rose-600/20",
    accentColor: "#EC4899",
    content: `## Why Most Bots Fail

Most AI bots are built as demos, not tools. They're impressive for 5 minutes and forgotten by day 3. The abandonment rate for AI bots is over 90% after the first week.

We've built bots that bucked this trend — with 70%+ weekly retention. Here's what we've learned.

## The Utility Principle

A bot must save the user time on a task they do repeatedly. Not occasionally — repeatedly.

Bad use cases (novelty bots):
- "Chat with an AI version of Elon Musk"
- "Ask me anything" general assistant
- "Generate random jokes"

Good use cases (utility bots):
- Daily briefing on topics you care about
- Lead qualification for a sales team
- Appointment booking and reminders
- Inventory alerts for store managers

## The Retention Architecture

For our highest-retention bots, we use this architecture:

**1. Scheduled pushes** — Don't wait for users to engage. Push daily value to them (personalized news digest, reminders, reports). This creates a habit loop.

**2. Quick-reply shortcuts** — Reduce friction. Instead of typing, give users buttons for their most common actions. Our bots with quick-reply menus have 3x higher engagement.

**3. Context that persists** — Users hate repeating themselves. Store preferences, history, and context. Never ask a user to re-explain their setup.

**4. Failure recovery** — When the AI doesn't understand, give users a graceful exit: "I didn't catch that. Here are the things I can help with: [menu]". Never leave users stuck.

## On LLM Selection

For bots handling customer-facing tasks, we typically use GPT-4o or Claude Sonnet. For internal tools where speed matters more than quality, GPT-4o-mini works well.

The biggest performance gain comes from prompt engineering, not model selection. A well-crafted prompt with GPT-4o-mini often outperforms a lazy prompt with GPT-4.
    `,
    author: "Priya Nair",
    authorRole: "Mobile & Backend Engineer",
    authorInitials: "PN",
  },
  {
    slug: "b2b-software-stack-2026",
    title: "The B2B Software Stack in 2026: What We Build With",
    excerpt: "A transparent look at the exact tech stack we use for mid-size to enterprise B2B software — frontend, backend, database, DevOps, and monitoring.",
    category: "B2B Software",
    date: "March 10, 2026",
    readTime: "10 min read",
    color: "from-orange-500/20 to-amber-600/20",
    accentColor: "#F97316",
    content: `## Our 2026 B2B Stack

After building 30+ B2B platforms, here's the stack we default to. We change it when there's a compelling reason — but this covers 90% of projects.

## Frontend: Next.js 15 + TailwindCSS

Next.js App Router with TypeScript. Server components for data-heavy pages, client components for interactive elements.

For UI, TailwindCSS with Radix UI primitives. We stopped using component libraries like MUI and Chakra — they're too opinionated and too hard to customize for B2B design systems.

## Backend: Node.js (tRPC) or FastAPI

For most B2B projects: Node.js with tRPC for end-to-end type safety. The developer experience is excellent and TypeScript errors catch a class of bugs that would otherwise make it to production.

For data-heavy backends or ML pipelines: FastAPI (Python). The Pydantic validation layer is excellent for B2B data ingestion.

## Database: PostgreSQL + Redis

PostgreSQL for everything. We've evaluated newer databases (PlanetScale, Neon, Turso) — PostgreSQL is still the right default for B2B.

Redis for: session storage, rate limiting, job queues (Bull), and read-through caching for expensive queries.

## Infrastructure: AWS with Terraform

ECS Fargate for containers (not Lambda — cold starts are unacceptable for B2B). RDS PostgreSQL with Multi-AZ. ElastiCache for Redis. CloudFront for static assets.

Everything is Terraform. No manual console changes. Ever.

## Observability: Datadog + Sentry

Datadog for infrastructure metrics and APM. Sentry for error tracking. PagerDuty for on-call alerting.

B2B SLAs demand 99.9%+ uptime. You can't hit that without proper observability.
    `,
    author: "James Okonkwo",
    authorRole: "Senior Full-Stack Developer",
    authorInitials: "JO",
  },
  {
    slug: "how-to-write-a-software-development-brief",
    title: "How to Write a Software Development Brief That Gets You Accurate Quotes",
    excerpt: "Vague briefs lead to wildly varying quotes and project failures. Here's the exact template we give clients to write briefs that get them accurate, comparable proposals.",
    category: "Client Guide",
    date: "February 28, 2026",
    readTime: "5 min read",
    color: "from-slate-500/20 to-gray-600/20",
    accentColor: "#64748B",
    content: `## Why Most Briefs Fail

We receive 50+ project inquiries per month. Less than 20% include enough information to give an accurate quote. The rest require multiple back-and-forth emails before we can even ballpark a number.

This wastes your time and ours.

## The Brief Template

Here's the exact template we give our prospective clients:

**1. What are you building?**
Describe the product in 2–3 sentences, as if explaining it to a non-technical friend.

**2. Who is it for?**
Describe your target user. The more specific, the better. "SMB accounting teams who use QuickBooks" is better than "small businesses."

**3. What problem does it solve?**
What's the current alternative your users use? Why is that inadequate?

**4. What are the core features?**
List the 5–10 features that are absolutely required for launch. Don't include nice-to-haves here.

**5. What do you explicitly NOT want?**
List features or decisions you've already ruled out. ("We don't need a mobile app," "No social login," "No payment processing.")

**6. Technical constraints?**
Existing systems it needs to integrate with, required technologies, compliance requirements (GDPR, HIPAA, SOC 2).

**7. Timeline**
Your ideal launch date and any hard deadlines.

**8. Budget range**
Don't withhold this. Agencies size projects to fit budgets. Knowing your range helps us propose the right scope.

## The Result

Briefs that follow this template get quotes 40% faster and those projects have 30% fewer scope disputes. The clarity upfront pays for itself throughout the project.
    `,
    author: "Alex Morgan",
    authorRole: "Founder & CEO",
    authorInitials: "AM",
  },
];

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Discovery Call", description: "We start with a free 30-minute call to understand your vision, goals, and requirements.", icon: "FiPhone" },
  { step: "02", title: "Proposal & Contract", description: "We send a detailed scope, timeline, and fixed-price proposal. You approve and we're off.", icon: "FiFileText" },
  { step: "03", title: "Design Phase", description: "Our designers craft wireframes and high-fidelity mockups. You approve every screen.", icon: "FiLayout" },
  { step: "04", title: "Development", description: "We build in 2-week sprints with weekly demos so you're always in the loop.", icon: "FiCode" },
  { step: "05", title: "QA & Launch", description: "Rigorous testing across devices and browsers, then we deploy to production.", icon: "FiCheckCircle" },
  { step: "06", title: "Support & Growth", description: "30-day free support, then ongoing maintenance options to keep you scaling.", icon: "FiTrendingUp" },
];
