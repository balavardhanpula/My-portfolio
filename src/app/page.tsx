import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import FitDemo from "./components/FitDemo";
import ProjectPanels from "./components/ProjectPanels";

const github = "https://github.com/balavardhanpula";

type ProjectLink = { label: string; href: string };

const jobs = [
  {
    company: "HR Geckos",
    role: "Full-stack developer, remote",
    period: "October 2024 to now",
    summary: "I build a multi-tenant platform where companies draft policies, get them approved and collect signatures from their staff.",
    points: [
      { title: "Approvals", text: "Version comparison, PDF generation, role-based access and an audit trail." },
      { title: "Payments", text: "Stripe subscriptions, invoices and refunds, with verified webhooks and locking so invoice numbers are never duplicated." },
      { title: "Background email", text: "A worker with locking, retries and recovery for jobs that stall." },
    ],
  },
  {
    company: "Tata Consultancy Services",
    role: "Full-stack developer",
    period: "December 2021 to June 2024",
    summary: "I built reusable React and Next.js interfaces and dashboards on top of REST APIs.",
    points: [
      { title: "Shared state", text: "Complex application state in Redux and custom hooks." },
      { title: "Faster pages", text: "Code splitting, lazy loading, memoization and caching." },
    ],
  },
];

const skills = [
  { label: "Frontend", items: "React, Next.js, TypeScript, JavaScript, Redux, Tailwind CSS" },
  { label: "Backend", items: "Node.js, Express, REST APIs, OAuth, JWT, RBAC, webhooks, Socket.io" },
  { label: "Data and cloud", items: "MySQL, PostgreSQL, Supabase, MongoDB, Redis, AWS (S3, ECR, ECS), Docker, Git" },
  { label: "AI", items: "Gemini API, embeddings, RAG, vector search, prompt engineering, structured JSON" },
  { label: "Payments", items: "Stripe, Razorpay" },
  { label: "Education", items: "B.Tech, Electronics and Communication Engineering, Lakireddy Bali Reddy College of Engineering, 2020" },
];

const tools = [
  { title: "JWT Inspector", description: "Decode and validate tokens.", live: "https://jwt.balavardhan.dev/", source: `${github}/jwt-inspector` },
  { title: "Regex Lab", description: "Test patterns with live matches.", live: "https://regex.balavardhan.dev/", source: `${github}/regex-lab` },
  { title: "Diff Pro", description: "Compare and merge text or files.", live: "https://diff.balavardhan.dev/", source: `${github}/Diff-Pro` },
];

function Project({ id, title, summary, challenge, stack, links, children }: {
  id: string;
  title: string;
  summary: string;
  challenge: string;
  stack: string;
  links: ProjectLink[];
  children: ReactNode;
}) {
  return (
    <article className="project" id={id} data-project={id}>
      <div className="stage">{children}</div>
      <div className="project-text">
        <div>
          <h3>{title}</h3>
          <p>{summary}</p>
          <div className="text-links">
            {links.map(({ label, href }) => href.startsWith("/")
              ? <Link key={href} href={href} aria-label={`${title}: ${label}`}>{label}</Link>
              : <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={`${title}: ${label}`}>{label}</a>)}
          </div>
        </div>
        <p className="muted">{challenge}</p>
        <p className="muted">{stack}</p>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="home shell" id="home">
      <div className="opening">
        <div className="intro">
          <h1>Bala Vardhan Pula <span>Full-stack developer</span></h1>
          <div>
            <p>
              I have more than four years of experience building production web apps with React, Next.js, Node.js and TypeScript. I work at <strong>HR Geckos</strong> on
              policy approvals, e‑signatures and Stripe billing. Before that I was at <strong>Tata Consultancy Services</strong>.
            </p>
            <div className="text-links">
              <a href="/Bala_Vardhan_Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
              <a href="mailto:balavardhanpula@gmail.com">Email me</a>
              <span className="muted">Open to full-time roles</span>
            </div>
          </div>
        </div>
        <ProjectPanels />
      </div>

      <section className="section" id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div className="jobs">
          {jobs.map(({ company, role, period, summary, points }) => (
            <article className="job" key={company}>
              <div>
                <h3>{company}</h3>
                <p className="muted">{role}<br />{period}</p>
              </div>
              <div>
                <p className="job-summary">{summary}</p>
                <ul>{points.map(({ title, text }) => <li key={title}><strong>{title}</strong><p className="muted">{text}</p></li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Work</h2>
        <Project
          id="vkart"
          title="VKart"
          summary="An online store with a shopping assistant. I designed and built all of it."
          challenge="People can ask for “a gaming phone under 40,000 with a big battery”. The assistant searches the catalogue by meaning and explains its pick. If the model is slow or down, keyword search answers instead."
          stack="React, Node.js, MongoDB Atlas, Gemini, Redis, Razorpay, Docker, AWS"
          links={[
            { label: "Case study", href: "/projects/vkart" },
            { label: "Live store", href: "https://vkart.balavardhan.dev/" },
            { label: "Code", href: `${github}/vkart` },
          ]}
        >
          <Image className="window vkart-catalogue" src="/img/vkart-catalogue.webp" alt="VKart’s mobile phone listing with filters" width={2880} height={1800} sizes="(max-width: 860px) 1px, 1000px" />
          <Image className="window vkart-assistant" src="/img/vkart-assistant.webp" alt="VKart’s assistant explaining why it picked a phone" width={954} height={1554} sizes="(max-width: 860px) 1px, 330px" />
          <Image className="window vkart-phone" src="/img/vkart-phone-catalogue.webp" alt="VKart’s listing on a phone" width={1170} height={2532} sizes="(max-width: 860px) 45vw, 1px" />
          <Image className="window vkart-phone" src="/img/vkart-phone-product.webp" alt="A VKart product page on a phone" width={1170} height={2532} sizes="(max-width: 860px) 45vw, 1px" />
        </Project>
        <Project
          id="image-magic-pro"
          title="Image Magic Pro"
          summary="A photo editor that runs entirely in the browser, so files are never uploaded."
          challenge="Application forms often want a photo under 50 KB. The app searches for the highest quality that fits the limit. The slider above runs the same kind of search on a sample picture, in your browser."
          stack="Next.js, TypeScript, Canvas API, WebAssembly, pdf-lib"
          links={[
            { label: "Case study", href: "/projects/image-magic-pro" },
            { label: "Open the app", href: "https://img.balavardhan.dev/" },
            { label: "Code", href: `${github}/image-magic-pro` },
          ]}
        >
          <FitDemo />
        </Project>
        <Project
          id="ping-pro"
          title="Ping Pro"
          summary="A network check-up for speed, privacy, DNS and IPv6."
          challenge="There is no backend, so there is nowhere to save a report. When someone shares their results, the whole report travels inside the link."
          stack="React, TypeScript, Vite, WebRTC, PWA"
          links={[
            { label: "Run a check", href: "https://ping.balavardhan.dev/" },
            { label: "Code", href: `${github}/myip-pro` },
          ]}
        >
          <Image className="window ping-window" src="/img/ping-pro.webp" alt="Ping Pro showing a network address, a globe and connection scores" width={2880} height={1800} sizes="(max-width: 860px) 165vw, 1060px" />
        </Project>
      </section>

      <section className="section skills" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        <dl>{skills.map(({ label, items }) => <div key={label}><dt>{label}</dt><dd>{items}</dd></div>)}</dl>
        <h2>Small tools</h2>
        <ul>
          {tools.map(({ title, description, live, source }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p className="muted">{description}</p>
              <div className="text-links">
                <a href={live} target="_blank" rel="noreferrer" aria-label={`${title}: Open`}>Open</a>
                <a href={source} target="_blank" rel="noreferrer" aria-label={`${title}: Code`}>Code</a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
