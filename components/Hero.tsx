import { ArrowRight, Phone, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-content reveal">
        <div className="eyebrow"><span /> Launching Soon</div>
        <h1>
          The Future of <br />
          <span>Technology</span> Starts Here
        </h1>
        <p>
          We&apos;re building a modern digital experience to showcase premium computers,
          enterprise IT solutions, networking, CCTV, custom-built systems, and
          professional technology services.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            <Sparkles size={17} /> Contact Us <ArrowRight size={17} />
          </a>
          <a className="btn btn-secondary" href="tel:+94777122207">
            <Phone size={16} /> Call Now
          </a>
        </div>
      </div>
      <div className="hero-line" aria-hidden="true" />
    </section>
  );
}
