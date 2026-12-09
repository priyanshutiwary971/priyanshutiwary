import { useEffect, useRef, useState } from 'react';
import { getCalApi } from '@calcom/embed-react';
import { RimButton } from './rim-button.jsx';
import { ReviewWall } from './review-wall.jsx';
import { CtaBanner } from './cta-banner.jsx';
import { GrainGlow } from './grain-glow.jsx';

const calLink = 'priyanshu-kumar-wgwdko/15min';
const calConfig = JSON.stringify({ layout: 'month_view', useSlotsViewOnSmallScreen: 'true' });

function CalEmbedSetup() {
  useEffect(() => {
    let active = true;
    (async () => {
      const cal = await getCalApi({ namespace: '15min' });
      if (active) cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
    })();
    return () => { active = false; };
  }, []);
  return null;
}

function BookingLink({ children, className = '', white = false }) {
  return <RimButton as="a" white={white} className={className} href={`https://cal.com/${calLink}`} target="_blank" rel="noopener noreferrer" data-cal-namespace="15min" data-cal-link={calLink} data-cal-config={calConfig} withArrow>{children}</RimButton>;
}

function ThemeToggle({ paper, onToggle }) {
  return <button className="theme-toggle" type="button" aria-label={paper ? 'Switch to Darkroom palette' : 'Switch to fibre paper palette'} aria-pressed={paper} onClick={onToggle}>{paper ? 'Darkroom' : 'Fibre paper'}</button>;
}

function SiteHeader({ paper, onToggle }) {
  return <header className="site-header" id="top">
    <a className="wordmark" href="#top" aria-label="Eminelleviz home">Eminelleviz</a>
    <nav className="desktop-nav" aria-label="Main navigation">
      <a href="#highlight">Highlight reel</a>
      <a href="#services">Services</a>
      <a href="#about">About</a>
      <a href="#clients">Client feedback</a>
    </nav>
    <div className="header-actions">
      <BookingLink className="header-booking">Book a 15-minute call</BookingLink>
      <ThemeToggle paper={paper} onToggle={onToggle} />
    </div>
    <details className="mobile-menu">
      <summary>Menu</summary>
      <nav aria-label="Main navigation">
        <a href="#highlight">Highlight reel</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#clients">Client feedback</a>
        <a href="#contact">Contact</a>
        <BookingLink className="menu-booking">Book a 15-minute call</BookingLink>
        <ThemeToggle paper={paper} onToggle={onToggle} />
      </nav>
    </details>
  </header>;
}

const videoPlaceholders = Array.from({ length: 8 }, (_, index) => index + 1);

function VideoBrowser() {
  const rail = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const element = rail.current;
    if (!element || paused || hovered || reducedMotion) return undefined;

    let frame;
    let previousTime;
    const move = (time) => {
      if (previousTime !== undefined) {
        element.scrollLeft += Math.min(time - previousTime, 40) * 0.035;
        const copy = element.querySelector('.video-browser-copy');
        const loopPoint = copy ? copy.offsetLeft : 0;
        if (loopPoint > 0 && element.scrollLeft >= loopPoint) element.scrollLeft -= loopPoint;
      }
      previousTime = time;
      frame = window.requestAnimationFrame(move);
    };
    frame = window.requestAnimationFrame(move);
    return () => window.cancelAnimationFrame(frame);
  }, [paused, hovered, reducedMotion]);

  const cards = (copy) => videoPlaceholders.map((number) => (
    <article className="video-placeholder" key={`${copy}-${number}`}>
      <span className="video-placeholder-index">{String(number).padStart(2, '0')}</span>
      <span className="video-placeholder-mark" aria-hidden="true">▶</span>
      <span className="video-placeholder-label">Vimeo video will go here</span>
    </article>
  ));

  return <div className="video-browser" role="region" aria-label="Vertical video previews">
    <div className="video-browser-heading">
      <p>Vertical video</p>
      <button type="button" className="video-motion-toggle" aria-pressed={paused || reducedMotion} onClick={() => setPaused((value) => !value)} disabled={reducedMotion}>
        {reducedMotion ? 'Reduced motion' : paused ? 'Play motion' : 'Pause motion'}
      </button>
    </div>
    <div
      className="video-browser-rail"
      ref={rail}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerDown={() => setHovered(true)}
      onPointerUp={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(false); }}
      tabIndex="0"
      aria-label="Swipe or scroll through placeholders for vertical videos"
    >
      <div className="video-browser-track">
        {cards('first')}
        <div className="video-browser-copy" aria-hidden="true">{cards('second')}</div>
      </div>
    </div>
  </div>;
}

function PortfolioContent({ paper, onToggleTheme }) {
  return <div className="portfolio-content">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell">
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <img className="hero-portrait" src="/priyanshu-profile.jpg" width="640" height="640" alt="" fetchPriority="high" />
          <SiteHeader paper={paper} onToggle={onToggleTheme} />
          <p className="hero-caption">New Delhi, India</p>
          <div className="hero-plate">
            <h1 id="hero-title">Priyanshu Tiwary</h1>
            <p className="hero-description">I edit music videos, rap lyric videos and digital content.</p>
            <div className="hero-actions">
              <BookingLink className="hero-booking">Book a 15-minute call</BookingLink>
              <a className="hero-link" href="#highlight">Watch the reel</a>
            </div>
          </div>
          <VideoBrowser />
        </section>

        <section className="highlight-section section-pad" id="highlight" aria-labelledby="highlight-title">
          <h2 id="highlight-title">My highlight reel</h2>
          <figure className="highlight-video">
            <video controls playsInline preload="none" poster="/priyanshu-profile.jpg" aria-label="Priyanshu Tiwary’s highlight reel">
              <source src="https://github.com/priyanshutiwary971/priyanshutiwary/releases/download/portfolio-media/hero-faststart.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </figure>
        </section>

        <section className="fiverr-record section-pad" id="fiverr" aria-labelledby="fiverr-title">
          <div className="orders-figure">
            <p className="figure">500+</p>
            <h2 id="fiverr-title">Orders on Fiverr</h2>
          </div>
          <dl className="seller-details">
            <div><dt>Average rating</dt><dd>5 stars</dd></div>
            <div><dt>Seller status</dt><dd>Fiverr’s Choice seller</dd></div>
          </dl>
        </section>

        <section className="services-section section-pad" id="services" aria-labelledby="services-title">
          <h2 id="services-title">Editing and filmmaking</h2>
          <dl className="service-list">
            <div className="service-row"><dt>Software</dt><dd>Premiere Pro and After Effects</dd></div>
            <div className="service-row"><dt>Audio</dt><dd>Sound design</dd></div>
            <div className="service-row"><dt>Visuals</dt><dd>Filmmaking and color grading</dd></div>
            <div className="service-row"><dt>Story</dt><dd>Storytelling</dd></div>
            <div className="service-row"><dt>Formats</dt><dd>Short-form and long-form video</dd></div>
            <div className="service-row"><dt>Focus</dt><dd>Music videos and rap lyric videos</dd></div>
          </dl>
        </section>

        <section className="about-section section-pad" id="about" aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div className="about-copy">
            <p>I’m a video editor and filmmaker based in New Delhi. I’ve been editing for more than five years.</p>
          </div>
        </section>

        <ReviewWall />
      </main>

      <footer className="site-footer" aria-label="Eminelleviz contact and site information">
        <CtaBanner
          title="Have a video to edit?"
          text="Tell me about the project. We can go over the edit on a 15-minute call."
          action={<BookingLink className="dh-cta-main">Book a 15-minute call</BookingLink>}
          other="Watch the reel"
          otherHref="#highlight"
          notes={['5+ years editing', '500+ Fiverr orders']}
        />
        <div className="site-footer-meta">
          <a className="wordmark" href="#top">Eminelleviz</a>
          <p>Priyanshu Tiwary, video editor in New Delhi.</p>
          <a href="#contact">Contact</a>
          <span>© {new Date().getFullYear()} Eminelleviz</span>
        </div>
      </footer>
    </div>
    <CalEmbedSetup />
  </div>;
}

export default function App() {
  const [paper, setPaper] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = paper ? 'paper' : 'darkroom'; }, [paper]);
  return <GrainGlow><PortfolioContent paper={paper} onToggleTheme={() => setPaper((current) => !current)} /></GrainGlow>;
}
