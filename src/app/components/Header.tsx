"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Work", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

/** On the home page the name appears once the large one has scrolled away, and the section in view is marked. */
export default function Header() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(false);
  const [current, setCurrent] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!home) return;
    const update = () => {
      const beyondName = window.scrollY > window.innerHeight * 0.35;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const reached = navigation.filter(({ href }) => {
        const section = document.getElementById(href.slice(2));
        return section && section.getBoundingClientRect().top < window.innerHeight * 0.4;
      });
      const inView = atEnd ? navigation[navigation.length - 1] : reached[reached.length - 1] ?? navigation[0];
      setPast(beyondName);
      setCurrent(beyondName ? inView.href : "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const drawer = drawerRef.current;
    const hiddenContent = [document.querySelector("main"), document.querySelector("footer"), document.querySelector(".skip-link")].filter((element): element is HTMLElement => element instanceof HTMLElement);
    hiddenContent.forEach((element) => {
      element.setAttribute("inert", "");
      element.setAttribute("aria-hidden", "true");
    });
    const focusable = drawer?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    focusable?.[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      hiddenContent.forEach((element) => {
        element.removeAttribute("inert");
        element.removeAttribute("aria-hidden");
      });
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const showName = !home || past || open;
  const links = navigation.map((item) => (
    <Link href={item.href} key={item.href} onClick={closeMenu} aria-current={home && current === item.href ? "location" : undefined}>{item.label}</Link>
  ));
  const resumeLink = <a className="resume-link" href="/Bala_Vardhan_Resume.pdf" target="_blank" rel="noreferrer" onClick={closeMenu}>Resume</a>;

  return (
    <header className={`site-header${home ? " is-home" : ""}`}>
      <div className="header-inner home-shell">
        <div className={`brand${showName ? " shows-name" : ""}`}>
          {home && <span aria-hidden={showName}>Hyderabad, India</span>}
          <Link href="/#home" aria-hidden={!showName} tabIndex={showName ? undefined : -1}>Bala Vardhan Pula</Link>
        </div>
        <nav className="desktop-nav" aria-label="Primary navigation">{links}{resumeLink}</nav>
        <button ref={toggleRef} type="button" className="mobile-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((value) => !value)}>{open ? "Close" : "Menu"}</button>
      </div>
      {open && <div ref={drawerRef} id="mobile-navigation" className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu"><nav aria-label="Mobile navigation">{links}{resumeLink}</nav></div>}
    </header>
  );
}
