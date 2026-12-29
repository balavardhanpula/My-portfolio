import Image from "next/image";
import Link from "next/link";
import CopyEmailButton from "./components/CopyEmailButton";
import VKartScene from "./components/VKartScene";

const resume = "/Bala_Vardhan_Resume.pdf";
const email = "balavardhanpula@gmail.com";
const linkedIn = "https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/";
const github = "https://github.com/balavardhanpula";

const products = [
  {
    id: "image-magic-pro",
    title: "Image Magic Pro",
    summary: "Photo studio that never uploads",
    description: "I rebuilt a server app to run fully in the browser. It searches for the highest quality that fits a limit such as 50 KB, and one pipeline drives both preview and download.",
    stack: "Next.js, TypeScript, Canvas API, WebAssembly, pdf-lib",
    image: { src: "/img/image-magic-pro.webp", width: 2880, height: 1800, alt: "Image Magic Pro comparing a photo before and after compression" },
    links: [
      { label: "Case study", href: "/projects/image-magic-pro" },
      { label: "Open the app", href: "https://img.balavardhan.dev/" },
      { label: "Source", href: `${github}/image-magic-pro` },
    ],
  },
  {
    id: "ping-pro",
    title: "Ping Pro",
    summary: "Network check-up with no backend",
    description: "It measures speed under load, WebRTC leaks, DNS speed and IPv6 readiness from the browser. Shared results travel inside the link itself.",
    stack: "React, TypeScript, Vite, WebRTC, PWA",
    image: { src: "/img/ping-pro.webp", width: 2880, height: 1800, alt: "Ping Pro showing connection scores and a globe" },
    links: [
      { label: "Run a check", href: "https://ping.balavardhan.dev/" },
      { label: "Source", href: `${github}/myip-pro` },
    ],
  },
];

const jobs = [
  {
    company: "HR Geckos",
    role: "Full-stack developer, remote",
    period: "October 2024 to now",
    summary: "A multi-tenant platform where companies draft policies, approve them and collect signatures.",
    highlights: [
      "Approval workflow with version diffs, PDF generation, role-based access and an audit trail.",
      "Stripe subscriptions, invoices and refunds, with verified webhooks and locking to prevent duplicate invoice numbers.",
      "A background email worker with locking, retries and recovery for stalled jobs.",
    ],
    stack: "React, Node.js, Express, MySQL, Stripe",
  },
  {
    company: "Tata Consultancy Services",
    role: "Full-stack developer",
    period: "December 2021 to June 2024",
    summary: "Reusable React and Next.js interfaces and dashboards on REST APIs, with complex state in Redux.",
    highlights: ["Faster pages through code splitting, lazy loading, memoization and caching."],
    stack: "React, Next.js, TypeScript, Redux, REST APIs",
  },
];

const skills = [
  { label: "Frontend", items: "React, Next.js, TypeScript, JavaScript, Redux, Tailwind CSS" },
  { label: "Backend", items: "Node.js, Express, REST APIs, JWT, OAuth (Google Sign-In), RBAC, Webhooks, Socket.io" },
  { label: "AI/LLM", items: "Gemini API, Embeddings, RAG, Vector Search (MongoDB Atlas), Prompt Engineering, Structured JSON Outputs" },
  { label: "Data & Cloud", items: "MySQL, PostgreSQL/Supabase, MongoDB, Redis, AWS (S3, ECR, ECS), Docker, Git" },
  { label: "Payments", items: "Stripe, Razorpay" },
];

const tools = [
  { title: "JWT Inspector", description: "Decode and validate tokens.", live: "https://jwt.balavardhan.dev/", source: `${github}/jwt-inspector` },
  { title: "Regex Lab", description: "Test patterns with live matches.", live: "https://regex.balavardhan.dev/", source: `${github}/regex-lab` },
  { title: "Diff Pro", description: "Compare and merge text or files.", live: "https://diff.balavardhan.dev/", source: `${github}/Diff-Pro` },
];

export default function Home() {
  return (
    <main className="home">
      <VKartScene />
      <div className="content home-shell">
        {products.map((product) => (
          <article id={product.id} key={product.id}>
            <div className="product-stage">
              <Image {...product.image} alt={product.image.alt} sizes="(max-width: 820px) 90vw, 84vw" />
            </div>
            <div className="pair">
              <div>
                <h2>{product.title}</h2>
                <p className="muted">{product.summary}</p>
              </div>
              <div>
                <p>{product.description}</p>
                <p className="stack">{product.stack}</p>
                <div className="plain-links">
                  {product.links.map(({ label, href }) => href.startsWith("/")
                    ? <Link key={href} href={href} aria-label={`${product.title}: ${label}`}>{label}</Link>
                    : <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={`${product.title}: ${label}`}>{label}</a>)}
                </div>
              </div>
            </div>
          </article>
        ))}

        <section id="experience" className="ruled" aria-label="Experience">
          {jobs.map((job) => (
            <article className="pair job" key={job.company}>
              <div>
                <h2>{job.company}</h2>
                <p className="muted">{job.role}</p>
                <p className="muted">{job.period}</p>
              </div>
              <div>
                <p>{job.summary}</p>
                <ul>{job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                <p className="stack">{job.stack}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="skills" className="ruled pair" aria-label="Skills and tools">
          <div>
            <h2>Skills</h2>
            <dl className="lines">
              {skills.map(({ label, items }) => <div key={label}><dt>{label}</dt><dd>{items}</dd></div>)}
            </dl>
          </div>
          <div>
            <h2>Small tools</h2>
            <ul className="lines">
              {tools.map((tool) => (
                <li key={tool.title}>
                  <strong>{tool.title}</strong>
                  <p className="muted">{tool.description}</p>
                  <div className="plain-links">
                    <a href={tool.live} target="_blank" rel="noreferrer" aria-label={`${tool.title}: Open`}>Open</a>
                    <a href={tool.source} target="_blank" rel="noreferrer" aria-label={`${tool.title}: Source`}>Source</a>
                  </div>
                </li>
              ))}
            </ul>
            <h2>Education</h2>
            <div className="lines">
              <div>
                <strong>B.Tech, Electronics and Communication Engineering</strong>
                <p className="muted">Lakireddy Bali Reddy College of Engineering, 2020</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="ruled" aria-labelledby="contact-title">
          <h2 id="contact-title">Hiring for a full-stack role?</h2>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          <div className="contact-actions">
            <CopyEmailButton />
            <div className="plain-links">
              <a href={resume} target="_blank" rel="noreferrer">Resume</a>
              <a href={linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
