import { Link } from '../router.jsx';
import { PageHead, Faq } from '../components/Layout.jsx';
import { pricing } from '../config.js';
import { creatorSteps, membershipIncludes, creatorPromises, creatorFaq } from '../data/content.js';

export function PriceCard() {
  const p = pricing;
  return (
    <div className="price">
      <div>
        <p className="label" style={{ marginBottom: 0 }}>Founding Creator rate</p>
        <div className="amt">{p.currency} {p.founding.toLocaleString()}<small>/ month</small></div>
        <p className="was">
          Locked for {p.lockMonths} months for the first {p.foundingSpots} approved and paid creators.
          {p.foundingSpotsLeft != null && <> <b style={{ color: 'var(--paper)' }}>{p.foundingSpotsLeft} of {p.foundingSpots} places left.</b></>}
          {' '}Standard rate afterwards: {p.currency} {p.standard.toLocaleString()} / month.
        </p>
        <div className="btns">
          <Link to="apply" className="btn">Apply to join</Link>
          <Link to="policy" param="founding-creator-offer-terms" className="btn ghost">Offer terms</Link>
        </div>
      </div>
      <div>
        <p className="label">Membership includes</p>
        <ul>{membershipIncludes.map((m) => <li key={m}>{m}</li>)}</ul>
      </div>
    </div>
  );
}

export default function Creators() {
  return (
    <>
      <PageHead hero="creators" />

      <section className="band">
        <div className="wrap">
          <PriceCard />
          <p className="muted small" style={{ marginTop: 16, maxWidth: '80ch' }}>
            Membership does not guarantee campaigns, sponsorships, earnings or social media growth. Influencer management, negotiation,
            campaign handling and growth services are separate and may carry their own fees or commission, always agreed in writing first.
          </p>
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          <div className="head-row"><div><h2>How it works</h2><p className="lede">From application to your first campaign.</p></div></div>
          <ol className="steps s4">
            {creatorSteps.map((s, i) => (
              <li key={s.name}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
            <li style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
              <p style={{ fontWeight: 600, color: 'var(--black)' }}>Ready when you are. Applications take about ten minutes.</p>
              <div><Link to="apply" className="btn">Start application</Link></div>
            </li>
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head-row"><div><h2>Our commitments to creators</h2></div><Link to="policy" param="creator-safety-and-dignity-charter" className="btn ghost">Safety and Dignity Charter</Link></div>
          <div className="grid g4">
            {creatorPromises.map((c) => <div className="box" key={c.name}><h3>{c.name}</h3><p className="muted">{c.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band rule" id="faq">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 'clamp(24px,5vw,72px)' }}>
          <div>
            <h2 style={{ marginBottom: 16 }}>Creator FAQ</h2>
            <p className="muted">Anything else? Read the full <Link to="policy" param="creator-subscription-terms" className="textlink">Creator Subscription Terms</Link> or <Link to="contact" className="textlink">contact us</Link>.</p>
            <div className="notice" style={{ marginTop: 28 }}>
              TBI will never ask for your passwords, OTPs or payment to a personal account. <Link to="policy" param="anti-fraud-notice" className="textlink">How to spot a fake TBI message</Link>
            </div>
          </div>
          <Faq items={creatorFaq} />
        </div>
      </section>
    </>
  );
}
