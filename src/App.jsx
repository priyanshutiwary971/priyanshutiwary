import { useEffect, useRef, useState } from 'react';
import { getCalApi } from '@calcom/embed-react';
import { RimButton } from './rim-button.jsx';
import { ReviewWall } from './review-wall.jsx';
import { FooterGlow } from './footer-glow.jsx';
import Silk from './Silk.jsx';
import ShinyText from './ShinyText.jsx';
import Lanyard from './Lanyard.jsx';
import { BentoGrid } from './bento-grid.jsx';
import StaggeredMenu from './StaggeredMenu.jsx';
import ParticleText from './ParticleText.jsx';

const calLink = 'priyanshu-kumar-wgwdko/15min';
const calConfig = JSON.stringify({ layout: 'month_view', useSlotsViewOnSmallScreen: 'true' });
const showreel = 'https://github.com/priyanshutiwary971/priyanshutiwary/releases/download/portfolio-media/hero-faststart.mp4';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 768px), (pointer: coarse)').matches,
  );
  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return isMobile;
}

function CalEmbedSetup({ enabled }) {
  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;
    const init = async () => {
      try {
        const cal = await getCalApi({ namespace: '15min' });
        if (active) cal('ui', { hideEventTypeDetails: false, layout: 'month_view' });
      } catch {
        // Non-critical third-party embed init failure
      }
    };
    const idleId = typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(init, { timeout: 2000 })
      : window.setTimeout(init, 600);
    return () => {
      active = false;
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
    };
  }, [enabled]);
  return null;
}

function BookingLink({ children, className = '' }) {
  return <RimButton as="a" className={className} href={`https://cal.com/${calLink}`} target="_blank" rel="noopener noreferrer" data-cal-namespace="15min" data-cal-link={calLink} data-cal-config={calConfig} withArrow>{children}</RimButton>;
}

function AnimatedMetric({ value, decimals = 0, suffix = '', delay = 0 }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || started) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value);
      return undefined;
    }
    const start = performance.now() + delay;
    let frame;
    const animate = now => {
      const progress = Math.min(1, Math.max(0, (now - start) / 1700));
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

function SiteHeader({ theme, onToggleTheme }) {
  const isLight = theme === 'light';
  return <header className="site-header" id="top">
    <a className="wordmark" href="#top" aria-label="Eminelleviz home"><span>Eminelleviz<span className="wordmark-dot">.</span></span><span className="wordmark-byline">By Priyanshu</span></a>
    <div className="site-header-controls">
      <StaggeredMenu items={menuItems} colors={['#12335a', '#1769b5', '#2791ff']} position="right" displayItemNumbering/>
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={onToggleTheme}
        aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
        title={isLight ? 'Dark mode' : 'Light mode'}
      >
        {isLight ? (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
          </svg>
        )}
      </button>
    </div>
  </header>;
}

const verticalClips = [
  { id: 'short-form-01', title: 'PORTFOLIO VIDEO SHORT FORM VIDEO', vimeoId: '1255807657', color: '#2791ff' },
  { id: 'short-form-02', title: 'SHORT FORM VIDEO 2', vimeoId: '1255810488', color: '#6366f1' },
  { id: 'showreel-03', title: '3rd showreel', vimeoId: '1255810039', color: '#0ea5e9' },
  { id: 'showreel-04', title: '4th showreel | GYM', vimeoId: '1255808385', color: '#f97316' },
  { id: 'showreel-05', title: '5th Showreel | JAIRIC', vimeoId: '1255807656', color: '#8b5cf6' },
  { id: 'showreel-06', title: '6th SHOWREEL | TRADERMAN', vimeoId: '1255807660', color: '#10b981' },
  { id: 'showreel-07', title: '7th showreel | KNOWLEDGE', vimeoId: '1255808032', color: '#3b82f6' },
  { id: 'showreel-08', title: '8th SHOWREEL | MUSIC LYRIC STUFF', vimeoId: '1255808603', color: '#ec4899' },
  { id: 'reel-09', title: '11th reel', vimeoId: '1255809458', color: '#06b6d4' },
  { id: 'reel-10', title: '12th reel', vimeoId: '1255809508', color: '#eab308' },
  { id: 'reel-11', title: '13th reel', vimeoId: '1255809002', color: '#a855f7' },
  { id: 'reel-12', title: '14th reel', vimeoId: '1255808858', color: '#f43f5e' },
  { id: 'reel-13', title: '15th reel', vimeoId: '1255808235', color: '#14b8a6' },
  { id: 'reel-14', title: '16th reel', vimeoId: '1255807658', color: '#38bdf8' },
];

function IphoneReelModal({ clip, onClose, onPrev, onNext }) {
  const iframeRef = useRef(null);
  const revealTimerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);

  const sendVimeo = (method, value) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ method, value }), 'https://player.vimeo.com');
  };

  useEffect(() => {
    window.clearTimeout(revealTimerRef.current);
    setLoaded(false);
    return () => window.clearTimeout(revealTimerRef.current);
  }, [clip.id]);

  const handleFrameLoad = () => {
    window.clearTimeout(revealTimerRef.current);
    revealTimerRef.current = window.setTimeout(() => setLoaded(true), 1150);
  };

  useEffect(() => {
    if (!loaded) return;
    sendVimeo('setMuted', muted);
    sendVimeo('setVolume', muted ? 0 : volume);
  }, [loaded, muted, volume]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = event => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft') onPrev();
      else if (event.key === 'ArrowRight') onNext();
      else if (event.key.toLowerCase() === 'm') setMuted(prev => !prev);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  const handleToggleMute = () => {
    setMuted(prev => {
      const next = !prev;
      if (!next && volume === 0) setVolume(0.7);
      return next;
    });
  };

  const handleVolumeChange = event => {
    const next = parseFloat(event.target.value);
    setVolume(next);
    setMuted(next === 0);
  };

  return (
    <div
      className="reel-modal"
      role="dialog"
      aria-modal="true"
      aria-label={clip.title}
      style={{ '--reel-accent': clip.color }}
      onClick={onClose}
    >
      <button type="button" className="reel-modal__close" onClick={onClose} aria-label="Close reel preview">×</button>
      <div className="reel-modal__layout" onClick={event => event.stopPropagation()}>
        <div className="reel-modal__stage">
          <button type="button" className="reel-modal__nav reel-modal__nav--prev" onClick={onPrev} aria-label="Previous reel">‹</button>
          <div className={`reel-modal__phone${loaded ? ' is-loaded' : ''}`}>
            <div className="reel-modal__screen">
              <div className="clip-skeleton" aria-hidden="true" />
              <iframe
                ref={iframeRef}
                key={clip.vimeoId}
                src={`https://player.vimeo.com/video/${clip.vimeoId}?api=1&autoplay=1&muted=0&loop=1&playsinline=1&controls=0&title=0&byline=0&portrait=0&dnt=1&app_id=58479`}
                title={clip.title}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={handleFrameLoad}
                allowFullScreen
              />
            </div>
            <img className="reel-modal__bezel" src="/iphone-mockup.png" alt="" aria-hidden="true" />
          </div>
          <button type="button" className="reel-modal__nav reel-modal__nav--next" onClick={onNext} aria-label="Next reel">›</button>
        </div>

        <div className="reel-modal__audio" aria-label="Audio controls">
          <button
            type="button"
            className="reel-modal__mute"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
          >
            {muted || volume === 0 ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
          <input
            type="range"
            className="reel-modal__volume"
            min="0"
            max="1"
            step="0.02"
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
}

function VimeoClipCard({ clip, isMobile, shouldMount, onOpen }) {
  const revealTimerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!shouldMount) {
      window.clearTimeout(revealTimerRef.current);
      setLoaded(false);
    }
    return () => window.clearTimeout(revealTimerRef.current);
  }, [shouldMount]);

  const handleFrameLoad = () => {
    window.clearTimeout(revealTimerRef.current);
    revealTimerRef.current = window.setTimeout(() => setLoaded(true), isMobile ? 900 : 1100);
  };

  return (
    <article
      className={`clip-placeholder clip-placeholder--vimeo${shouldMount ? ' is-playing' : ''}${loaded ? ' is-loaded' : ''}`}
      style={{ '--clip-accent': clip.color }}
      aria-label={clip.title}
    >
      <div className="clip-player">
        <div className="clip-skeleton" aria-hidden="true" />
        {shouldMount && (
          <iframe
            src={`https://player.vimeo.com/video/${clip.vimeoId}?background=1&autoplay=1&muted=1&loop=1&playsinline=1&controls=0&title=0&byline=0&portrait=0&autopause=0&dnt=1&app_id=58479`}
            title={clip.title}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={handleFrameLoad}
            allowFullScreen
          />
        )}
        <button
          type="button"
          className="clip-open-overlay"
          onClick={() => onOpen(clip)}
          aria-label={`Open ${clip.title} in preview`}
        >
          <span className="clip-play-badge" aria-hidden="true">▶</span>
        </button>
      </div>
    </article>
  );
}

function VerticalPortfolio({ isMobile }) {
  const rail = useRef(null);
  const dragState = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [dragging, setDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [visibleRange, setVisibleRange] = useState(() => ({ start: 0, end: isMobile ? 2 : 6 }));

  const updateScrollHints = () => {
    const el = rail.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);

    // Compute which cards are visible in the rail and cap active Vimeo iframes
    // to 3 at a time on mobile so phone hardware decoders never choke.
    const cards = el.querySelectorAll('.clip-placeholder');
    if (!cards.length) return;
    const viewLeft = el.scrollLeft;
    const viewRight = viewLeft + el.clientWidth;
    let first = -1;
    let last = -1;
    cards.forEach((card, index) => {
      const left = card.offsetLeft;
      const right = left + card.offsetWidth;
      if (right > viewLeft + 8 && left < viewRight - 8) {
        if (first === -1) first = index;
        last = index;
      }
    });
    if (first === -1) {
      first = 0;
      last = Math.min(verticalClips.length - 1, isMobile ? 2 : 5);
    }
    const maxConcurrent = isMobile ? 3 : 8;
    const cappedLast = Math.min(last, first + maxConcurrent - 1);
    setVisibleRange(prev => (prev.start === first && prev.end === cappedLast ? prev : { start: first, end: cappedLast }));
  };

  useEffect(() => {
    updateScrollHints();
    window.addEventListener('resize', updateScrollHints);
    return () => window.removeEventListener('resize', updateScrollHints);
  }, [isMobile]);

  const onPointerDown = event => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    const el = rail.current;
    if (!el) return;
    dragState.current = { active: true, startX: event.clientX, startScroll: el.scrollLeft, moved: false };
    setDragging(true);
  };

  const onPointerMove = event => {
    if (!dragState.current.active) return;
    const el = rail.current;
    if (!el) return;
    const dx = event.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    el.scrollLeft = dragState.current.startScroll - dx;
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setDragging(false);
    window.setTimeout(() => { dragState.current.moved = false; }, 0);
  };

  const handleOpen = clip => {
    if (dragState.current.moved) return;
    const idx = verticalClips.findIndex(item => item.id === clip.id);
    if (idx !== -1) setSelectedIndex(idx);
  };
  const handleClose = () => setSelectedIndex(null);
  const handlePrev = () => setSelectedIndex(prev => (prev === null ? 0 : (prev - 1 + verticalClips.length) % verticalClips.length));
  const handleNext = () => setSelectedIndex(prev => (prev === null ? 0 : (prev + 1) % verticalClips.length));

  const scrollRailBy = direction => {
    const element = rail.current;
    if (!element) return;
    const distance = Math.max(240, Math.round(element.clientWidth * 0.6));
    element.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return <section className="work-section" id="work" aria-label="Selected work">
    <div className="clip-rail-wrap">
      <button
        type="button"
        className={`clip-rail-btn clip-rail-btn--prev${canScrollLeft ? '' : ' is-dim'}`}
        onClick={() => scrollRailBy(-1)}
        aria-label="Scroll reels left"
      >‹</button>
      <div
        className={`clip-rail${dragging ? ' is-dragging' : ''}`}
        ref={rail}
        onScroll={updateScrollHints}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        tabIndex="0"
        aria-label="Drag or swipe through portrait showreels"
      >
        <div className="clip-track">
          {verticalClips.map((clip, index) => (
            <VimeoClipCard
              key={clip.id}
              clip={clip}
              isMobile={isMobile}
              shouldMount={selectedIndex === null && index >= visibleRange.start && index <= visibleRange.end}
              onOpen={handleOpen}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        className={`clip-rail-btn clip-rail-btn--next${canScrollRight ? '' : ' is-dim'}`}
        onClick={() => scrollRailBy(1)}
        aria-label="Scroll reels right"
      >›</button>
    </div>
    {selectedIndex !== null && (
      <IphoneReelModal
        clip={verticalClips[selectedIndex]}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    )}
  </section>;
}

function PortfolioContent({ isMobile, contentReady, theme, onToggleTheme }) {
  return <div className="portfolio-content">
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="site-shell">
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <SiteHeader theme={theme} onToggleTheme={onToggleTheme}/>
          <div className="hero-copy">
            <h1 id="hero-title"><ShinyText text="Priyanshu Tiwary" color={theme === 'light' ? '#0c1726' : '#f3eee7'} shineColor={theme === 'light' ? '#0066ff' : '#9bd7ff'} speed={3.4} delay={0.8} shineWidth={24} softness={0.82} glow={theme === 'light' ? 0.08 : 0.16} trigger="loop"/></h1>
            <p className="hero-description">Your Growth Partner for your personal brand!</p>
            <div className="hero-actions"><BookingLink className="hero-booking">Book a project call</BookingLink><a className="text-link" href="#showreel">Watch the showreel <span aria-hidden="true">↓</span></a></div>
            <div className="hero-proof"><span>5+ years editing</span><i/><span>500+ Fiverr orders</span><i/><span>5-star average</span></div>
          </div>
          <figure className="hero-reel" id="showreel">
            <video autoPlay muted loop playsInline preload={isMobile ? 'metadata' : 'auto'} poster="/priyanshu-profile.jpg" aria-label="Priyanshu Tiwary’s landscape highlight reel" onCanPlay={event => { if (event.currentTarget.paused) event.currentTarget.play().catch(() => {}); }}>
              <source src={showreel} type="video/mp4" />Your browser does not support video playback.
            </video>
          </figure>
        </section>

        <VerticalPortfolio isMobile={isMobile}/>

        <section className="proof-section" aria-labelledby="proof-title">
          <div className="proof-heading"><h2 id="proof-title">Badges earned</h2></div>
          <article className="proof-stat proof-bento"><strong><AnimatedMetric value={5} suffix="+" delay={0}/></strong><span>Years editing</span></article>
          <article className="proof-stat proof-bento"><strong><AnimatedMetric value={500} suffix="+" delay={80}/></strong><span>Fiverr orders</span></article>
          <article className="proof-stat proof-bento"><strong><AnimatedMetric value={5} decimals={1} suffix="/5" delay={140}/></strong><span className="rating-stars" aria-label="5 out of 5 stars">★★★★★</span><span>Average rating</span></article>
          <article className="proof-stat proof-bento"><strong className="proof-choice"><span aria-hidden="true">✦</span> Fiverr’s Choice</strong><span>Seller recognition</span></article>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy"><h2 id="about-title">About me</h2><p>I’m a freelance creative professional and social media growth strategist who helps individuals, artists and brands build a strong digital presence. Working across niches like fitness, music, lifestyle and vlogging, I focus on creative storytelling, content strategy and audience engagement, and have helped my clients generate 10M+ views.</p><p>Whether you’re an upcoming artist shaping your identity, a fitness creator growing your community, or someone establishing a personal brand, I help turn your vision into a recognisable digital presence. My goal is simple: to help people build their brand, tell their story and grow with purpose.</p></div>
          <div className="about-lanyard-wrap" aria-label="Interactive hanging profile card"><Lanyard className="about-lanyard" frontImage="/lanyard-front.jpg?v=3" backImage="/lanyard-card-back.svg" imageFit="cover" orientation="portrait" finish="metallic" cornerRadius={0.55} size={0.68} anchor="center" strapLength={0.55} strapWidth={0.7} strapColor="#15263a" metal="gold" gravity={1.55} damping={0.62} elasticity={0.5} breeze={isMobile ? 0 : 0.08} interactive intro/></div>
        </section>

        <ClienteleSection/>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="section-heading service-heading"><div><h2 id="services-title">What I bring to the timeline.</h2></div></div>
          <BentoGrid/>
        </section>

        <ReviewWall/>
      </main>

      <FooterGlow action={<BookingLink className="dh-footer-booking">Book a project call</BookingLink>}/>
    </div>
    <CalEmbedSetup enabled={contentReady}/>
  </div>;
}

const clientele = [
  { name: 'Ben Böhmer', image: 'https://i1.sndcdn.com/avatars-vogmhsPAqPC3j2Ki-KitNpw-t1080x1080.jpg', alt: 'Ben Böhmer profile photo', meta: 'Artist · Music storytelling', note: 'Music campaign edits shaped around atmosphere, performance and a distinct visual identity.' },
  { name: 'BeastLife', image: 'https://cdn.brandfetch.io/idpm0yWMm5/w/612/h/612/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1765443979707', alt: 'BeastLife logo', meta: 'Brand by Gaurav Taneja', note: 'Built Meta Ads for the supplements.' },
  { name: 'Bryson Grey', image: '/bryson-grey.png', alt: 'Bryson Grey profile photo', meta: 'Rapper · Lyric videos', note: '“Priyanshu turns every bar into motion. His lyric videos hit right on the beat and match the energy of the track every single time. Fast turnaround, sharp typography, and zero hand-holding needed.”' },
  { name: 'Adriana Dea Zubi', image: '/adriana-dea-zubi.jpg', alt: 'Adriana Dea Zubi at the Beauty Coaching Academy', meta: 'SMM Consultant for 3M+ Followers accounts', note: '“I’ve been working with Priyanshu for over a year now, and it’s been a great experience. He’s very reliable, responsive, and easy to communicate with. He understands tasks quickly, pays attention to detail, and consistently delivers high-quality, professional content. I really enjoy working with him and appreciate his dedication and professionalism. I highly recommend him to anyone looking for someone trustworthy, talented, and efficient. Looking forward to continuing our collaboration!”', feature: true },
  {
    name: 'Aanchal Trivedi',
    image: '/aanchal-trivedi.jpg',
    alt: 'Aanchal Trivedi profile photo',
    meta: 'Creator · Cinematic storytelling',
    note: '“I’ve had a great experience working with him. What I particularly appreciate is his willingness to experiment with different editing styles and his openness to trying new approaches.\n\nHe doesn’t consider his job done once a video is edited and delivered. He takes an active interest in how the content performs, follows up on its results, and tries to understand what works and what could be improved.\n\nI also appreciate his proactive attitude towards feedback. He regularly seeks suggestions, asks about areas where he can improve, and genuinely makes an effort to incorporate that feedback into his work.\n\nHis willingness to learn, take ownership, experiment, and continuously improve makes him a valuable creative partner. I truly appreciate his dedication and look forward to seeing him grow further as a video editor.”',
    feature: true,
  },
];

function ClienteleSection() {
  return <section className="clientele-section" aria-labelledby="clientele-title">
    <div className="clientele-heading"><h2 id="clientele-title">My Clientele</h2><p>People and brands I’ve had the pleasure of creating with.</p></div>
    <div className="clientele-grid">{clientele.map(person => {
      const isFeature = person.name === 'Adriana Dea Zubi' || Boolean(person.feature);
      const paragraphs = person.note.split('\n\n');
      return <article className={`clientele-card${isFeature ? ' clientele-card--feature' : ''}`} key={person.name}>
        <div className="clientele-card__top">{person.image ? <img src={person.image} alt={person.alt} loading="lazy" referrerPolicy="no-referrer"/> : <span className="clientele-avatar-fallback" aria-hidden="true">{person.initials}</span>}<div><h3>{person.name}</h3><span>{person.meta}</span></div></div>
        <div className="clientele-card__body">{paragraphs.map((text, idx) => <p key={idx}>{text}</p>)}</div>
        {isFeature && <span className="clientele-quote-mark" aria-hidden="true">“</span>}
      </article>;
    })}</div>
  </section>;
}

function waitForHeroMedia() {
  const video = document.querySelector('.hero-reel video');
  if (!video || video.readyState >= 3 || video.error) return Promise.resolve();
  return new Promise(resolve => {
    let timer;
    const finish = () => {
      window.clearTimeout(timer);
      video.removeEventListener('canplay', finish);
      video.removeEventListener('error', finish);
      resolve();
    };
    video.addEventListener('canplay', finish, { once: true });
    video.addEventListener('error', finish, { once: true });
    timer = window.setTimeout(finish, 1800);
  });
}

function useDeviceTheme() {
  const [theme, setTheme] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark',
  );
  const manualRef = useRef(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: light)');
    const update = () => {
      if (manualRef.current) return;
      setTheme(query.matches ? 'light' : 'dark');
    };
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const toggleTheme = () => {
    manualRef.current = true;
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };
  return [theme, toggleTheme];
}

function IntroLoader({ leaving, isMobile, theme }) {
  const isLight = theme === 'light';
  return <div className={`intro-loader${isLight ? ' is-light' : ''}${leaving ? ' is-leaving' : ''}`} role="status" aria-label="Loading portfolio">
    <div className="intro-loader__frame">
      <div className="intro-loader__brand">
        <ParticleText
          text="Eminelleviz"
          particleSize={isMobile ? 2 : 3}
          density={isMobile ? 4 : 5}
          color={isLight ? '#0f172a' : '#f3eee7'}
          highlightColor={isLight ? '#0030ff' : '#2791ff'}
          highlightMode="motion"
          shape="square"
          intro="scan"
          scatter={isMobile ? 72 : 120}
          gatherDuration={2400}
          stagger={300}
          clickBurst={false}
          burstStrength={0.8}
          pointerRepel={24}
          repelRadius={90}
          idleDrift={0}
          trigger="mount"
          fontSize={isMobile ? 'clamp(2.4rem, 12vw, 3.6rem)' : 'clamp(2.8rem, 11vw, 7.5rem)'}
          fontWeight={800}
          fontFamily="'Inter', Arial, sans-serif"
          glow={!isMobile}
        />
        <span className="intro-loader__byline">by Priyanshu</span>
      </div>
    </div>
  </div>;
}

export default function App() {
  const isMobile = useIsMobile();
  const [theme, toggleTheme] = useDeviceTheme();
  const [introVisible, setIntroVisible] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [contentReady, setContentReady] = useState(false);
  useEffect(() => {
    let active = true;
    let readyTimer;
    let exitTimer;
    const started = performance.now();
    const waitForFonts = document.fonts?.ready ?? Promise.resolve();
    const loadIntro = async () => {
      await Promise.all([
        Promise.race([waitForFonts, new Promise(resolve => window.setTimeout(resolve, 1400))]),
        isMobile ? Promise.resolve() : waitForHeroMedia(),
      ]);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (!active) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const minimumDuration = reducedMotion ? 280 : isMobile ? 2500 : 2900;
      readyTimer = window.setTimeout(() => {
        if (!active) return;
        setIntroLeaving(true);
        exitTimer = window.setTimeout(() => {
          setIntroVisible(false);
          setContentReady(true);
        }, reducedMotion ? 0 : 420);
      }, Math.max(0, minimumDuration - (performance.now() - started)));
    };
    void loadIntro();
    return () => {
      active = false;
      window.clearTimeout(readyTimer);
      window.clearTimeout(exitTimer);
    };
  }, [isMobile]);
  return <>
    <div className="silk-backdrop" aria-hidden="true"><Silk color="#2791ff" sheenColor={theme === 'light' ? '#d8ecff' : '#ffffff'} lightMode={theme === 'light'} speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={isMobile ? 0 : 0.3} noiseIntensity={1.5} mouseInteraction={!isMobile} clickRipple={!isMobile} intro paused={introVisible} dpr={isMobile ? 0.75 : 1.25}/></div>
    <div inert={introVisible} aria-hidden={introVisible || undefined} className={contentReady ? 'is-ready' : ''}><PortfolioContent isMobile={isMobile} contentReady={contentReady} theme={theme} onToggleTheme={toggleTheme}/></div>
    {introVisible && <IntroLoader leaving={introLeaving} isMobile={isMobile} theme={theme}/>}
  </>;
}
