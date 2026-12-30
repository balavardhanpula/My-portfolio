import "./globals.css";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Mona_Sans } from "next/font/google";
import Link from "next/link";
import Header from "./components/Header";
import SiteFooter from "./components/SiteFooter";
import SmoothScroll from "./components/SmoothScroll";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

const siteUrl = "https://balavardhan.dev";

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
  return (
    <html lang="en" className={`${monaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <Link className="skip-link" href="/#projects">Skip to projects</Link>
        <SmoothScroll>
          <Header />
          {children}
          <SiteFooter />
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
