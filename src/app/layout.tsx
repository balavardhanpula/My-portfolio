import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist, Host_Grotesk, JetBrains_Mono, Martian_Mono, Newsreader } from "next/font/google";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import Header from "./components/Header";
import SmoothScroll from "./components/SmoothScroll";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  variable: "--font-martian",
  display: "swap",
});

const siteUrl = "https://balavardhan.dev";

export const viewport: Viewport = {
  themeColor: "#ffc61a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: "Bala Vardhan Pula | Full-Stack Developer | React | Node.js | LLM/RAG",
  description:
    "Full-stack developer with 4+ years of experience building production web apps with React, Next.js, Node.js, and TypeScript, including Stripe billing, secure authentication, and LLM features with the Gemini API.",
  keywords: [
    "Bala Vardhan Pula",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "LLM",
    "RAG",
    "Hyderabad",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Bala Vardhan Pula",
    title: "Bala Vardhan Pula | Full-Stack Developer | React | Node.js | LLM/RAG",
    description:
      "Full-stack developer with 4+ years of experience building production web apps with React, Next.js, Node.js, and TypeScript, including Stripe billing, secure authentication, and LLM features with the Gemini API.",
    images: [{ url: "/og-editorial.png", width: 1730, height: 909, alt: "Bala Vardhan, Full-stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bala Vardhan Pula | Full-Stack Developer | React | Node.js | LLM/RAG",
    description:
      "Full-stack developer with 4+ years of experience building production web apps with React, Next.js, Node.js, and TypeScript, including Stripe billing, secure authentication, and LLM features with the Gemini API.",
    images: ["/og-editorial.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const year = new Date().getFullYear();

  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable} ${jetbrainsMono.variable} ${hostGrotesk.variable} ${martianMono.variable}`}>
      <body className="antialiased">
        <Link className="skip-link" href="/#projects">Skip to projects</Link>
        <SmoothScroll>
          <Header />
          {children}
          <footer className="site-footer">
            <div className="section-shell footer-inner">
              <div>
                <Link href="/#home" className="footer-name">Bala Vardhan Pula</Link>
                <p>Full-Stack Developer, Hyderabad</p>
              </div>
              <p className="footer-note">© {year}</p>
              <div className="footer-links">
                <a href="mailto:balavardhanpula@gmail.com" aria-label="Email">
                  <Mail size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href="https://github.com/balavardhanpula"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={17} />
                </a>
              </div>
            </div>
          </footer>
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Bala Vardhan Pula",
              jobTitle: "Full-Stack Developer",
              email: "mailto:balavardhanpula@gmail.com",
              url: siteUrl,
              address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
              sameAs: [
                "https://github.com/balavardhanpula",
                "https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
