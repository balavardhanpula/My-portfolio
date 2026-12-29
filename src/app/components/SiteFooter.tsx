"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Mail } from "lucide-react";

/** The home page ends with its own contact section, so it has no footer. */
export default function SiteFooter({ year }: { year: number }) {
  if (usePathname() === "/") return null;

  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div>
          <Link href="/#home" className="footer-name">Bala Vardhan Pula</Link>
          <p>Full-Stack Developer, Hyderabad</p>
        </div>
        <p className="footer-note">© {year}</p>
        <div className="footer-links">
          <a href="mailto:balavardhanpula@gmail.com" aria-label="Email"><Mail size={17} /></a>
          <a href="https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="https://github.com/balavardhanpula" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
