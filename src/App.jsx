import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { getCalApi } from '@calcom/embed-react';
import { RimButton } from './rim-button.jsx';
import { ReviewWall } from './review-wall.jsx';
import { FooterGlow } from './footer-glow.jsx';
import Silk from './Silk.jsx';
import ShinyText from './ShinyText.jsx';
import Lanyard from './Lanyard.jsx';
import { BentoGrid } from './bento-grid.jsx';
import StaggeredMenu from './StaggeredMenu.jsx';

const LazyRefractedText = lazy(() => import('./components/refracted-text.tsx').then(({ RefractedText }) => ({ default: RefractedText })));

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

const verticalClips = [
  { id: 'short-form-01', title: 'PORTFOLIO VIDEO SHORT FORM VIDEO', vimeoId: '1255807657' },
  { id: 'short-form-02', title: 'SHORT FORM VIDEO 2', vimeoId: '1255810488' },
  { id: 'showreel-03', title: '3rd showreel', vimeoId: '1255810039' },
  { id: 'showreel-04', title: '4th showreel | GYM', vimeoId: '1255808385' },
  { id: 'showreel-05', title: '5th Showreel | JAIRIC', vimeoId: '1255807656' },
  { id: 'showreel-06', title: '6th SHOWREEL | TRADERMAN', vimeoId: '1255807660' },
  { id: 'showreel-07', title: '7th showreel | KNOWLEDGE', vimeoId: '1255808032' },
  { id: 'showreel-08', title: '8th SHOWREEL | MUSIC LYRIC STUFF', vimeoId: '1255808603' },
  { id: 'reel-09', title: '11th reel', vimeoId: '1255809458' },
  { id: 'reel-10', title: '12th reel', vimeoId: '1255809508' },
  { id: 'reel-11', title: '13th reel', vimeoId: '1255809002' },
  { id: 'reel-12', title: '14th reel', vimeoId: '1255808858' },
  { id: 'reel-13', title: '15th reel', vimeoId: '1255808235' },
  { id: 'reel-14', title: '16th reel', vimeoId: '1255807658' },
];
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
  const cards = key => verticalClips.map(clip => {
    return <article className="clip-placeholder clip-placeholder--vimeo" key={`${key}-${clip.id}`} aria-label={clip.title}>
      <div className="clip-player"><iframe src={`https://player.vimeo.com/video/${clip.vimeoId}?background=1&autoplay=1&muted=1&loop=1&controls=0&title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479`} title={clip.title} allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerPolicy="strict-origin-when-cross-origin" loading="lazy" allowFullScreen /></div>
    </article>;
  });
  return <section className="work-section" id="work" aria-label="Selected work">
    <div className="clip-rail" ref={rail} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false); }} tabIndex="0" aria-label="Swipe or scroll through portrait showreels">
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
            <video autoPlay muted loop playsInline preload="auto" poster="/priyanshu-profile.jpg" aria-label="Priyanshu Tiwary’s landscape highlight reel" onCanPlay={event => { if (event.currentTarget.paused) event.currentTarget.play().catch(() => {}); }}>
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

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-copy"><h2 id="about-title">About me</h2><p>I’m a freelance creative professional and social media growth strategist who helps individuals, artists and brands build a strong digital presence. Working across niches like fitness, music, lifestyle and vlogging, I focus on creative storytelling, content strategy and audience engagement, and have helped my clients generate 10M+ views.</p><p>Whether you’re an upcoming artist shaping your identity, a fitness creator growing your community, or someone establishing a personal brand, I help turn your vision into a recognisable digital presence. My goal is simple: to help people build their brand, tell their story and grow with purpose.</p></div>
          <div className="about-lanyard-wrap" aria-label="Interactive hanging profile card"><Lanyard className="about-lanyard" frontImage="/priyanshu-profile.jpg" backImage="/lanyard-card-back.svg" imageFit="cover" orientation="portrait" finish="holographic" cornerRadius={0.22} size={0.68} anchor="center" strapLength={0.42} strapColor="#15263a" metal="silver" gravity={0.82} damping={0.62} elasticity={0.5} breeze={0.08} interactive intro/></div>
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
    <CalEmbedSetup/>
  </div>;
}

const clientele = [
  { name: 'Ben Böhmer', image: 'https://i1.sndcdn.com/avatars-vogmhsPAqPC3j2Ki-KitNpw-t1080x1080.jpg', alt: 'Ben Böhmer profile photo', meta: 'Artist · Music storytelling', note: 'Music campaign edits shaped around atmosphere, performance and a distinct visual identity.' },
  { name: 'Adriana Dea Zubi', image: '/adriana-dea-zubi.jpg', alt: 'Adriana Dea Zubi at the Beauty Coaching Academy', meta: 'Creator · Beauty and lifestyle', note: '“I’ve been working with Priyanshu for over a year now, and it’s been a great experience. He’s very reliable, responsive, and easy to communicate with. He understands tasks quickly, pays attention to detail, and consistently delivers high-quality, professional content. I really enjoy working with him and appreciate his dedication and professionalism. I highly recommend him to anyone looking for someone trustworthy, talented, and efficient. Looking forward to continuing our collaboration!”' },
  { name: 'BeastLife', image: 'https://cdn.brandfetch.io/idpm0yWMm5/w/612/h/612/theme/dark/icon.jpeg?c=1bxid64Mup7aczewSAYMX&t=1765443979707', alt: 'BeastLife logo', meta: 'Brand · Fitness', note: 'Social-first fitness storytelling built for product launches, training culture and community.' },
  { name: 'Aanchal Trivedi', initials: 'AT', meta: 'Creator · Lifestyle', note: 'Creator-led stories with a focus on personality, pacing and audience connection.' },
  { name: 'Bryson Grey', image: 'https://i1.sndcdn.com/avatars-H7nKhcCE4DqDwLKA-Vt1lWA-t1080x1080.jpg', alt: 'Bryson Grey profile photo', meta: 'Artist · Music', note: 'Artist content shaped around strong visual hooks, performance and release storytelling.' },
];

function ClienteleSection() {
  return <section className="clientele-section" aria-labelledby="clientele-title">
    <div className="clientele-heading"><span>Selected partnerships</span><h2 id="clientele-title">My Clientele</h2><p>People and brands I’ve had the pleasure of creating with.</p></div>
    <div className="clientele-grid">{clientele.map(person => <article className={`clientele-card${person.name === 'Adriana Dea Zubi' ? ' clientele-card--feature' : ''}`} key={person.name}>
      <div className="clientele-card__top">{person.image ? <img src={person.image} alt={person.alt} loading="lazy" referrerPolicy="no-referrer"/> : <span className="clientele-avatar-fallback" aria-hidden="true">{person.initials}</span>}<div><h3>{person.name}</h3><span>{person.meta}</span></div></div>
      <p>{person.note}</p>
      {person.name === 'Adriana Dea Zubi' && <span className="clientele-quote-mark" aria-hidden="true">“</span>}
    </article>)}</div>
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

function IntroLoader({ leaving }) {
  return <div className={`intro-loader${leaving ? ' is-leaving' : ''}`} role="status" aria-label="Loading portfolio">
    <div className="intro-loader__frame">
      <Suspense fallback={<span className="intro-loader__fallback">Eminelleviz</span>}>
        <LazyRefractedText
          text="Eminelleviz"
          theme="dark"
          topColor="auto"
          bottomColor="auto"
          beamColor="auto"
          spectrumWarmColor="auto"
          spectrumMiddleColor="auto"
          spectrumCoolColor="auto"
          reveal
          stagger={0.55}
          liftDuration={1.75}
          ease="power4.out"
          beamFollowsLift={false}
          animateBeam
          openingDuration={9.2}
          duration={17.8}
          intensity={1.2}
          dispersion={1.3}
          colorIntensity={1.3}
          beamPosition={0.52}
          fixedBeam
          paused={false}
          cursorMovesBeam
          fontSize="400px"
          fontFamily="'ReactDrops Square Display', 'Arial Black', sans-serif"
          fontWeight={900}
          letterSpacing="normal"
          extraBold={2.25}
          fontHeight={80}
          cornerRounding={1}
        />
      </Suspense>
    </div>
  </div>;
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [contentReady, setContentReady] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.style.colorScheme = 'dark';
  }, []);
  useEffect(() => {
    let active = true;
    let readyTimer;
    let exitTimer;
    const started = performance.now();
    const waitForFonts = document.fonts?.ready ?? Promise.resolve();
    const loadIntro = async () => {
      await Promise.all([
        Promise.race([waitForFonts, new Promise(resolve => window.setTimeout(resolve, 1600))]),
        waitForHeroMedia(),
      ]);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (!active) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const minimumDuration = reducedMotion ? 280 : 2600;
      readyTimer = window.setTimeout(() => {
        if (!active) return;
        setIntroLeaving(true);
        exitTimer = window.setTimeout(() => {
          setIntroVisible(false);
          setContentReady(true);
        }, reducedMotion ? 0 : 380);
      }, Math.max(0, minimumDuration - (performance.now() - started)));
    };
    const onLoad = () => { void loadIntro(); };
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });
    return () => {
      active = false;
      window.removeEventListener('load', onLoad);
      window.clearTimeout(readyTimer);
      window.clearTimeout(exitTimer);
    };
  }, []);
  return <>
    <div className="silk-backdrop" aria-hidden="true"><Silk color="#2791ff" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro dpr={1.5}/></div>
    <div inert={introVisible} aria-hidden={introVisible || undefined} className={contentReady ? 'is-ready' : ''}><PortfolioContent/></div>
    {introVisible && <IntroLoader leaving={introLeaving}/>}
  </>;
}
