import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import HomeMotion from "./components/HomeMotion";
import VKartGallery from "./components/VKartGallery";
import CopyEmailButton from "./components/CopyEmailButton";

const featuredProjects = [
  {
    title: "Image Magic Pro",
    type: "Private in-browser image studio",
    description: "Compress to an exact file size, crop form photos, convert HEIC and AVIF, hide details, add watermarks, frame screenshots, and make PDFs and passport photo sheets. Everything runs in the browser, so files never leave the device.",
    image: "/img/image-magic-pro.webp",
    domain: "img.balavardhan.dev",
    live: "https://img.balavardhan.dev/",
    github: "https://github.com/balavardhanpula/image-magic-pro",
    caseStudy: "/projects/image-magic-pro",
    tags: ["Next.js", "TypeScript", "Canvas API", "WebAssembly", "pdf-lib"],
  },
  {
    title: "Ping Pro",
    type: "Network check-up in the browser",
    description: "See your public IP, ISP and location on a 3D globe, then run a speed test with bufferbloat and responsiveness (RPM), a WebRTC leak and VPN check, a DNS benchmark and an IPv6 readiness test. No backend: it runs in the browser, and shared results stay in the link.",
    image: "/img/ping-pro.webp",
    domain: "ping.balavardhan.dev",
    live: "https://ping.balavardhan.dev/",
    github: "https://github.com/balavardhanpula/myip-pro",
    tags: ["React", "TypeScript", "Vite", "WebRTC", "PWA"],
  },
];

const tools = [
  { title: "JWT Inspector", type: "Developer tool", description: "Decode, inspect, and validate JWTs in the browser.", live: "https://jwt.balavardhan.dev/", github: "https://github.com/balavardhanpula/jwt-inspector" },
  { title: "Regex Lab", type: "Developer tool", description: "Test patterns live with match highlighting and fail hints.", live: "https://regex.balavardhan.dev/", github: "https://github.com/balavardhanpula/regex-lab" },
  { title: "Diff Pro", type: "Developer tool", description: "Compare text or files side by side with clear merge controls.", live: "https://diff.balavardhan.dev/", github: "https://github.com/balavardhanpula/Diff-Pro" },
];

const experience = [
  {
    company: "HR Geckos",
    role: "Full-Stack Developer",
    period: "Oct 2024 — Present",
    current: true,
    scope: "Remote",
    tags: ["React", "Node.js", "Express", "MySQL", "Stripe"],
    highlights: [
      "Built a multi-tenant policy and handbook platform with approval workflows (Draft → Review → Approved), version diffing, PDF generation, and e-signature acknowledgement tracking.",
      "Implemented role-based access for admins, reviewers, and employees, with audit trails for approvals and signatures.",
      "Integrated Stripe subscriptions, Checkout, invoicing, and refunds, using signature-verified, idempotent webhooks and locking to prevent duplicate invoice numbers.",
      "Built a rate-limited background email worker with distributed locking, exponential-backoff retries, and stalled-job recovery.",
    ],
  },
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Full-Stack Developer",
    period: "Dec 2021 — Jun 2024",
    current: false,
    scope: "Reusable interfaces, dashboards, and performance",
    tags: ["React", "Next.js", "TypeScript", "Redux", "REST APIs"],
    highlights: [
      "Built reusable React and Next.js interfaces and dashboards integrated with REST APIs, managing complex application state with Redux and custom React Hooks.",
      "Optimized client-side rendering and API efficiency via code splitting, lazy loading, memoization, and caching while delivering enhancements across stable production releases.",
    ],
  },
];

const capabilities = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Tailwind CSS"] },
  { label: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT", "OAuth (Google Sign-In)", "RBAC", "Webhooks", "Socket.io"] },
  { label: "AI/LLM", items: ["Gemini API", "Embeddings", "RAG", "Vector Search (MongoDB Atlas)", "Prompt Engineering", "Structured JSON Outputs"] },
  { label: "Data & Cloud", items: ["MySQL", "PostgreSQL/Supabase", "MongoDB", "Redis", "AWS (S3, ECR, ECS)", "Docker", "Git"] },
  { label: "Payments", items: ["Stripe", "Razorpay"] },
];

export default function Home() {
  return (
    <>
      <HomeMotion />
      <main>
        <div className="hero-band">
        <section id="home" className="hero section-shell">
          <div className="hero-copy" data-reveal>
            <div className="hero-status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for full-time roles</span>
            </div>
            <h1 className="hero-title">Bala Vardhan Pula</h1>
            <div className="hero-role">
              <p className="hero-tagline">Full-Stack Developer</p>
              <p className="hero-stack">React · Node.js · LLM/RAG</p>
            </div>
            <p className="hero-intro">
              Full-stack developer with 4+ years of experience building production web apps with React, Next.js, Node.js, and TypeScript. Ships features end to end, including approval workflows, Stripe billing, secure authentication, and LLM features with the Gemini API (RAG, vector search, structured outputs).
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View selected work <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href="/Bala_Vardhan_Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
              <a className="button button-ghost" href="https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/" target="_blank" rel="noreferrer">
                <Linkedin size={15} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a className="button button-ghost" href="https://github.com/balavardhanpula" target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="hero-proof" aria-label="Professional highlights">
              <span><strong>HR Geckos</strong><small>Current role &bull; Product team</small></span>
              <span><strong>Previously TCS</strong><small>2.5+ yrs enterprise experience</small></span>
              <span><strong>Hyderabad, India</strong><small>Open to remote teams</small></span>
            </div>
          </div>

          <Link className="hero-visual" href="/projects/vkart" aria-label="Read the VKart case study">
            <div className="hero-visual-frame">
              <div className="browser-chrome" aria-hidden="true">
                <span /><span /><span /><small>vkart.balavardhan.dev</small>
              </div>
              <span className="hero-visual-badge">RAG shopping assistant</span>
              <Image src="/img/vkart.webp" alt="VKart product catalogue interface" width={2880} height={1800} priority quality={85} sizes="(max-width: 900px) 100vw, 48vw" />
            </div>
            <div className="hero-visual-caption">
              <span>Featured project</span>
              <strong>VKart / AI Shopping Assistant &amp; E-commerce Platform</strong>
              <ArrowUpRight size={16} />
            </div>
          </Link>
        </section>
        </div>

        <section id="projects" className="work-section">
          <div className="section-shell">
            <div className="section-intro-row" data-reveal>
              <div>
                <p className="eyebrow">Selected work</p>
                <h2>Products built end to end.</h2>
              </div>
              <p>From an AI-assisted commerce platform to focused developer tools, built end to end across interface, API, and data.</p>
            </div>

            <article className="featured-project" data-reveal>
              <div className="featured-copy">
                <div className="project-heading">
                  <p className="project-index">Featured project</p>
                  <span className="project-status">AI Shopping Assistant &amp; E-commerce Platform</span>
                </div>
                <h3>VKart</h3>
                <p className="project-lead">A RAG shopping assistant built on Gemini embeddings and Atlas vector search, plus LLM review summaries, product comparison verdicts, and natural-language search converted into validated filters.</p>
                <div className="project-tags">
                  <span>React</span><span>Node.js</span><span>Express</span><span>MongoDB (Atlas Vector Search)</span><span>Gemini API</span><span>Redis</span><span>Socket.io</span><span>Razorpay</span><span>AWS</span>
                </div>
                <dl className="project-signals">
                  <div>
                    <dt>Commerce flow</dt>
                    <dd>Catalog, cart, checkout with verified Razorpay payments, wallet, Redis caching, real-time order alerts, and an RBAC admin console.</dd>
                  </div>
                  <div>
                    <dt>Security &amp; delivery</dt>
                    <dd>Cookie-based JWT, Google Sign-In, optional TOTP 2FA, CSRF protection, and rate limiting; images on S3, deployed with Docker on AWS ECR/ECS.</dd>
                  </div>
                </dl>
                <div className="project-links">
                  <Link className="button button-primary" href="/projects/vkart">Read case study <ArrowUpRight size={16} /></Link>
                  <a className="button button-secondary" href="https://vkart.balavardhan.dev/" target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>
                  <a className="text-link" href="https://github.com/balavardhanpula/vkart" target="_blank" rel="noreferrer">Source code <Github size={15} /></a>
                </div>
              </div>
              <div className="featured-visual"><VKartGallery /></div>
            </article>

            <div className="supporting-grid" aria-label="Supporting projects">
              {featuredProjects.map((project) => (
                <article className="project-card" key={project.title} data-reveal>
                  <a className="project-card-image" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>
                    <div className="browser-chrome" aria-hidden="true">
                      <span /><span /><span />
                      <small>{project.domain}</small>
                    </div>
                    <div className="project-card-img-wrap">
                      <Image src={project.image} alt={`${project.title} interface`} width={2880} height={1800} sizes="(max-width: 760px) 100vw, 50vw" />
                    </div>
                  </a>
                  <div className="project-card-body">
                    <div className="project-heading">
                      <p className="project-index">{project.type}</p>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-card-footer">
                      <div className="project-tags">
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      <div className="project-links">
                        {project.caseStudy && <Link className="button button-primary button-sm" href={project.caseStudy}>Case study <ArrowUpRight size={14} /></Link>}
                        <a className="button button-secondary button-sm" href={project.live} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={14} /></a>
                        <a className="text-link" href={project.github} target="_blank" rel="noreferrer">Source <Github size={14} /></a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="experience-band">
        <section id="experience" className="experience-section section-shell">
          <div className="section-intro" data-reveal>
            <p className="eyebrow">Experience</p>
            <h2>Professional work with end-to-end ownership.</h2>
            <p className="section-note">4+ years building production web apps across product and enterprise teams.</p>
          </div>
          <div className="experience-list">
            {experience.map((job) => (
              <article className="experience-item" key={job.company} data-reveal>
                <div className="experience-title">
                  <div>
                    <div className="company-header">
                      <h3>{job.company}</h3>
                      {job.current && <span className="current-badge">Current Role</span>}
                    </div>
                    <p className="experience-role">{job.role} <span>/</span> {job.scope}</p>
                  </div>
                  <time>{job.period}</time>
                </div>
                <div className="experience-tags">
                  {job.tags.map((t) => <span key={t} className="experience-tag">{t}</span>)}
                </div>
                <ul>
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        </div>

        <section id="tools" className="tools-section section-shell">
          <div className="section-intro-row" data-reveal>
            <div>
              <p className="eyebrow">More tools</p>
              <h2>Small products, useful by design.</h2>
            </div>
            <p>Focused browser tools and developer utilities built to solve specific workflow friction with clean interfaces.</p>
          </div>
          <div className="tools-grid">
            {tools.map((tool) => (
              <article className="tool-row" key={tool.title} data-reveal>
                <div>
                  <p className="project-index">{tool.type}</p>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                </div>
                <div className="tool-links">
                  <a className="text-link" href={tool.live} target="_blank" rel="noreferrer">Live <ArrowUpRight size={14} /></a>
                  <a className="text-link" href={tool.github} target="_blank" rel="noreferrer">Code <Github size={14} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section section-shell">
          <div data-reveal>
            <p className="eyebrow">About &amp; skills</p>
            <h2>Clear interfaces, reliable delivery, and code teams can maintain.</h2>
          </div>
          <div className="about-content" data-reveal>
            <p>I work across the interface, API, and database, shipping features end to end: approval workflows, Stripe billing, secure authentication, and LLM features with the Gemini API.</p>
            <p>Based in Hyderabad, India. I am interested in full-time roles in Hyderabad or with remote teams.</p>
            <div className="capabilities">
              {capabilities.map((capability) => (
                <div key={capability.label}>
                  <strong>{capability.label}</strong>
                  <div className="capability-tags">
                    {capability.items.map((item) => (
                      <span key={item} className="capability-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <svg className="contact-motif" viewBox="0 0 200 300" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <rect x="0.5" y="0.5" width="199" height="299" />
              <line x1="100" y1="0" x2="100" y2="300" />
              <line x1="0" y1="100" x2="200" y2="100" />
              <line x1="0" y1="200" x2="200" y2="200" />
              <path d="M0 0 A100 100 0 0 0 100 100" />
              <path d="M200 200 A100 100 0 0 0 100 300" />
              <clipPath id="motif-hatch"><rect x="100" y="100" width="100" height="100" /></clipPath>
              <g clipPath="url(#motif-hatch)">
                {Array.from({ length: 21 }, (_, i) => <line key={`h${i}`} x1={i * 10} y1="200" x2={100 + i * 10} y2="100" />)}
              </g>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={`v${i}`} x1={8 + i * 12} y1="200" x2={8 + i * 12} y2="300" />)}
            </g>
            <g fill="currentColor">
              {Array.from({ length: 36 }, (_, i) => <circle key={`d${i}`} cx={112 + (i % 6) * 15} cy={12 + Math.floor(i / 6) * 15} r="1.2" />)}
            </g>
          </svg>
          <div className="section-shell contact-inner" data-reveal>
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Let&apos;s talk about the work your team is building.</h2>
              <p>Open to full-time engineering opportunities in Hyderabad and remote teams worldwide.</p>
            </div>
            <div className="contact-actions">
              <div className="contact-email-row">
                <a className="contact-email" href="mailto:balavardhanpula@gmail.com">
                  balavardhanpula@gmail.com <Mail size={18} aria-hidden="true" />
                </a>
                <CopyEmailButton />
              </div>
              <div className="contact-links">
                <a href="/Bala_Vardhan_Resume.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a>
                <a href="https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/" target="_blank" rel="noreferrer">LinkedIn <Linkedin size={15} /></a>
                <a href="https://github.com/balavardhanpula" target="_blank" rel="noreferrer">GitHub <Github size={15} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
