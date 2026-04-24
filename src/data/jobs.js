export const CATEGORIES = [
  { name: "View All", icon: "solar:compass-linear", count: 620 },
  { name: "Engineering", icon: "solar:code-square-linear", count: 320 },
  { name: "Design", icon: "solar:pen-new-round-linear", count: 140 },
  { name: "Product", icon: "solar:box-linear", count: 95 },
];

export const LOCATIONS = [
  { name: "View All", icon: "solar:compass-linear", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" },
  { name: "Remote", icon: "solar:global-linear", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" },
  { name: "San Francisco", icon: "solar:city-linear", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80" },
  { name: "New York", icon: "solar:buildings-linear", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80" },
];

export const COMPANIES = [
  { name: "Vercel", icon: "simple-icons:vercel", color: "text-black" },
  { name: "Linear", icon: "simple-icons:linear", color: "text-[#5E6AD2]" },
  { name: "Stripe", icon: "simple-icons:stripe", color: "text-[#635BFF]" },
  { name: "Supabase", icon: "simple-icons:supabase", color: "text-[#3ECF8E]" },
  { name: "Figma", icon: "simple-icons:figma", color: "text-[#F24E1E]" },
  { name: "Discord", icon: "simple-icons:discord", color: "text-[#5865F2]" }
];

export const mockJobs = [
  {
    id: "job-1",
    title: "Senior Frontend Engineer",
    company: "Vercel",
    companyIcon: "simple-icons:vercel",
    location: "Remote",
    type: "Full-time",
    category: "Engineering",
    experienceLevel: "Senior",
    salary: "$140k - $180k",
    postedAt: "2 hours ago",
    description: "We are looking for a Senior Frontend Engineer to join our core platform team. You will be responsible for building high-performance, accessible, and beautiful user interfaces using Next.js and React. You'll collaborate closely with product design to iterate on features and improve the developer experience for millions of users.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    iconColor: "text-black",
    aboutCompany: "Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration."
  },
  {
    id: "job-2",
    title: "Product Designer",
    company: "Linear",
    companyIcon: "simple-icons:linear",
    location: "San Francisco",
    type: "Full-time",
    category: "Design",
    experienceLevel: "Mid",
    salary: "$130k - $170k",
    postedAt: "5 hours ago",
    description: "Linear is looking for a Product Designer to help shape the future of software development tools. You will work on end-to-end features, from conceptualization and user research to high-fidelity visual design and prototyping. We value craft, attention to detail, and a deep understanding of user needs.",
    skills: ["Figma", "UI/UX", "Prototyping", "Systems Design"],
    iconColor: "text-[#5E6AD2]",
    aboutCompany: "Linear is a purpose-built tool for planning and building products. Streamline issues, projects, and product roadmaps."
  },
  {
    id: "job-3",
    title: "Full Stack Developer",
    company: "Stripe",
    companyIcon: "simple-icons:stripe",
    location: "Remote",
    type: "Contract",
    category: "Engineering",
    experienceLevel: "Mid",
    salary: "$90 - $120 / hr",
    postedAt: "1 day ago",
    description: "Join our international expansion team as a Full Stack Developer. You will be integrating new payment methods, building internal tools for operations, and ensuring our APIs remain robust and scalable. Strong backend knowledge coupled with solid frontend skills is required.",
    skills: ["Ruby", "React", "Node.js", "PostgreSQL"],
    iconColor: "text-[#635BFF]",
    aboutCompany: "Stripe is a financial infrastructure platform for the internet. Millions of companies use Stripe to accept payments and manage their businesses online."
  },
  {
    id: "job-4",
    title: "Developer Advocate",
    company: "Supabase",
    companyIcon: "simple-icons:supabase",
    location: "London",
    type: "Full-time",
    category: "Marketing",
    experienceLevel: "Senior",
    salary: "$120k - $150k",
    postedAt: "2 days ago",
    description: "As a Developer Advocate at Supabase, you will be the bridge between our engineering team and the developer community. You'll create educational content, speak at conferences, build open-source examples, and gather feedback to guide our product roadmap.",
    skills: ["PostgreSQL", "TypeScript", "Public Speaking", "Technical Writing"],
    iconColor: "text-[#3ECF8E]",
    aboutCompany: "Supabase is an open source Firebase alternative. Start your project with a Postgres database, Authentication, instant APIs, Edge Functions, Realtime subscriptions, and Storage."
  },
  {
    id: "job-5",
    title: "Frontend Architect",
    company: "Figma",
    companyIcon: "simple-icons:figma",
    location: "New York",
    type: "Full-time",
    category: "Engineering",
    experienceLevel: "Lead",
    salary: "$180k - $220k",
    postedAt: "3 days ago",
    description: "We are seeking a Frontend Architect to oversee the architectural direction of our core canvas rendering engine. You will tackle complex performance challenges, optimize WebGL implementations, and establish best practices for a large frontend engineering organization.",
    skills: ["React", "WebGL", "Performance Optimization", "C++"],
    iconColor: "text-[#F24E1E]",
    aboutCompany: "Figma is a collaborative web application for interface design. We make it possible for teams to design together, from anywhere."
  },
  {
    id: "job-6",
    title: "Product Manager",
    company: "Discord",
    companyIcon: "simple-icons:discord",
    location: "Remote",
    type: "Full-time",
    category: "Product",
    experienceLevel: "Senior",
    salary: "$150k - $190k",
    postedAt: "1 week ago",
    description: "Help us build the next generation of the Discord mobile app. You will focus on defining product strategy, collaborating with engineering and design, and driving features that ensure realtime communication remains fast and fun.",
    skills: ["Product Strategy", "Agile", "User Research", "Data Analytics"],
    iconColor: "text-[#5865F2]",
    aboutCompany: "Discord is a voice, video and text communication service used by over a hundred million people to hang out and talk with their friends and communities."
  }
];