import { useEffect, useState, useRef } from 'react';
import { Link, href } from '../router.jsx';
import { site, contact, asset } from '../config.js';
import policies from '../data/policies.json';
import { heroes } from '../data/heroes.js';
import { useStored, store } from '../lib.js';

const NAV = [
  ['work', 'Work'],
  ['talent', 'Talent'],
  ['production', 'Production'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

const DROPDOWN = [
  ['brands', 'For brands'],
  ['creators', 'For creators'],
];

function NavDropdown({ current }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const isActive = current === 'brands' || current === 'creators';

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <span className={`nav-drop${open ? ' open' : ''}`} ref={ref}>
      <button
        className={`nav-drop-btn${isActive ? ' active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        Services <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      {open && (
        <span className="nav-drop-menu">
          {DROPDOWN.map(([to, label]) => (
            <Link key={to} to={to} aria-current={current === to ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </span>
      )}
    </span>
  );
}

export function Header({ page }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [page]);
  const current = page === 'profile' ? 'talent' : page === 'apply' ? 'creators' : page;
  const hasHero = ['home', 'work', 'talent', 'creators', 'brands', 'production', 'about', 'contact'].includes(page);
  return (
    <header className={`site-head${hasHero ? ' site-head--overlay' : ''}${open ? ' open' : ''}`}>
      <div className="wrap">
        <Link to="home" className="brand" aria-label="The Blacklist home">
          <img src={asset('img/logo-full.png')} alt="TBI" width="88" height="30" />
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <div className="menu" id="menu">
          <nav className="nav" aria-label="Main">
            {NAV.slice(0, 3).map(([to, label]) => (
              <Link key={to} to={to} aria-current={current === to ? 'page' : undefined}>{label}</Link>
            ))}
            <NavDropdown current={current} />
            {NAV.slice(3).map(([to, label]) => (
              <Link key={to} to={to} aria-current={current === to ? 'page' : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="head-cta">
            <Link to="apply" className="btn ghost">Apply as a creator</Link>
            <Link to="brands" anchor="brief" className="btn">Share a brief</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

const group = (g) => policies.filter((p) => p.group === g);

export function Footer() {
  return (
    <Reveal tag="footer" className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <img src={asset('img/logo-full.png')} alt="TBI" width="118" height="40" style={{ height: 40, width: 'auto', marginBottom: 20 }} />
            <p className="muted small" style={{ maxWidth: '34ch' }}>{site.tagline}</p>
            <p className="small" style={{ color: 'var(--grey)', marginBottom: 4 }}>{contact.address}</p>
            <p className="small" style={{ color: 'var(--grey)', marginBottom: 4 }}>
              <a href={`tel:${contact.phoneIntl}`}>{contact.phone}</a> · <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <p className="small"><a href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">Instagram @{contact.instagram}</a></p>
          </div>
          <div>
            <h4>For creators</h4>
            <ul>
              <li><Link to="creators">How TBI works for creators</Link></li>
              <li><Link to="apply">Apply to join</Link></li>
              <li><Link to="creators" anchor="faq">Creator FAQ</Link></li>
              {group('creators').map((p) => <li key={p.slug}><Link to="policy" param={p.slug}>{p.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>For brands</h4>
            <ul>
              <li><Link to="brands">How TBI works for brands</Link></li>
              <li><Link to="brands" anchor="brief">Submit a campaign brief</Link></li>
              <li><Link to="work">Our work</Link></li>
              <li><Link to="production">Video and audio production</Link></li>
              {group('brands').map((p) => <li key={p.slug}><Link to="policy" param={p.slug}>{p.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Policies</h4>
            <ul>
              {group('general').map((p) => <li key={p.slug}><Link to="policy" param={p.slug}>{p.title}</Link></li>)}
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
          <span>TBI will never ask for your passwords or OTPs. <Link to="policy" param="anti-fraud-notice" className="textlink">Check official contacts</Link></span>
          <span>Powered by {site.poweredBy}</span>
        </div>
      </div>
    </Reveal>
  );
}

// Cookie banner required by the Cookie Policy.
export function CookieBanner() {
  const [choice, setChoice] = useState(() => useStored('tbi-cookies', null));
  const [custom, setCustom] = useState(false);
  const [opts, setOpts] = useState({ analytics: false, functional: true, advertising: false });
  if (choice) return null;
  const save = (c) => { store('tbi-cookies', c); setChoice(c); };
  return (
    <div className="cookie" role="region" aria-label="Cookie choices">
      <p>We use necessary cookies to run this site, and optional ones for analytics, saved preferences and ads. <Link to="policy" param="cookie-policy" className="textlink">Cookie Policy</Link></p>
      {custom && (
        <div className="opts">
          <label className="agree"><input type="checkbox" checked disabled /> Strictly necessary (always on)</label>
          {[['analytics', 'Analytics'], ['functional', 'Functional'], ['advertising', 'Advertising']].map(([k, l]) => (
            <label key={k} className="agree"><input type="checkbox" checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} /> {l}</label>
          ))}
        </div>
      )}
      <div className="btns light" style={{ background: 'transparent' }}>
        {custom
          ? <button className="btn" onClick={() => save({ ...opts, at: Date.now() })}>Save choices</button>
          : <button className="btn" onClick={() => save({ analytics: true, functional: true, advertising: true, at: Date.now() })}>Accept all</button>}
        <button className="btn ghost" onClick={() => save({ analytics: false, functional: false, advertising: false, at: Date.now() })}>Reject optional</button>
        {!custom && <button className="btn ghost" onClick={() => setCustom(true)}>Customise</button>}
      </div>
    </div>
  );
}

/* ─── TBI triangle brand mark (subtle signature) ─── */
const MARK = (
  <svg viewBox="0 0 100 88" aria-hidden="true" focusable="false">
    <path d="M50 4 L96 83.67 L4 83.67 Z" />
    <path d="M30.68 68.27 L50 34.81 L58.89 19.4" />
    <path d="M50 34.81 L69.32 68.27 L78.21 83.67" />
    <path d="M69.32 68.27 L30.68 68.27 L12.89 68.27" />
  </svg>
);

/* ─── Full-bleed photo layer ─── */
function HeroMedia({ h }) {
  const images = h.images || [{ image: h.image, alt: h.imageAlt }];
  return (
    <div className={`hero-media${images.length > 1 ? ' hero-media--duo' : ''}`}>
      {h.ready && (
        images.map(({ image, alt }) => (
          <img
            key={image}
            src={asset(image)}
            alt={alt}
            decoding="async"
            fetchpriority="high"
          />
        ))
      )}
      {!h.ready && <div className="hero-fallback" aria-hidden="true"><span className="hero-mark">{MARK}</span></div>}
      <div className="hero-shade" aria-hidden="true" />
    </div>
  );
}

/* ─── CTA buttons ─── */
function HeroCtas({ ctas }) {
  return (
    <div className="btns hero-btns">
      {ctas.map((c, i) => (
        <Link key={c.label} to={c.to} anchor={c.anchor} className={i ? 'btn ghost' : 'btn'}>{c.label}</Link>
      ))}
    </div>
  );
}

/* ─── Hero component: eight distinct editorial compositions ─── */
export function Hero({ id, children }) {
  const h = heroes[id];
  const layout = h.layout;

  /* ── SPLIT (Home): full-bleed photo with copy on the left ── */
  if (layout === 'split') {
    return (
      <section className="hero hero--split" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="hero-sig" aria-hidden="true">{MARK}</div>
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
            {children}
          </div>
        </div>
      </section>
    );
  }

  /* ── FULL-BLEED (About): photo fills hero, text at bottom-left ── */
  if (layout === 'full-bleed') {
    return (
      <section className="hero hero--full-bleed" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <span className="hero-rule" aria-hidden="true" />
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
        </div>
        <div className="hero-sig hero-sig--corner" aria-hidden="true">{MARK}</div>
      </section>
    );
  }

  /* ── ASYMMETRIC (Brands): offset photo, text with angle energy ── */
  if (layout === 'asymmetric') {
    return (
      <section className="hero hero--asymmetric" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
          <div className="hero-accent" aria-hidden="true">
            <span className="hero-line" />
            <span className="hero-mark">{MARK}</span>
          </div>
        </div>
      </section>
    );
  }

  /* ── PORTRAIT (Talent): full-bleed photo with copy on the left ── */
  if (layout === 'portrait') {
    return (
      <section className="hero hero--portrait" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
        </div>
      </section>
    );
  }

  /* ── CENTERED (Creators): full-bleed, all text centered ── */
  if (layout === 'centered') {
    return (
      <section className="hero hero--centered" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
        </div>
      </section>
    );
  }

  /* ── LETTERBOX (Production): cinematic short hero with viewfinder ── */
  if (layout === 'letterbox') {
    return (
      <section className="hero hero--letterbox" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="hero-viewfinder" aria-hidden="true">
          <span /><span /><span /><span />
        </div>
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
        </div>
      </section>
    );
  }

  /* ── TYPE-FIRST (Work): oversized headline dominates ── */
  if (layout === 'type-first') {
    return (
      <section className="hero hero--type-first" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
        </div>
        <div className="hero-sig hero-sig--center" aria-hidden="true">{MARK}</div>
      </section>
    );
  }

  /* ── MINIMAL (Contact): short, clean, contained accent ── */
  if (layout === 'minimal') {
    return (
      <section className="hero hero--minimal" style={{ '--pos': h.pos, '--mpos': h.mpos }}>
        <HeroMedia h={h} />
        <div className="wrap hero-body">
          <div className="hero-copy">
            <h1>{h.title}</h1>
            <p className="lede">{h.lede}</p>
            <HeroCtas ctas={h.ctas} />
          </div>
        </div>
      </section>
    );
  }

  /* Fallback — should never reach here */
  return null;
}

export function PageHead({ hero, title, lede, crumb, light, children }) {
  if (hero) return <Hero id={hero}>{children}</Hero>;
  return (
    <section className={`page-head${light ? ' light' : ''}`}>
      <div className="wrap">
        {crumb}
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

// Photo tile: a real photo if given, otherwise a monogram on TBI triangle linework.
export function Photo({ name, photo, className = '', slot, children }) {
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div className={`ph ${className}`}>
      {photo ? <img className="photo" src={photo} alt={name} loading="lazy" /> : (
        <>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 8 L94 92 L6 92 Z" /><path d="M50 30 L78 84 L22 84 Z" />
          </svg>
          {slot ? <span className="slot">{slot}</span> : <span className="mono" aria-hidden="true">{initials}</span>}
        </>
      )}
      {children}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
    </div>
  );
}

/* ─── Section reveal on scroll ─── */
export function Reveal({ children, className = '', tag: Tag = 'div' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return; }
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <Tag ref={ref} className={`${className} reveal${visible ? ' revealed' : ''}`}>{children}</Tag>;
}

export { href };
