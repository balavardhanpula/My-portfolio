import CopyEmailButton from "./CopyEmailButton";

/** Every page ends with the same contact section, in the three project colours. */
export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <section data-project="vkart" aria-labelledby="contact-title">
        <h2 id="contact-title">If you’re hiring for a full‑stack role, I’d like to hear about it.</h2>
        <p>Hyderabad, India. Open to remote.</p>
      </section>
      <div data-project="image-magic-pro">
        <p className="footer-large">balavardhanpula<wbr />@gmail.com</p>
        <div className="text-links">
          <a href="mailto:balavardhanpula@gmail.com">Email me</a>
          <CopyEmailButton />
        </div>
      </div>
      <div data-project="ping-pro">
        <p className="footer-large">Resume, one page</p>
        <div className="text-links">
          <a href="/Bala_Vardhan_Resume.pdf" target="_blank" rel="noreferrer">Resume</a>
          <a href="https://www.linkedin.com/in/bala-vardhan-pula-753b011b9/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/balavardhanpula" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
