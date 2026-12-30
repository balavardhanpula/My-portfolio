"use client";

import { useState } from "react";

const email = "balavardhanpula@gmail.com";

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button className="copy-email" type="button" onClick={copyEmail}>
      {copied ? "Copied" : "Copy address"}
      <span className="sr-only" role="status" aria-live="polite">{copied ? "Email address copied" : ""}</span>
    </button>
  );
}
