import { useEffect, useRef, useState } from 'react';
import { getCalApi } from '@calcom/embed-react';
import { RimButton } from './rim-button.jsx';
import { ReviewWall } from './review-wall.jsx';
import { FooterGlow } from './footer-glow.jsx';
import Silk from './Silk.jsx';
import ShinyText from './ShinyText.jsx';
import ProfileCard from './ProfileCard.jsx';
import { ServiceIcon } from './service-icons.jsx';
import StaggeredMenu from './StaggeredMenu.jsx';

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

const menuItems = [
  { label: 'Selected work', ariaLabel: 'View selected work', link: '#work' },
  { label: 'What I do', ariaLabel: 'View services', link: '#services' },
  { label: 'About me', ariaLabel: 'About Priyanshu', link: '#about' },
  { label: 'Kind words', ariaLabel: 'Read client feedback', link: '#clients' },
  { label: 'Let’s talk', ariaLabel: 'Book a project call', link: `https://cal.com/${calLink}`, external: true, cta: true },
];

function SiteHeader() {
  return <header className="site-header" id="top">
    <a className="wordmark" href="#top" aria-label="Eminelleviz home"><span>Eminelleviz<span className="wordmark-dot">.</span></span><span className="wordmark-byline">By Priyanshu</span></a>
    <StaggeredMenu items={menuItems} colors={['#12335a', '#1769b5', '#2791ff']} position="right" displayItemNumbering/>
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
        element.scrollLeft += Math.min(time - previous, 40) * 0.05;
        const clone = element.querySelector('.clip-track-copy');
        if (clone?.offsetLeft && element.scrollLeft >= clone.offsetLeft) element.scrollLeft -= clone.offsetLeft;
      }
      previous = time; frame = requestAnimationFrame(move);
    };
    frame = requestAnimationFrame(move);
    return () => cancelAnimationFrame(frame);
  }, [paused, hovered, reducedMotion]);
  const cards = key => verticalClips.map((n) => <article className="clip-placeholder" key={`${key}-${n}`} aria-label={`Vertical video ${String(n).padStart(2,'0')}, video link to be added`}><span className="clip-number">{String(n).padStart(2,'0')}</span><span className="clip-play" aria-hidden="true">↗</span><span className="clip-note">9:16 film<br/>link coming soon</span></article>);
  return <section className="work-section" id="work" aria-label="Selected work">
    <div className="clip-rail" ref={rail} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false); }} tabIndex="0" aria-label="Swipe or scroll through portrait video placeholders">
      <div className="clip-track">{cards('main')}<div className="clip-track-copy" aria-hidden="true">{cards('copy')}</div></div>
    </div>
  </section>;
}

function PortfolioContent() {
  return <div className="portfolio-content">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell">
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <SiteHeader/>
          <div className="hero-copy">
            <h1 id="hero-title"><ShinyText text="Priyanshu Tiwary" color="#f3eee7" shineColor="#9bd7ff" speed={3.4} delay={0.8} shineWidth={24} softness={0.82} glow={0.16} trigger="loop"/></h1>
            <p className="hero-description">Your Growth Partner for your personal brand!</p>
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

        <section className="proof-section" aria-labelledby="proof-title">
          <div className="proof-heading"><h2 id="proof-title">Badges earned</h2><p>Five years in the edit suite, with every frame shaped around the story it needs to tell.</p></div>
          <article className="proof-stat proof-bento"><strong><AnimatedMetric value={5} suffix="+" delay={0}/></strong><span>Years editing</span></article>
          <article className="proof-stat proof-bento"><strong><AnimatedMetric value={500} suffix="+" delay={80}/></strong><span>Fiverr orders</span></article>
          <article className="proof-stat proof-bento"><strong><AnimatedMetric value={5} decimals={1} suffix="/5" delay={140}/></strong><span className="rating-stars" aria-label="5 out of 5 stars">★★★★★</span><span>Average rating</span></article>
          <article className="proof-stat proof-bento"><strong className="proof-choice"><span aria-hidden="true">✦</span> Fiverr’s Choice</strong><span>Seller recognition</span></article>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="section-heading service-heading"><div><h2 id="services-title">What I bring to the timeline.</h2></div></div>
          <div className="service-grid">
            <article><div className="service-card-mark"><span>01</span><ServiceIcon name="edit"/></div><h3>Editing</h3><p>Premiere Pro, pacing and structure</p></article>
            <article><div className="service-card-mark"><span>02</span><ServiceIcon name="motion"/></div><h3>Motion & titles</h3><p>After Effects and lyric visuals</p></article>
            <article><div className="service-card-mark"><span>03</span><ServiceIcon name="sound"/></div><h3>Sound design</h3><p>Texture, transitions and mix</p></article>
            <article><div className="service-card-mark"><span>04</span><ServiceIcon name="color"/></div><h3>Picture finish</h3><p>Color grading and visual direction</p></article>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy"><h2 id="about-title">About me</h2><p>I’m a video editor and filmmaker based in New Delhi. For more than five years, I’ve helped artists and teams turn raw footage into work with rhythm, atmosphere and a clear point of view.</p><p>My work moves between music videos, rap lyric films and digital content. I care about the small decisions: where a cut lands, how a sound carries into the next shot, and what a grade does to the feeling of a scene.</p></div>
          <ProfileCard className="about-profile-card" name="Priyanshu Tiwary" title="Video editor & filmmaker" handle="eminelleviz" status="Fiverr’s Choice seller" statusColor="var(--color-accent)" contactText="Let’s talk" avatarUrl="/priyanshu-profile.jpg" theme="dark" backdropColor="var(--color-paper-3)" radius={14} holo={0.58} glare={0.5} tiltStrength={7} parallax={5} onContactClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}/>
        </section>

        <ReviewWall/>
      </main>

      <FooterGlow action={<BookingLink className="dh-footer-booking">Book a project call</BookingLink>}/>
    </div>
    <CalEmbedSetup/>
  </div>;
}

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }, []);
  return <><div className="silk-backdrop" aria-hidden="true"><Silk color="#2791ff" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro dpr={1.5}/></div><PortfolioContent/></>;
}
