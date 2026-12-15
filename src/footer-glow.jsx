import './footer-glow.css';

export function FooterGlow({ action }) {
  return (
    <footer className="dh-footer" id="contact" aria-label="Eminelleviz contact and site information">
      <div className="dh-footer-panel">
        <section className="dh-footer-pitch" aria-labelledby="footer-pitch-title">
          <div className="dh-footer-pitch-copy">
            <span className="dh-footer-eyebrow">Eminelleviz · New Delhi, India</span>
            <h2 id="footer-pitch-title">Want to work with me?</h2>
            <p>Tell me what you’re making. We can talk through the edit on a 15-minute call.</p>
          </div>
          <div className="dh-footer-actions">
            {action}
            <a className="dh-footer-secondary" href="#showreel">Watch the showreel <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <div className="dh-footer-grid">
          <div className="dh-footer-brand">
            <a className="dh-footer-wordmark" href="#top" aria-label="Eminelleviz, by Priyanshu Tiwary">Eminelleviz<span>.</span></a>
            <p>By Priyanshu Tiwary<br />Video editor and filmmaker in New Delhi.</p>
          </div>
          <nav className="dh-footer-column" aria-label="Explore the portfolio">
            <h3>Explore</h3>
            <a href="#work">Selected work</a>
            <a href="#services">What I do</a>
            <a href="#about">About me</a>
            <a href="#clients">Client feedback</a>
          </nav>
          <div className="dh-footer-column">
            <h3>Experience</h3>
            <span>5+ years editing</span>
            <span>500+ Fiverr orders</span>
            <span>5-star average rating</span>
          </div>
        </div>

        <div className="dh-footer-base">
          <small>© {new Date().getFullYear()} Eminelleviz</small>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
