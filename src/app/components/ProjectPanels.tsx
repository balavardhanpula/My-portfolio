"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";

const panels = [
  { id: "vkart", title: "VKart", summary: "Store with an AI shopping assistant" },
  { id: "image-magic-pro", title: "Image Magic Pro", summary: "Photo editor that never uploads" },
  { id: "ping-pro", title: "Ping Pro", summary: "Network check-up, no backend" },
];

function Picture({ id }: { id: string }) {
  if (id === "vkart") {
    return (
      <>
        <Image className="panel-behind" src="/img/vkart-product.webp" alt="" width={2880} height={1800} sizes="900px" />
        <Image src="/img/vkart-assistant.webp" alt="VKart’s assistant recommending a phone for a typed question" width={954} height={1554} sizes="384px" preload />
      </>
    );
  }
  if (id === "image-magic-pro") {
    return <Image src="/img/image-magic-pro-canvas.webp" alt="Image Magic Pro comparing a photo before and after compression" width={2456} height={1680} sizes="(max-width: 860px) 520px, 680px" loading="eager" />;
  }
  return <Image src="/img/ping-pro-results.webp" alt="Ping Pro showing connection scores and a globe" width={2500} height={1800} sizes="(max-width: 860px) 600px, 700px" loading="eager" />;
}

/**
 * Side by side, a panel widens on hover or focus (CSS only) and links to its project.
 * Stacked on a phone, one is open at a time: the first tap opens a panel, the next follows the link.
 */
export default function ProjectPanels() {
  const [open, setOpen] = useState(panels[0].id);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (id === open || !window.matchMedia("(max-width: 860px)").matches) return;
    event.preventDefault();
    setOpen(id);
  };

  return (
    <div className="panels">
      {panels.map(({ id, title, summary }) => (
        <a className={`panel${id === open ? " is-open" : ""}`} data-project={id} href={`#${id}`} key={id} onClick={(event) => handleClick(event, id)}>
          <span className="panel-caption">
            <span><strong>{title}</strong>{summary}</span>
            <span className="panel-go">See project</span>
          </span>
          <Picture id={id} />
        </a>
      ))}
    </div>
  );
}
