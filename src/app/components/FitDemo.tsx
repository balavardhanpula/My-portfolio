"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { drawSampleLandscape } from "./sampleLandscape";

type Attempt = { quality: number; fits: boolean };
type Result = { url: string; size: number; quality: number; attempts: Attempt[] };

const lowest = 1;
const highest = 96;
const kilobytes = (blob: Blob) => blob.size / 1024;

const encode = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The browser could not encode the picture"))), "image/jpeg", quality / 100);
  });

/** Binary search for the highest JPEG quality that stays under the limit. Runs entirely in the visitor's browser. */
async function fitUnder(canvas: HTMLCanvasElement, limit: number, cancelled: () => boolean) {
  const attempts: Attempt[] = [];
  let low = lowest;
  let high = highest;
  let best: { blob: Blob; quality: number } | null = null;
  while (low <= high) {
    const quality = Math.floor((low + high) / 2);
    const blob = await encode(canvas, quality);
    if (cancelled()) return null;
    const fits = kilobytes(blob) <= limit;
    attempts.push({ quality, fits });
    if (fits) {
      best = { blob, quality };
      low = quality + 1;
    } else {
      high = quality - 1;
    }
  }
  return best && { ...best, attempts };
}

export default function FitDemo() {
  const [limit, setLimit] = useState(50);
  const [ready, setReady] = useState(false);
  const [originalSize, setOriginalSize] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const prepare = useCallback(async () => {
    const canvas = drawSampleLandscape(1200, 800);
    if (!canvas) return;
    setOriginalSize(kilobytes(await encode(canvas, 98)));
    canvasRef.current = canvas;
    setReady(true);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      prepare().catch(() => setReady(false));
    }, { rootMargin: "600px 0px" });
    observer.observe(root);
    return () => observer.disconnect();
  }, [prepare]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!ready || !canvas) return;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      fitUnder(canvas, limit, () => cancelled)
        .then((found) => {
          if (!found || cancelled) return;
          setResult({ url: URL.createObjectURL(found.blob), size: kilobytes(found.blob), quality: found.quality, attempts: found.attempts });
        })
        .catch(() => undefined);
    }, 60);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [ready, limit]);

  const url = result?.url;
  useEffect(() => {
    if (!url) return;
    return () => URL.revokeObjectURL(url);
  }, [url]);

  return (
    <div className="fit" ref={rootRef}>
      <div className="fit-picture">
        {/* A blob made in the browser, so there is nothing for next/image to optimise. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url ?? "/img/sample-landscape.jpg"} alt="Sample sunset over mountains, compressed to the size you choose" width={1200} height={800} loading="lazy" />
      </div>
      <div className="fit-controls">
        <label htmlFor="size-limit">Keep the photo under {limit} KB</label>
        <output className="fit-size" htmlFor="size-limit">{result ? `${result.size.toFixed(1)} KB` : "\u00a0"}</output>
        <input id="size-limit" type="range" min={15} max={250} value={limit} aria-valuetext={`${limit} kilobytes`} onChange={(event) => setLimit(Number(event.target.value))} />
        <div className="fit-attempts" aria-hidden="true">
          {result?.attempts.map(({ quality, fits }) => (
            <i key={quality} className={quality === result.quality ? "is-best" : fits ? "is-fit" : undefined} style={{ left: `${quality}%` }} />
          ))}
        </div>
        <p>
          {result
            ? `Started at ${Math.round(originalSize)} KB. Tried ${result.attempts.length} quality settings and kept ${result.quality}, the best one that fits.`
            : "Move the slider to choose a size limit."}
        </p>
      </div>
    </div>
  );
}
