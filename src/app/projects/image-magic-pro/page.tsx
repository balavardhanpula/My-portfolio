import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

export const metadata = {
  title: "Image Magic Pro case study | Bala Vardhan",
  description:
    "A private image studio that runs entirely in the browser: exact-size compression, cropping, HEIC and AVIF conversion, redaction, watermarks, screenshot frames, PDFs and passport photo sheets.",
};

const screenshots = [
  { src: "/img/image-magic-pro-frame.webp", label: "Screenshot frame", alt: "A screenshot placed in a browser window on a gradient background" },
  { src: "/img/image-magic-pro-redact.webp", label: "Hide parts", alt: "Blur and solid boxes hiding parts of a screenshot" },
  { src: "/img/image-magic-pro-passport.webp", label: "Passport photo sheet", alt: "Six 35 by 45 mm photos laid out on a 4 by 6 inch print sheet" },
  { src: "/img/image-magic-pro-crop.webp", label: "Crop to a form-photo shape", alt: "Cropping a photo to the 3.5 by 4.5 form-photo shape" },
  { src: "/img/image-magic-pro-watermark.webp", label: "Watermark", alt: "A text watermark in the corner of a landscape photo" },
  { src: "/img/image-magic-pro-privacy.webp", label: "Privacy", alt: "Camera, date and GPS location found in a photo, removed on save" },
];

export default function ImageMagicProCaseStudy() {
  return (
    <main className="case-study" data-project="image-magic-pro">
      <div className="section-shell">
        <Link className="back-link" href="/#image-magic-pro"><ArrowLeft size={15} /> Back to the home page</Link>
        <header className="case-hero" data-reveal>
          <p className="eyebrow">Case study <span>/</span> Private in-browser image studio</p>
          <h1>Image Magic Pro</h1>
          <p className="case-intro">
            Compress, resize, crop and convert images, hide details, add watermarks, frame screenshots, and make PDFs and passport photo sheets. Every step runs in the
            browser, so photos, ID pictures and documents never leave the device.
          </p>
          <div className="case-actions">
            <a className="button button-primary" href="https://img.balavardhan.dev/" target="_blank" rel="noreferrer">Open the app <ArrowUpRight size={16} /></a>
            <a className="button button-secondary" href="https://github.com/balavardhanpula/image-magic-pro" target="_blank" rel="noreferrer">Source code <Github size={15} /></a>
          </div>
          <div className="case-meta">
            <span><strong>Role</strong>Design and development</span>
            <span><strong>Scope</strong>Product, interface, and the image pipeline</span>
            <span><strong>Stack</strong>Next.js, React, TypeScript, Canvas API, WebAssembly (AVIF), pdf-lib, pdf.js, Vitest</span>
          </div>
        </header>

        <figure className="case-image case-image-large" data-reveal>
          <Image src="/img/image-magic-pro.webp" alt="Image Magic Pro comparing an original photo with its compressed version" width={2880} height={1800} priority sizes="(max-width: 760px) 100vw, 1200px" />
          <figcaption>Compress / a before-and-after slider with the size saved shown under the image</figcaption>
        </figure>

        <div className="case-grid">
          <section className="case-section" data-reveal>
            <p className="eyebrow">01 <span>/</span> Overview</p>
            <h2>Everyday image jobs, without an upload.</h2>
            <p>
              Most online image tools upload your files to a server. That is a poor fit for ID photos, signatures and screenshots of personal details. Image Magic Pro
              does the work on the device instead, and covers the jobs people actually come for: a form photo under 50 KB, a signature at an exact size, an iPhone
              photo as JPEG, a PDF of scanned pages, or a sheet of passport photos to print.
            </p>
          </section>
          <section className="case-section" data-reveal>
            <p className="eyebrow">02 <span>/</span> Contribution</p>
            <h2>Rebuilt from a server app.</h2>
            <p>
              The first version resized images on a server with Sharp. I rebuilt it as a browser-only app, wrote the image pipeline and every tool, and designed the
              interface for desktop and phone, including a grouped tool list on desktop and a bottom tab bar with a pull-up settings sheet on phones.
            </p>
          </section>
        </div>

        <section className="case-section case-section-wide" data-reveal>
          <p className="eyebrow">03 <span>/</span> Product flow</p>
          <h2>Add, edit, save.</h2>
          <div className="flow-grid">
            <div><span>01</span><h3>Add</h3><p>Drop, pick or paste images, including iPhone HEIC photos. A PDF opens as one image per page.</p></div>
            <div><span>02</span><h3>Edit</h3><p>Crop to preset shapes, resize, rotate, blur or black out details, add a text or logo watermark, or frame a screenshot. Settings apply to the whole batch, and crops and hidden areas can be adjusted per image.</p></div>
            <div><span>03</span><h3>Save</h3><p>Pick JPEG, PNG, WebP or AVIF and a quality or a target size, then download one file, a ZIP, a PDF, or a print-ready photo sheet.</p></div>
          </div>
        </section>

        <div className="case-grid">
          <section className="case-section" data-reveal>
            <p className="eyebrow">04 <span>/</span> Architecture</p>
            <h2>One pipeline for every tool.</h2>
            <p>
              Each image goes through the same steps: hide the redacted areas, crop, rotate and resize, add the frame, add the watermark, then encode. The preview
              and the download use that same code, so what you see is what you save. Heavier parts (HEIC decoding, the AVIF WebAssembly encoder, pdf.js and
              pdf-lib) load only when a job needs them, which keeps the first load light.
            </p>
          </section>
          <section className="case-section" data-reveal>
            <p className="eyebrow">05 <span>/</span> Engineering challenge</p>
            <h2>Hitting an exact file size.</h2>
            <p>
              Forms often reject files over a limit, such as 50 KB. The app searches for the highest quality that fits; if quality would have to drop too far, it
              shrinks the image slightly instead, because that looks better. When a form needs exact pixel dimensions, it never changes them, and it warns you
              when a target can&apos;t be reached, so you don&apos;t find out at the upload step.
            </p>
          </section>
        </div>

        <figure className="case-image case-image-large" data-reveal>
          <Image src="/img/image-magic-pro-mobile.webp" alt="Image Magic Pro on phones: compressing, cropping and framing a photo" width={2880} height={1800} sizes="(max-width: 760px) 100vw, 1200px" />
          <figcaption>On phones / the picture gets most of the screen; press and hold to compare with the original, tap to zoom</figcaption>
        </figure>

        <section className="case-section case-section-wide" data-reveal>
          <p className="eyebrow">06 <span>/</span> Interface details</p>
          <h2>Tools that show their result.</h2>
          <div className="case-gallery">
            {screenshots.map((shot) => (
              <figure className="case-image" key={shot.src}>
                <Image src={shot.src} alt={shot.alt} width={2880} height={1800} sizes="(max-width: 760px) 100vw, 50vw" />
                <figcaption>{shot.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="case-section case-section-wide case-next" data-reveal>
          <p className="eyebrow">07 <span>/</span> Privacy</p>
          <h2>Private by design.</h2>
          <p>
            Files are never uploaded. The Privacy tool shows what a photo carries, such as camera, date and GPS location, and all of it is removed on save.
            Redaction changes the pixels themselves, and the app recommends a solid box for passwords and ID numbers, because blurred text can sometimes be recovered.
          </p>
          <Link className="text-link" href="/#contact">Discuss the work <ArrowUpRight size={15} /></Link>
        </section>
        <div className="case-footer-link"><Link className="back-link" href="/#image-magic-pro"><ArrowLeft size={15} /> Back to the home page</Link></div>
      </div>
    </main>
  );
}
