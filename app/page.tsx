import Image from "next/image";
import { ArrowDown, ArrowUpRight, Code2, Cpu, Database, Github, Linkedin, Server } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import "./portfolio.css";

const github = "https://github.com/Faruuuqqq";
const linkedin = "https://www.linkedin.com/in/faruqmahdison";

type Project = {
  name: string; category: string; description: string; tags: string[];
  nodes: string[]; color: string; detail: string; live?: string; source?: string; caseStudy?: string; demo?: string;
};

const projects: Project[] = [
  {
    name: "XportReady", category: "AI engineering / Backend / Personal project",
    description: "Evidence-first export intelligence platform for Indonesian coffee exporters targeting Japan. Combines regulatory retrieval, document extraction and review workflows.",
    tags: ["FastAPI", "Python", "PostgreSQL", "pgvector", "Redis", "Celery", "LangGraph", "Next.js"], nodes: ["Next.js", "FastAPI", "RAG / Jobs", "PostgreSQL"], color: "mint",
    detail: "Implemented scoped retrieval, asynchronous OCR jobs, organization RBAC, audit events and private object storage. A synthetic 30-second k6 run at 100 virtual users and two API workers recorded 759 requests/s, 210 ms p95 latency and zero HTTP failures; later repeats missed the latency target. Evaluated four retrieval methods on 59 developer-labeled questions across two sets. Local demo and infrastructure are verified; this is not a production regulatory service.",
    demo: process.env.NEXT_PUBLIC_XPORTREADY_DEMO, source: "https://github.com/Faruuuqqq/xportready", caseStudy: "https://github.com/Faruuuqqq/xportready/blob/main/docs/case-study.md",
  },
  {
    name: "SiPrioCCTV", category: "Decision support / Team project",
    description: "A web-based decision support system for prioritizing CCTV installation locations in student residential areas.",
    tags: ["Next.js", "TypeScript", "AHP", "TOPSIS"], nodes: ["Criteria", "AHP weights", "TOPSIS", "Ranking"], color: "mint",
    detail: "The workflow connects pairwise criteria comparisons and consistency checking with a weighted decision matrix and alternative rankings. My contribution focused on the web application and system testing. The location values are illustrative simulation data.",
    live: "https://siprio-cctv.vercel.app/", source: "https://github.com/Faruuuqqq/dss-hebat/tree/main/07-webapp",
  },
  {
    name: "MediQ", category: "Software engineering / Team project",
    description: "A collaborative software engineering project developed through the COMPFEST Software Engineering Academy.",
    tags: ["Software Engineering", "System Design", "Git"], nodes: ["Requirements", "Application", "Integration"], color: "blue",
    detail: "Explore the project repository for its implementation, architecture, and related repositories. Presented here as a team project, not an individual product.",
    source: "https://github.com/MediQ-Compfest-17-SEA/MediQ",
  },
  {
    name: "SEA Catering", category: "Backend / Subscription system",
    description: "A food delivery backend with role-based authentication and a dynamic subscription module.",
    tags: ["TypeScript", "PostgreSQL", "NextAuth"], nodes: ["Client", "Authentication", "Subscription", "Database"], color: "amber",
    detail: "Implemented role-based authentication and real-time subscription price calculation, connecting user selections to the application's subscription logic.",
    source: "https://github.com/Faruuuqqq/sea-catering",
  },
  {
    name: "Stay Awake Coffee", category: "Backend / E-commerce API",
    description: "A RESTful API organized around MVC, authentication, and API documentation.",
    tags: ["Node.js", "Express", "MySQL"], nodes: ["REST API", "Controller", "Model", "MySQL"], color: "violet",
    detail: "The API uses the MVC pattern, JWT authentication, error handling, and Swagger documentation to keep its interface understandable and its responsibilities separated.",
    source: "https://github.com/Faruuuqqq/stay_awake_coffe",
  },
  {
    name: "Nara Jiwa", category: "Full stack / Mental health platform",
    description: "A confidential ticketing and mood tracking platform with dynamic emotional pattern charts.",
    tags: ["Next.js", "Firebase", "Recharts"], nodes: ["User", "Ticket / Mood", "Firebase", "Charts"], color: "rose",
    detail: "Combines confidential ticketing with mood tracking and chart-based visualization for exploring emotional patterns.",
    live: "https://narajiwa.site",
  },
  {
    name: "ChatCraft", category: "Full stack / SaaS platform",
    description: "A subscription-based automation platform with authentication and structured metadata.",
    tags: ["Next.js", "PostgreSQL", "Prisma"], nodes: ["Clerk", "Application", "Prisma", "Database"], color: "blue",
    detail: "Integrated Clerk authentication and automated JSON-LD schema generation for SEO, alongside a PostgreSQL-backed application.",
    live: "https://chatcraft.store",
  },
];

const experience = [
  { role: "Back-End Developer Intern", company: "Pansus Studio", date: "Aug 2025 — Mar 2026", description: "Developed RESTful APIs with NestJS and TypeORM, worked with PostgreSQL schemas and query performance, and implemented DTO-based data validation.", tags: ["NestJS", "PostgreSQL", "TypeORM", "REST APIs"] },
  { role: "Google Student Ambassador", company: "Google", date: "Sep 2025 — Present", description: "Connect students at Universitas Padjadjaran with initiatives on ethical AI usage and modern cloud technologies.", tags: ["Community", "AI literacy", "Cloud"] },
  { role: "Software Engineer Mentee", company: "COMPFEST SEA", date: "Jul 2025 — Sep 2025", description: "Completed training in clean code, system design, and test-driven development. Configured CI/CD pipelines using GitHub Actions.", tags: ["System Design", "TDD", "CI/CD"] },
];

const toolkit = [
  { name: "Backend", icon: Server, items: ["Node.js", "NestJS", "Express", "REST APIs", "GraphQL"] },
  { name: "Data & persistence", icon: Database, items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "TypeORM"] },
  { name: "Languages & frontend", icon: Code2, items: ["TypeScript", "JavaScript", "Go", "Python", "Java", "Next.js", "React"] },
  { name: "Infrastructure & tools", icon: Cpu, items: ["Docker", "AWS", "Git", "CI/CD", "RabbitMQ", "Postman"] },
];

function External({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

function SectionHeading({ index, label, title, description }: { index: string; label: string; title: string; description?: string }) {
  return <div className="pf-section-heading">
    <div className="pf-kicker"><span>{index} /</span> {label}</div>
    <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
  </div>;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className="pf-project">
    <div className={`pf-project-visual pf-visual-${project.color}`} aria-hidden="true">
      <div className="pf-visual-top"><span><i /><i /><i /></span><span>CONCEPTUAL FLOW</span><span>0{index + 1}</span></div>
      <div className="pf-flow">{project.nodes.map((node, i) => <div className="pf-flow-step" key={node}><span>{node}</span>{i < project.nodes.length - 1 && <b>→</b>}</div>)}</div>
      <div className="pf-visual-bottom"><span>PROJECT / {project.name.toUpperCase()}</span><span>ARCHITECTURE NOTES</span></div>
    </div>
    <div className="pf-project-body">
      <p className="pf-kicker">{project.category}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="pf-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <details className="pf-project-details"><summary>Engineering notes <span aria-hidden="true">+</span></summary><p>{project.detail}</p></details>
      <div className="pf-project-links">{project.demo && <External href={project.demo}>Interactive demo</External>}{project.live && <External href={project.live}>Live project</External>}{project.source && <External href={project.source}>Source code</External>}{project.caseStudy && <External href={project.caseStudy}>Case study</External>}</div>
    </div>
  </article>;
}

export default function Home() {
  return (
    <div className="pf-shell" id="top">
      <a className="pf-skip" href="#main">Skip to content</a>
      <header className="pf-header">
        <div className="pf-wrap pf-header-inner">
          <a href="#top" className="pf-brand" aria-label="Faruq, home">faruq<span>.</span></a>
          <nav aria-label="Main navigation"><a href="#about">About</a><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#skills">Stack</a></nav>
          <div className="pf-header-actions"><a href="#contact" className="pf-header-contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></a><ThemeToggle /></div>
        </div>
      </header>
      <main id="main" className="pf-wrap">
        <section className="pf-hero" id="about" aria-labelledby="hero-title">
          <div className="pf-hero-copy">
            <div className="pf-availability"><span /> Open to software engineering internships</div>
            <p className="pf-intro">Hello, I&apos;m Achmad Faruq Mahdison.</p>
            <h1 id="hero-title">Building software<br className="pf-desktop-break" /> that works <em>beyond<br className="pf-desktop-break" /> the interface.</em></h1>
            <p className="pf-hero-description">Software engineer and Informatics student focused on reliable backend systems, clean APIs, and thoughtfully built full-stack applications.</p>
            <div className="pf-actions"><a className="pf-button pf-primary" href="#projects">Explore my work <ArrowDown size={17} aria-hidden="true" /></a><a className="pf-button pf-secondary" href="#contact">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          </div>
          <aside className="pf-profile" aria-label="Profile summary">
            <div className="pf-profile-top"><span>BASED IN INDONESIA</span><span>01 — 06</span></div>
            <div className="pf-photo"><Image src="/logo.png" alt="Achmad Faruq Mahdison" width={420} height={420} priority /></div>
            <div className="pf-profile-bottom"><div><strong>Achmad Faruq Mahdison</strong><span>Informatics · Universitas Padjadjaran</span></div><div className="pf-social"><a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} /></a><a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a></div></div>
          </aside>
        </section>
        <div className="pf-metrics" aria-label="Career highlights">
          <div><strong>35<span>+</span></strong><p>REST API endpoints</p><small>Internship experience</small></div>
          <div><strong>500<span>+</span></strong><p>Daily users</p><small>Platform supported during internship</small></div>
          <div><strong>3.71<span>/4</span></strong><p>Academic GPA</p><small>Universitas Padjadjaran</small></div>
        </div>
        <section className="pf-section" id="projects">
          <SectionHeading index="01" label="Selected work" title="From idea to implementation." description="A selection of backend, full-stack, and collaborative engineering projects. Open each project’s notes for the technical focus." />
          <div className="pf-project-grid">{projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
          <div className="pf-section-end"><External href={github}>Explore more on GitHub</External></div>
        </section>
        <section className="pf-section" id="experience">
          <SectionHeading index="02" label="Experience" title="Learning by building." description="Experience across backend development, engineering mentorship, and technology communities." />
          <div className="pf-experience">{experience.map(item => <article className="pf-experience-row" key={item.role}><p className="pf-kicker">{item.date}</p><div><p className="pf-company">{item.company}</p><h3>{item.role}</h3><p className="pf-experience-description">{item.description}</p><div className="pf-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
          <div className="pf-education"><span className="pf-kicker">Education / 2024 — Present</span><div><h3>Universitas Padjadjaran</h3><p>Bachelor&apos;s degree in Informatics · GPA 3.71/4.00</p></div></div>
        </section>
        <section className="pf-section" id="skills">
          <SectionHeading index="03" label="Engineering toolkit" title="Tools for the job." description="Technologies I use or have explored across application development and infrastructure." />
          <div className="pf-toolkit">{toolkit.map(({ name, icon: Icon, items }) => <article key={name} className="pf-tool"><Icon size={26} aria-hidden="true" /><h3>{name}</h3><div className="pf-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>
        <section className="pf-contact pf-section" id="contact">
          <div className="pf-kicker"><span>04 /</span> Contact</div>
          <h2>Let&apos;s build<br />something <em>together.</em></h2>
          <p>Open to internship opportunities, engineering collaborations, and conversations about building better software. Connect with me for my résumé or more details about my work.</p>
          <div className="pf-actions"><External href={linkedin} className="pf-button pf-primary">Connect on LinkedIn</External><External href={github} className="pf-button pf-secondary">GitHub profile</External></div>
        </section>
      </main>
      <footer className="pf-footer"><div className="pf-wrap"><span>© {new Date().getFullYear()} Achmad Faruq Mahdison</span><span>Designed &amp; built with Next.js</span><a href="#top">Back to top ↑</a></div></footer>
    </div>
  );
}
