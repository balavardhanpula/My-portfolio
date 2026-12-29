"use client";

import { useEffect, useState } from "react";

export type IndexItem = { id: string; label: string };

/** Links to the page's sections; the one crossing a line just above mid-screen is marked. */
export default function SectionIndex({ items }: { items: IndexItem[] }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    // Shrinks the observed area to a thin line just above mid-screen, so at most one section matches.
    const observer = new IntersectionObserver((entries) => {
      const hit = entries.find((entry) => entry.isIntersecting);
      if (hit) setCurrent(hit.target.id);
    }, { rootMargin: "-40% 0px -59% 0px" });

    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="section-index" aria-label="On this page">
      {items.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>{label}</a>
      ))}
    </nav>
  );
}
