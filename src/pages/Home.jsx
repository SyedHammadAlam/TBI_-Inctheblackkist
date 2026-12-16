import { Link } from '../router.jsx';
import { site, pricing, showSampleNotice } from '../config.js';
import { services, process, clients, work } from '../data/content.js';
import { talent } from '../data/talent.js';
import { TalentCard } from './Talent.jsx';
import { Hero, Reveal } from '../components/Layout.jsx';

export default function Home() {
  const featured = talent.slice(0, 3);
  const maxim = work[0];
  return (
    <>
      <Hero id="home" />

      <Reveal tag="section" className="band tight">
        <div className="wrap">
          <p className="partners-label">Brands we’ve worked with</p>
          <div className="clients" aria-label="TBI partners">
            {clients.map((c) => (
              <span className="c" key={c.name}>
                {c.logo ? <img className="client-logo" src={c.logo} alt={c.name} /> : <span className="mono" aria-hidden="true">{c.name[0]}</span>}
                <span>{c.name}</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal tag="section" className="photo-feature">
        <img src="/img/services/campaign.jpg" alt="Creative team shaping a contemporary brand campaign" loading="lazy" />
        <div className="photo-feature-copy">
          <p className="label">One integrated team</p>
          <h2>Strategy meets talent, content and delivery.</h2>
        </div>
      </Reveal>

      <Reveal tag="section" className="band rule">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2>One perception goal. Three talent tiers. One team.</h2>
              <p className="lede">Most influencer marketing agencies hand you a list of creators. TBI starts with how your brand should be perceived, then sources the right talent and produces the content that gets you there — all under one roof.</p>
            </div>
            <Link to="brands" className="btn ghost">How we work with brands</Link>
          </div>
          <div className="svc">
            {services.map((s) => (
              <div key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal tag="section" className="band light">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2>From brand strategy to campaign reporting</h2>
              <p className="lede">Six steps, one accountable team, and a written Campaign Confirmation for every influencer marketing campaign.</p>
            </div>
          </div>
          <ol className="steps">
            {process.map((s, i) => (
              <li key={s.name}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal tag="section" className="band">
        <div className="wrap">
          <div className="head-row">
            <div>
              <p className="label">Case study</p>
              <h2>{maxim.client}</h2>
              <p className="lede" style={{ marginTop: 14 }}>The brief: {maxim.brief.charAt(0).toLowerCase() + maxim.brief.slice(1)}</p>
            </div>
            <Link to="work" className="btn ghost">All work</Link>
          </div>
          <div className="grid g2" style={{ alignItems: 'end' }}>
            <p className="lede" style={{ margin: 0 }}>{maxim.delivered} TBI ran the influencer campaign and produced the video in-house.</p>
            <div className="figs" style={{ marginTop: 0 }}>
              {maxim.figures.map((f) => <div key={f.l}><b>{f.n}</b><span>{f.l}</span></div>)}
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal tag="section" className="band rule">
        <div className="wrap">
          <div className="head-row">
            <div>
              <h2>Talent on the TBI creator network</h2>
              <p className="lede">Vetted influencers, professional models, content creators, musicians and athletes — each reviewed for authenticity and brand-readiness before they go live.</p>
            </div>
            <Link to="talent" className="btn ghost">Browse all talent</Link>
          </div>
          {showSampleNotice && <p className="sample-note">Sample profiles shown while approved creators are added.</p>}
          <div className="talent-grid">
            {featured.map((t) => <TalentCard key={t.slug} t={t} />)}
          </div>
        </div>
      </Reveal>

      <Reveal tag="section" className="split">
        <div className="light">
          <p className="label">For brands & agencies</p>
          <h2>Tell us how you want to be seen.</h2>
          <p className="lede">Send a campaign brief and we will come back with a brand strategy, a curated talent shortlist and a full production plan.</p>
          <Link to="brands" anchor="brief" className="btn">Share your brief</Link>
        </div>
        <div>
          <p className="label">For creators</p>
          <h2>Become a Founding Creator.</h2>
          <p className="lede">
            The first {pricing.foundingSpots} approved creators pay {pricing.currency} {pricing.founding.toLocaleString()} a month,
            locked for {pricing.lockMonths} months. After that, membership is {pricing.currency} {pricing.standard.toLocaleString()}.
          </p>
          <div className="btns">
            <Link to="apply" className="btn">Apply to join</Link>
            <Link to="creators" className="btn ghost">How it works</Link>
          </div>
        </div>
      </Reveal>
    </>
  );
}

export const title = site.name;
