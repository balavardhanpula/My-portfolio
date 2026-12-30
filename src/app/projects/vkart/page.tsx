import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

export const metadata = {
  title: "VKart case study | Bala Vardhan",
  description: "An AI shopping assistant and e-commerce platform with RAG search, LLM features, Razorpay payments, real-time order alerts, and an RBAC admin console.",
};

const screenshots = [
  { src: "/img/vkart.webp", label: "Storefront", alt: "VKart storefront and product catalogue" },
  { src: "/img/vkart-ai.webp", label: "AI assistant", alt: "VKart AI shopping assistant" },
  { src: "/img/vkart-products.webp", label: "Products", alt: "VKart product collection page" },
  { src: "/img/vkart-admin.webp", label: "Admin", alt: "VKart admin operations dashboard" },
  { src: "/img/vkart-inventory.webp", label: "Inventory", alt: "VKart inventory management" },
];

export default function VKartCaseStudy() {
  return (
    <main className="case-study" data-project="vkart">
      <div className="section-shell">
        <Link className="back-link" href="/#vkart"><ArrowLeft size={15} /> Back to the home page</Link>
        <header className="case-hero" data-reveal>
          <p className="eyebrow">Case study <span>/</span> AI Shopping Assistant &amp; E-commerce Platform</p>
          <h1>VKart</h1>
          <p className="case-intro">An e-commerce platform with a RAG shopping assistant, LLM-powered product features, verified Razorpay payments, real-time order alerts, and an RBAC admin console.</p>
          <div className="case-actions"><a className="button button-primary" href="https://vkart.balavardhan.dev/" target="_blank" rel="noreferrer">Open live demo <ArrowUpRight size={16} /></a><a className="button button-secondary" href="https://github.com/balavardhanpula/vkart" target="_blank" rel="noreferrer">Frontend code <Github size={15} /></a><a className="text-link" href="https://github.com/balavardhanpula/backend" target="_blank" rel="noreferrer">Backend code <Github size={15} /></a></div>
          <div className="case-meta"><span><strong>Role</strong>Full-stack developer</span><span><strong>Scope</strong>Product, API, data, and integrations</span><span><strong>Stack</strong>React, Node.js, Express, MongoDB (Atlas Vector Search), Gemini API, Redis, Socket.io, Razorpay, AWS</span></div>
        </header>

        <figure className="case-image case-image-large" data-reveal><Image src="/img/vkart.webp" alt="VKart storefront interface" width={2880} height={1800} priority sizes="(max-width: 760px) 100vw, 1200px" /><figcaption>Storefront / product discovery and catalogue experience</figcaption></figure>

        <div className="case-grid">
          <section className="case-section" data-reveal><p className="eyebrow">01 <span>/</span> Overview</p><h2>A connected commerce flow.</h2><p>VKart brings together a RAG shopping assistant and a complete commerce flow: catalog, cart, checkout with verified Razorpay payments, wallet, Redis caching, real-time order alerts, and an RBAC admin console.</p></section>
          <section className="case-section" data-reveal><p className="eyebrow">02 <span>/</span> Contribution</p><h2>From interface to database.</h2><p>I designed and built the application across the interface, API, database, authentication flow, and payment integration. The work is organized around clear product flows so a feature can move from a customer action to an operational response.</p></section>
        </div>

        <section className="case-section case-section-wide" data-reveal><p className="eyebrow">03 <span>/</span> Product flow</p><h2>Three surfaces, one system.</h2><div className="flow-grid"><div><span>01</span><h3>Discover</h3><p>Ask the RAG assistant or search in natural language; queries are converted into validated filters, with LLM review summaries and product comparison verdicts.</p></div><div><span>02</span><h3>Purchase</h3><p>Sign in with cookie-based JWT or Google Sign-In, add to cart, and check out with verified Razorpay payments or the wallet.</p></div><div><span>03</span><h3>Operate</h3><p>Admins manage the catalog and orders from an RBAC admin console, with real-time order alerts.</p></div></div></section>

        <div className="case-grid">
          <section className="case-section" data-reveal><p className="eyebrow">04 <span>/</span> Architecture &amp; Data Flow</p><h2>Decoupled, modular stack.</h2><p>A React frontend talks to a Node.js and Express API backed by MongoDB with Atlas Vector Search, Redis caching, and Socket.io for real-time order alerts. Images are stored on S3, and the app is deployed with Docker on AWS ECR/ECS.</p></section>
          <section className="case-section" data-reveal><p className="eyebrow">05 <span>/</span> Engineering Challenge</p><h2>Grounded, resilient AI answers.</h2><p>The assistant uses Gemini embeddings with Atlas vector search and LLM query rewriting from chat history, and returns grounded JSON answers, with keyword fallback, timeouts, and a circuit breaker.</p></section>
        </div>

        <section className="case-section case-section-wide" data-reveal><p className="eyebrow">06 <span>/</span> Interface details</p><h2>Designed to be explored.</h2><div className="case-gallery">{screenshots.slice(1).map((shot) => <figure className="case-image" key={shot.src}><Image src={shot.src} alt={shot.alt} width={2880} height={1800} sizes="(max-width: 760px) 100vw, 50vw" /><figcaption>{shot.label}</figcaption></figure>)}</div></section>

        <section className="case-section case-section-wide case-next" data-reveal><p className="eyebrow">07 <span>/</span> Security</p><h2>Secure by default.</h2><p>Auth is secured with cookie-based JWT, Google Sign-In, optional TOTP 2FA, CSRF protection, and rate limiting.</p><Link className="text-link" href="/#contact">Discuss the work <ArrowUpRight size={15} /></Link></section>
        <div className="case-footer-link"><Link className="back-link" href="/#vkart"><ArrowLeft size={15} /> Back to the home page</Link></div>
      </div>
    </main>
  );
}
