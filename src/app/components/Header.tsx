"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const resume = "/Bala_Vardhan_Resume.pdf";
const role = "Full-stack developer";

const projects = [
  { id: "vkart", title: "VKart", summary: "AI shopping store", image: "/img/vkart-catalogue.webp" },
  { id: "image-magic-pro", title: "Image Magic Pro", summary: "Private photo editor", image: "/img/image-magic-pro.webp" },
  { id: "ping-pro", title: "Ping Pro", summary: "Network check-up", image: "/img/ping-pro.webp" },
];

const navigation = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** What the bar can say beside the name, in the order it appears on the page. */
const places = [
  { id: "experience", label: "Experience" },
  ...projects.map(({ id, title }) => ({ id, label: title })),
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

function ProjectThumbs({ onSelect }: { onSelect: () => void }) {
  return projects.map(({ id, title, summary, image }) => (
    <Link href={`/#${id}`} key={id} data-project={id} onClick={onSelect}>
      <span className="thumb"><Image src={image} alt="" width={260} height={163} sizes="260px" /></span>
      <strong>{title}</strong>
      <span className="thumb-summary">{summary}</span>
    </Link>
  ));
}

export default function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [scrolledTo, setScrolledTo] = useState("");
  const [marker, setMarker] = useState<CSSProperties>({ width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const project = projects.find(({ id }) => id === (home ? scrolledTo : pathname.split("/").pop()));
  const current = project ? "projects" : home ? scrolledTo : "";
  const here = home || project ? project?.id ?? scrolledTo : "";

  useEffect(() => {
    if (!home) return;
    const update = () => {
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
      const reached = places.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top < window.innerHeight * 0.45;
      });
      setScrolledTo(atEnd ? "contact" : reached.at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  // The underline slides to whichever link is current.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>(`[data-section="${current}"]`);
      const box = link?.getBoundingClientRect();
      setMarker(box?.width ? { width: box.width, transform: `translateX(${box.left - nav.getBoundingClientRect().left}px)` } : { width: 0 });
    };
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [current]);

  useEffect(() => {
    if (!workOpen) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setWorkOpen(false);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [workOpen]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const covered = document.querySelectorAll<HTMLElement>("main, footer, .skip-link");
    covered.forEach((element) => element.setAttribute("inert", ""));
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus({ preventScroll: true });
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const closeWhenWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", handleKeyDown);
    wide.addEventListener("change", closeWhenWide);
    sheetRef.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      covered.forEach((element) => element.removeAttribute("inert"));
      document.removeEventListener("keydown", handleKeyDown);
      wide.removeEventListener("change", closeWhenWide);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setWorkOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link className="brand" href="/#home" onClick={close}>
          <span className="mark" aria-hidden="true">
            {projects.map(({ id }) => <i key={id} data-project={id} className={id === project?.id ? "is-on" : undefined} />)}
          </span>
          Bala Vardhan Pula
        </Link>
        <span className="here" aria-hidden="true">
          <span className={here ? undefined : "is-on"}>{role}</span>
          {places.map(({ id, label }) => <span key={id} className={id === here ? "is-on" : undefined}>{label}</span>)}
        </span>

        <nav className="desktop-nav" aria-label="Main" ref={navRef}>
          <i className="nav-marker" style={marker} aria-hidden="true" />
          {navigation.map(({ id, label }) => {
            const link = <Link href={`/#${id}`} data-section={id} aria-current={current === id ? "location" : undefined} onClick={close}>{label}</Link>;
            if (id !== "projects") return <div key={id}>{link}</div>;
            return (
              <div
                key={id}
                onPointerEnter={(event) => event.pointerType === "mouse" && setWorkOpen(true)}
                onPointerLeave={() => setWorkOpen(false)}
                onFocus={(event) => event.target.matches(":focus-visible") && setWorkOpen(true)}
                onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setWorkOpen(false)}
              >
                {link}
                <div className={`work-menu${workOpen ? " is-open" : ""}`}><ProjectThumbs onSelect={close} /></div>
              </div>
            );
          })}
          <a className="resume-link" href={resume} target="_blank" rel="noreferrer">Resume</a>
        </nav>
        <button ref={toggleRef} type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-sheet" onClick={() => setOpen((value) => !value)}>{open ? "Close" : "Menu"}</button>
      </div>

      <div ref={sheetRef} id="menu-sheet" className={`menu-sheet${open ? " is-open" : ""}`}>
        <nav aria-label="Phone menu">
          {navigation.map(({ id, label }) => <Link className="sheet-link" href={`/#${id}`} key={id} aria-current={current === id ? "location" : undefined} onClick={close}>{label}</Link>)}
          <div className="sheet-projects"><ProjectThumbs onSelect={close} /></div>
          <div className="text-links">
            <a href={resume} target="_blank" rel="noreferrer">Resume</a>
            <a href="mailto:balavardhanpula@gmail.com">Email me</a>
            <a href="https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
