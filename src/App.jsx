import { useEffect, useRef, useState } from 'react';
import { getCalApi } from '@calcom/embed-react';
import { RimButton } from './rim-button.jsx';
import { ReviewWall } from './review-wall.jsx';
import { CtaBanner } from './cta-banner.jsx';
import Heatwave from './Heatwave.jsx';
import ShinyText from './ShinyText.jsx';
import ProfileCard from './ProfileCard.jsx';

const calLink = 'priyanshu-kumar-wgwdko/15min';
const calConfig = JSON.stringify({ layout: 'month_view', useSlotsViewOnSmallScreen: 'true' });
const showreel = 'https://github.com/priyanshutiwary971/priyanshutiwary/releases/download/portfolio-media/hero-faststart.mp4';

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

function BookingLink({ children, className = '' }) {
  return <RimButton as="a" className={className} href={`https://cal.com/${calLink}`} target="_blank" rel="noopener noreferrer" data-cal-namespace="15min" data-cal-link={calLink} data-cal-config={calConfig} withArrow>{children}</RimButton>;
}

function AnimatedMetric({ value, decimals = 0, suffix = '', delay = 0 }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(true);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!started) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value);
      return undefined;
    }
    const start = performance.now() + delay;
    let frame;
    const animate = now => {
      const progress = Math.min(1, Math.max(0, (now - start) / 1400));
      const eased = 1 - Math.pow(1 - progress, 4);
      setCurrent(value * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, value, delay]);
  return <span ref={ref} className="proof-counter">{current.toFixed(decimals)}{suffix}</span>;
}

function Icon({ name }) {
  if (name === 'sun') return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>;
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 14.1A8.8 8.8 0 0 1 9.9 3.5 8.8 8.8 0 1 0 20.5 14.1Z"/></svg>;
}

function ThemeToggle({ light, onToggle }) {
  return <button className="theme-toggle" type="button" aria-label={`Switch to ${light ? 'dark' : 'light'} theme`} title={`Switch to ${light ? 'dark' : 'light'} theme`} onClick={onToggle}><Icon name={light ? 'moon' : 'sun'} /></button>;
}

function SiteHeader({ light, onToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = (event) => { event.currentTarget.closest('details')?.removeAttribute('open'); setMenuOpen(false); };
  const links = <>
    <a href="#work" onClick={closeMenu}>Selected work</a>
    <a href="#services" onClick={closeMenu}>What I do</a>
    <a href="#about" onClick={closeMenu}>About</a>
    <a href="#clients" onClick={closeMenu}>Kind words</a>
  </>;
  return <header className="site-header" id="top">
    <a className="wordmark" href="#top" aria-label="Eminelleviz home"><span>Eminelleviz<span className="wordmark-dot">.</span></span><span className="wordmark-byline">By Priyanshu</span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
    <div className="header-actions"><BookingLink className="header-booking">Let’s talk</BookingLink><ThemeToggle light={light} onToggle={onToggle}/></div>
    <details className="mobile-menu" onToggle={e => setMenuOpen(e.currentTarget.open)}>
      <summary className="mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'}><span className="visually-hidden">{menuOpen ? 'Close menu' : 'Open menu'}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5h16M4 12h16M4 17.5h16"/></svg></summary>
      <nav aria-label="Mobile navigation">{links}<BookingLink className="menu-booking">Let’s talk</BookingLink><ThemeToggle light={light} onToggle={onToggle}/></nav>
    </details>
  </header>;
}

const verticalClips = Array.from({ length: 6 }, (_, i) => i + 1);
function VerticalPortfolio() {
  const rail = useRef(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    update(); preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    const element = rail.current;
    if (!element || paused || hovered || reducedMotion) return undefined;
    let frame; let previous;
    const move = time => {
      if (previous !== undefined) {
        element.scrollLeft += Math.min(time - previous, 40) * 0.035;
        const clone = element.querySelector('.clip-track-copy');
        if (clone?.offsetLeft && element.scrollLeft >= clone.offsetLeft) element.scrollLeft -= clone.offsetLeft;
      }
      previous = time; frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [paused, hovered, reducedMotion]);
  const cards = key => verticalClips.map((n) => <article className="clip-placeholder" key={`${key}-${n}`} aria-label={`Vertical video ${String(n).padStart(2,'0')}, video link to be added`}><span className="clip-number">{String(n).padStart(2,'0')}</span><span className="clip-play" aria-hidden="true">↗</span><span className="clip-note">9:16 film<br/>link coming soon</span></article>);
  return <section className="work-section" id="work" aria-labelledby="work-title">
    <div className="section-heading"><div><h2 id="work-title">Short-form work</h2></div><button className="motion-toggle" type="button" aria-pressed={paused || reducedMotion} disabled={reducedMotion} onClick={() => setPaused(v => !v)}>{reducedMotion ? 'Motion reduced' : paused ? 'Play rail' : 'Pause rail'}</button></div>
    <p className="section-intro">Vertical edits and campaign cuts. More films will appear here as I add their Vimeo links.</p>
    <div className="clip-rail" ref={rail} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false); }} tabIndex="0" aria-label="Swipe or scroll through portrait video placeholders">
      <div className="clip-track">{cards('main')}<div className="clip-track-copy" aria-hidden="true">{cards('copy')}</div></div>
    </div>
  </section>;
}

function PortfolioContent({ light, onToggleTheme }) {
  return <div className="portfolio-content">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell">
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <SiteHeader light={light} onToggle={onToggleTheme}/>
          <div className="hero-copy">
            <h1 id="hero-title"><ShinyText text="Priyanshu Tiwary" color="#f3eee7" shineColor="#fff4df" speed={3.4} delay={0.8} shineWidth={24} softness={0.82} glow={0.16} trigger="loop"/></h1>
            <p className="hero-description">I edit music videos and digital films with rhythm, sound and color.</p>
            <div className="hero-actions"><BookingLink className="hero-booking">Book a project call</BookingLink><a className="text-link" href="#showreel">Watch the showreel <span aria-hidden="true">↓</span></a></div>
            <div className="hero-proof"><span>5+ years editing</span><i/><span>500+ Fiverr orders</span><i/><span>5-star average</span></div>
          </div>
          <figure className="hero-reel" id="showreel">
            <video autoPlay muted loop playsInline controls preload="auto" poster="/priyanshu-profile.jpg" aria-label="Priyanshu Tiwary’s landscape highlight reel" onCanPlay={event => { if (event.currentTarget.paused) event.currentTarget.play().catch(() => {}); }}>
              <source src="/hero%20video.mp4" type="video/mp4" /><source src={showreel} type="video/mp4" />Your browser does not support video playback.
            </video>
            <figcaption><span>Showreel</span><span>Editing, sound and color</span><span>16:9</span></figcaption>
          </figure>
        </section>

        <VerticalPortfolio/>

        <section className="proof-section" aria-label="Experience and client record">
          <div className="proof-lead"><p>Five years in the edit suite, with every frame shaped around the story it needs to tell.</p></div>
          <div className="proof-stat"><strong><AnimatedMetric value={500} suffix="+" delay={0}/></strong><span>Fiverr orders</span></div>
          <div className="proof-stat"><strong><AnimatedMetric value={5} decimals={1} suffix="/5" delay={140}/></strong><span>Average rating</span></div>
          <div className="proof-stat"><strong className="proof-choice">Choice</strong><span>Fiverr’s Choice seller</span></div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="section-heading service-heading"><div><h2 id="services-title">What I bring to the timeline.</h2></div><p className="section-intro">A considered edit, clear sound and a finish that feels right for the story.</p></div>
          <div className="service-grid">
            <article><span>01</span><h3>Editing</h3><p>Premiere Pro, pacing and structure</p></article>
            <article><span>02</span><h3>Motion & titles</h3><p>After Effects and lyric visuals</p></article>
            <article><span>03</span><h3>Sound design</h3><p>Texture, transitions and mix</p></article>
            <article><span>04</span><h3>Picture finish</h3><p>Color grading and visual direction</p></article>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy"><h2 id="about-title">About Priyanshu</h2><p>I’m a video editor and filmmaker based in New Delhi. For more than five years, I’ve helped artists and teams turn raw footage into work with rhythm, atmosphere and a clear point of view.</p><p>My work moves between music videos, rap lyric films and digital content. I care about the small decisions: where a cut lands, how a sound carries into the next shot, and what a grade does to the feeling of a scene.</p></div>
          <ProfileCard className="about-profile-card" name="Priyanshu Tiwary" title="Video editor & filmmaker" handle="eminelleviz" status="Fiverr’s Choice seller" statusColor="var(--color-accent)" contactText="Let’s talk" avatarUrl="/priyanshu-profile.jpg" theme={light ? 'light' : 'dark'} backdropColor={light ? 'var(--color-paper-2)' : 'var(--color-paper-3)'} radius={14} holo={0.58} glare={0.5} tiltStrength={7} parallax={5} onContactClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}/>
        </section>

        <ReviewWall/>
      </main>

      <footer className="site-footer" aria-label="Eminelleviz contact and site information">
        <CtaBanner title="Have a film in mind?" text="Tell me what you’re making. We can talk through the edit on a 15-minute call." action={<BookingLink className="dh-cta-main">Book a project call</BookingLink>} other="Watch the showreel" otherHref="#showreel" notes={['5+ years editing', '500+ Fiverr orders', 'New Delhi, India']}/>
        <div className="site-footer-meta"><a className="wordmark" href="#top"><span>Eminelleviz<span className="wordmark-dot">.</span></span><span className="wordmark-byline">By Priyanshu</span></a><p>Priyanshu Tiwary<br/>Video editor and filmmaker in New Delhi</p><a href="#contact">Start a project <span aria-hidden="true">↗</span></a><span>© {new Date().getFullYear()} Eminelleviz</span></div>
      </footer>
    </div>
    <CalEmbedSetup/>
  </div>;
}

export default function App() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    try { localStorage.setItem('eminelleviz-theme', light ? 'light' : 'dark'); } catch {}
  }, [light]);
  return <><div className="heatwave-backdrop" aria-hidden="true"><Heatwave colors={light ? ['#34251d','#845239','#ce7e48','#f0b879','#fff0ca'] : ['#261a18','#70402f','#ba6037','#e9954d','#f4c17d']} source="bottom" spacing={1.15} spread={1.4} stretch={1.15} sharpness={1.15} heat={0.88} fill={0.16} haze={0.18} shimmer={0.08} speed={0.32} grain={0.16} fade={0} opacity={light ? 0.62 : 0.7} mouseInteraction={false} clickWave={false}/></div><PortfolioContent light={light} onToggleTheme={() => setLight(v => !v)}/></>;
}
