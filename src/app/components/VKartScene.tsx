"use client";

import Image from "next/image";
import Link from "next/link";
import { type FocusEvent, useEffect, useRef } from "react";

const resume = "/Bala_Vardhan_Resume.pdf";
const email = "balavardhanpula@gmail.com";

/** Scroll positions, from 0 to 1, where the stack has finished opening and where the last layer arrives. */
const OPENED = 0.2;
const STEP = 0.2;
const STEP_COUNT = 4;
const SLIDE_START = 0.72;

const checks = [
  ["Rate limit", "too many requests stop here"],
  ["CSRF check", "forged forms stop here"],
  ["Session cookie", "JWT, Google Sign-In, 2FA"],
  ["Role check", "customer or admin"],
  ["Handler", "Node.js and Express"],
];

/** Products named in the store's own assistant screenshot, placed around the question. */
const question = { x: 430, y: 300 };
const matches = [
  { x: 500, y: 215, name: "OnePlus Nord CE6" },
  { x: 585, y: 330, name: "vivo T5x 5G" },
  { x: 360, y: 205, name: "vivo T5 5G" },
  { x: 330, y: 395, name: "OPPO A6 Pro 5G" },
];

/** A fixed seed keeps the server and browser drawing the same points. */
const otherProducts = (() => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 170 }, () => ({
    x: Math.round(random() * 960),
    y: Math.round(random() * 600),
    r: 3 + Math.floor(random() * 5),
    opacity: Math.round((0.2 + random() * 0.35) * 100) / 100,
  })).filter(({ x, y }) => Math.hypot(x - question.x, y - question.y) > 190);
})();

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (value: number) => value * value * (3 - 2 * value);

/** The opening screen. Scrolling lifts VKart apart into its interface, API, search and data layers. */
export default function VKartScene() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const find = (selector: string) => section.querySelector<HTMLElement>(selector)!;
    const hero = find(".hero");
    const tower = find(".tower");
    const shadow = find(".tower-shadow");
    const plates = [...section.querySelectorAll<HTMLElement>(".plate")].reverse();
    const steps = [...section.querySelectorAll<HTMLElement>(".step")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    let target = 0;
    let shown = -1;
    let frame = 0;

    const paint = (progress: number) => {
      const phone = window.innerWidth <= 820;
      const width = tower.offsetWidth;
      const open = ease(clamp((progress - 0.06) / 0.16));
      const along = clamp((progress - OPENED) / STEP, 0, STEP_COUNT - 0.001);
      const index = Math.floor(along);
      const slide = index < STEP_COUNT - 1 ? ease(clamp((along - index - SLIDE_START) / (1 - SLIDE_START))) : 0;
      const position = index + (reduced.matches ? Math.round(slide) : slide);
      const gap = mix(width * 0.035, width * (phone ? 0.3 : 0.27), open);

      const heroOpacity = 1 - clamp(progress / 0.09);
      hero.style.opacity = String(heroOpacity);
      hero.style.transform = reduced.matches ? "" : `translateY(${-progress * 900}px)`;
      hero.style.pointerEvents = heroOpacity > 0.5 ? "" : "none";

      tower.style.transform = [
        `translateY(${-window.innerHeight * (phone ? 0.13 : 0.1) * open}px)`,
        `scale(${mix(1, phone ? 0.62 : 0.8, open)})`,
        `rotateX(${mix(57, 54, open) + tilt.y * 3}deg)`,
        `rotateZ(${mix(-32, -40, open) + tilt.x * 5 + (reduced.matches ? 0 : progress * 10)}deg)`,
        `translateZ(${(position - 1.5) * gap * open}px)`,
      ].join(" ");
      shadow.style.transform = `translateZ(${-1.5 * gap - width * 0.09}px)`;

      plates.forEach((plate, i) => {
        const depth = i - position;
        const lift = depth < 0 ? -depth * width * 0.16 * open : 0;
        plate.style.transform = `translateZ(${(1.5 - i) * gap + lift}px)`;
        plate.style.opacity = String(mix(1, depth < -0.02 ? Math.max(0.07, 1 + depth * 1.4) : 1, open));
        plate.style.setProperty("--dim", String(depth > 0 ? Math.min(0.82, depth * 0.62) * open : 0));
        if (i > 0) plate.style.setProperty("--detail", String(clamp(open * 2.5 - 0.2)));
      });

      steps.forEach((step, i) => {
        const opacity = clamp(1 - Math.abs(i - position) * 2.6) * clamp((progress - 0.1) / 0.05);
        step.style.opacity = String(opacity);
        step.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
        step.style.transform = `translateY(${(i - position) * 70}px)`;
      });
    };

    const tick = () => {
      frame = 0;
      const jump = shown < 0 || reduced.matches || Math.abs(target - shown) < 0.0004;
      shown = jump ? target : mix(shown, target, 0.14);
      tilt.x = mix(tilt.x, pointer.x, 0.07);
      tilt.y = mix(tilt.y, pointer.y, 0.07);
      paint(shown);
      const settled = shown === target && Math.abs(tilt.x - pointer.x) + Math.abs(tilt.y - pointer.y) < 0.002;
      if (!settled) request();
    };
    const request = () => { frame ||= requestAnimationFrame(tick); };

    const measure = () => {
      const next = clamp(-section.getBoundingClientRect().top / (section.offsetHeight - window.innerHeight));
      if (next === target && shown >= 0) return;
      target = next;
      request();
    };
    const resize = () => { shown = -1; measure(); };
    const point = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduced.matches || target >= 1) return;
      pointer.x = event.clientX / window.innerWidth - 0.5;
      pointer.y = 0.5 - event.clientY / window.innerHeight;
      request();
    };

    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", point, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", point);
    };
  }, []);

  /** Keyboard focus can land on a link whose layer is not showing, so scroll that layer into view. */
  const reveal = (event: FocusEvent<HTMLElement>, progress: number) => {
    const section = sectionRef.current;
    if (!section || Number(getComputedStyle(event.currentTarget).opacity) > 0.5) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progress * (section.offsetHeight - window.innerHeight) });
  };

  return (
    <section ref={sectionRef} id="home" className="scene" aria-label="Introduction and VKart">
      <span id="projects" className="scene-anchor" />
      <div className="scene-pin">
        <div className="hero home-shell" onFocus={(event) => reveal(event, 0)}>
          <h1>Bala Vardhan Pula</h1>
          <div className="hero-intro">
            <p className="hero-role">Full-stack developer, 4+ years</p>
            <p>React, Next.js, Node.js and TypeScript. I build at HR Geckos, and I built this store down to the database. Scroll to open it up.</p>
            <div className="pill-row">
              <a className="pill pill-solid" href={resume} target="_blank" rel="noreferrer">Resume</a>
              <a className="pill" href={`mailto:${email}`}>Email me</a>
            </div>
          </div>
        </div>

        <div className="stage" aria-hidden="true">
          <div className="tower">
            <div className="tower-shadow" />
            <div className="plate plate-data">
              <div><strong>MongoDB</strong><p>Products, orders, reviews</p><i /><i /><i /><i /><i /><i /></div>
              <div><strong>Redis</strong><p>Cached reads</p></div>
              <div><strong>S3, ECS</strong><p>Images and containers</p></div>
            </div>
            <div className="plate plate-search">
              <svg viewBox="0 0 960 600">
                {otherProducts.map((point, i) => <circle key={i} cx={point.x} cy={point.y} r={point.r} opacity={point.opacity} />)}
                <circle className="near" cx={question.x} cy={question.y} r="185" />
                {matches.map(({ x, y, name }) => {
                  const left = x < question.x;
                  return (
                    <g key={name}>
                      <path d={`M${question.x} ${question.y}L${x} ${y}`} />
                      <circle cx={x} cy={y} r="14" />
                      <text x={x + (left ? -22 : 22)} y={y + 9} textAnchor={left ? "end" : "start"}>{name}</text>
                    </g>
                  );
                })}
                <circle className="question" cx={question.x} cy={question.y} r="25" />
                <text className="asked" x="48" y="560">Gaming phone under ₹40,000 with a big battery</text>
              </svg>
            </div>
            <div className="plate plate-api">
              <ol>{checks.map(([name, detail]) => <li key={name}>{name} <span>{detail}</span></li>)}</ol>
            </div>
            <div className="plate plate-interface">
              <Image src="/img/vkart-ai.webp" width={1389} height={868} alt="" sizes="(max-width: 820px) 118vw, 55vw" preload />
            </div>
          </div>
        </div>

        <div className="steps">
          <div className="step">
            <h2>VKart</h2>
            <p>An online store I designed and built end to end. React on top, with search that understands plain language, live order alerts and an admin console.</p>
          </div>
          <div className="step">
            <h3>The API</h3>
            <p>Requests pass checks like these before they reach a handler. Razorpay payments are verified here too.</p>
            <p className="step-stack">Node.js, Express, Socket.io</p>
          </div>
          <div className="step">
            <h3>AI search</h3>
            <p>A question becomes a point in space, and the nearest products become the answer. If the model is slow or down, keyword search takes over.</p>
            <p className="step-stack">Gemini embeddings, Atlas vector search</p>
          </div>
          <div className="step" onFocus={(event) => reveal(event, 0.95)}>
            <h3>The data</h3>
            <p>MongoDB keeps the store, Redis keeps it quick, and it ships in Docker on AWS.</p>
            <div className="plain-links">
              <a href="https://vkart.balavardhan.dev/" target="_blank" rel="noreferrer">Open the store</a>
              <Link href="/projects/vkart">Case study</Link>
              <a href="https://github.com/balavardhanpula/vkart" target="_blank" rel="noreferrer" aria-label="VKart source">Source</a>
            </div>
          </div>
        </div>
      </div>
      {/* Without scripts the layers cannot open, so show their text one after another instead. */}
      <noscript><style>{".scene{height:auto!important}.scene-pin{position:relative!important;height:auto!important;padding-bottom:60px}.hero{position:relative!important;min-height:100vh}.stage{height:100vh}.steps{position:relative!important;top:0!important}.step{position:static!important;opacity:1!important;margin-top:40px}"}</style></noscript>
    </section>
  );
}
