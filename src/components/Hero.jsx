import heroImg from "../assets/Screenshot_20250718-224436.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-img">
        <div className="lanyard">
          <div className="lanyard-strap" aria-hidden="true">
            <span>JADEETAD · JADEETAD · JADEETAD · JADEETAD</span>
          </div>
          <div className="lanyard-clip" aria-hidden="true">
            <span className="clip-ring" />
            <span className="clip-hook" />
          </div>
          <div className="badge">
            <span className="badge-slot" aria-hidden="true" />
            <div className="badge-photo">
              <img src={heroImg} alt="Oghenekevwe Jade Etaduovie" />
            </div>
            <div className="badge-info">
              <strong>Jade Etaduovie</strong>
              <span>Software Developer</span>
              <span className="badge-id">ID / JE-01</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-text">
        <span className="eyebrow">{"// Portfolio — 2026"}</span>
        <h1>Oghenekevwe Jade Etaduovie</h1>
        <h3>Full-Stack Software Developer · AI/ML · UI/UX Design</h3>
        <div className="contact-line">
          <a href="mailto:jadeetad@jadeetad.com">jadeetad@jadeetad.com</a>
          <span className="sep">/</span>
          <span>08028739017</span>
          <span className="sep">/</span>
          <a href="https://github.com/jadeetad" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span className="sep">/</span>
          <a
            href="https://www.linkedin.com/in/kevwe-etaduovie-499003457?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <p className="hero-about">
          <strong>Full-stack software developer</strong> building with React, Next.js and Flutter,
          with <strong>AI/ML training</strong> from my Advanced Diploma in Software Engineering
          (Java, AI/ML) at APTECH. I build AI-powered products with the Claude and Gemini APIs
          and a Random Forest classifier, and pair them with clean, people-centered design.
          Currently deepening my skills through the AWS Certified AI Practitioner course.
        </p>

        <div className="buttons">
          <a href="#projects" className="btn btn-solid">
            Explore My Work
          </a>
          <a href="/Oghenekevwe_Jade_Etaduovie_CV.pdf"
            className="btn btn-ghost"
            download="Oghenekevwe_Jade_Etaduovie_CV.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
