import { useState } from 'react';
import { Link } from '../router.jsx';
import { PageHead, Faq } from '../components/Layout.jsx';
import { services, process, brandFaq, platforms } from '../data/content.js';
import { contact } from '../config.js';
import { sendForm, isEmail, isPhone } from '../lib.js';

const OBJECTIVES = ['Brand awareness', 'Product launch', 'Sales or leads', 'Event promotion', 'Content and video production', 'Something else'];
const TALENT = ['Influencers', 'Models', 'Celebrities', 'Content creators', 'Musicians / DJs', 'Athletes'];
const USAGE = ['Organic social', 'Paid social ads', 'Whitelisting', 'Website / e-commerce', 'Print', 'Outdoor / retail', 'TV / streaming'];
const BUDGETS = ['Under PKR 250,000', 'PKR 250,000 – 750,000', 'PKR 750,000 – 2,000,000', 'Above PKR 2,000,000', 'Not decided yet'];

const BLANK = {
  company: '', person: '', email: '', phone: '', website: '',
  objective: '', product: '', audience: '', talent: [], services: [], platforms: [], deliverables: '',
  start: '', deadline: '', location: '', budget: '', usage: [], exclusivity: '', claims: '', privacy: false,
};

function Brief() {
  const [f, setF] = useState(BLANK);
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const [fail, setFail] = useState('');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }); };
  const tog = (k, v) => setF({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });
  const E = ({ k }) => (errs[k] ? <span className="err">{errs[k]}</span> : null);

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!f.company.trim()) er.company = 'Enter your brand or company name.';
    if (!f.person.trim()) er.person = 'Enter a contact person.';
    if (!isEmail(f.email)) er.email = 'Enter a valid email address.';
    if (!isPhone(f.phone)) er.phone = 'Enter a phone number with at least 10 digits.';
    if (!f.objective) er.objective = 'Choose an objective.';
    if (!f.product.trim()) er.product = 'Tell us what the campaign is for.';
    if (!f.privacy) er.privacy = 'Please confirm to send your brief.';
    if (f.start && f.deadline && f.deadline < f.start) er.deadline = 'The deadline is before the start date.';
    setErrs(er);
    if (Object.keys(er).length) { document.querySelector('[aria-invalid="true"], .err')?.scrollIntoView({ block: 'center' }); return; }
    setState('sending'); setFail('');
    try { await sendForm('brief', f); setState('sent'); }
    catch (x) { setFail(x.message); setState('idle'); }
  }

  if (state === 'sent') {
    return (
      <div className="done">
        <h2 style={{ fontSize: 32, marginBottom: 12 }}>Brief received</h2>
        <p className="lede" style={{ marginBottom: 20 }}>Thanks, {f.person.split(' ')[0]}. {contact.briefsContact} will review it and come back to {f.email} with an approach and next steps.</p>
        <button className="btn ghost" onClick={() => { setF(BLANK); setState('idle'); }}>Send another brief</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <fieldset className="fieldset">
        <legend style={{ fontSize: 20, fontFamily: 'var(--head)', marginBottom: 6 }}>Your brand</legend>
        <div className="row2">
          <label className="field"><span>Brand or company</span><input value={f.company} onChange={set('company')} aria-invalid={!!errs.company} autoComplete="organization" /><E k="company" /></label>
          <label className="field"><span>Contact person</span><input value={f.person} onChange={set('person')} aria-invalid={!!errs.person} autoComplete="name" /><E k="person" /></label>
        </div>
        <div className="row2">
          <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set('email')} aria-invalid={!!errs.email} autoComplete="email" /><E k="email" /></label>
          <label className="field"><span>Phone</span><input type="tel" value={f.phone} onChange={set('phone')} aria-invalid={!!errs.phone} autoComplete="tel" /><E k="phone" /></label>
        </div>
        <label className="field"><span>Website or social links <em>(optional)</em></span><input value={f.website} onChange={set('website')} /></label>
      </fieldset>

      <fieldset className="fieldset" style={{ marginTop: 16 }}>
        <legend style={{ fontSize: 20, fontFamily: 'var(--head)', marginBottom: 6 }}>The campaign</legend>
        <div className="row2">
          <label className="field"><span>Objective</span>
            <select value={f.objective} onChange={set('objective')} aria-invalid={!!errs.objective}><option value="">Choose one</option>{OBJECTIVES.map((o) => <option key={o}>{o}</option>)}</select><E k="objective" />
          </label>
          <label className="field"><span>Budget range <em>(optional)</em></span>
            <select value={f.budget} onChange={set('budget')}><option value="">Choose a range</option>{BUDGETS.map((o) => <option key={o}>{o}</option>)}</select>
          </label>
        </div>
        <label className="field"><span>Product or service</span><textarea value={f.product} onChange={set('product')} aria-invalid={!!errs.product} style={{ minHeight: 90 }} placeholder="What are we promoting, and how do you want people to see it?" /><E k="product" /></label>
        <label className="field"><span>Target audience <em>(optional)</em></span><input value={f.audience} onChange={set('audience')} placeholder="For example: mothers 25–40 in Karachi" /></label>
        <div className="field"><span>Talent you are considering <em>(optional)</em></span>
          <div className="checks">{TALENT.map((t) => <label key={t} className="check"><input type="checkbox" checked={f.talent.includes(t)} onChange={() => tog('talent', t)} />{t}</label>)}</div>
        </div>
        <div className="field"><span>What you need from us <em>(optional)</em></span>
          <div className="checks">{services.map((s) => <label key={s.name} className="check"><input type="checkbox" checked={f.services.includes(s.name)} onChange={() => tog('services', s.name)} />{s.name}</label>)}</div>
        </div>
        <div className="field"><span>Platforms <em>(optional)</em></span>
          <div className="checks">{platforms.map((p) => <label key={p} className="check"><input type="checkbox" checked={f.platforms.includes(p)} onChange={() => tog('platforms', p)} />{p}</label>)}</div>
        </div>
        <label className="field"><span>Deliverables <em>(optional)</em></span><input value={f.deliverables} onChange={set('deliverables')} placeholder="For example: 10 reels, 30 stories, one 30-second DVC" /></label>
        <div className="row2">
          <label className="field"><span>Start date <em>(optional)</em></span><input type="date" value={f.start} onChange={set('start')} /></label>
          <label className="field"><span>Deadline <em>(optional)</em></span><input type="date" value={f.deadline} onChange={set('deadline')} aria-invalid={!!errs.deadline} /><E k="deadline" /></label>
        </div>
        <label className="field"><span>Location <em>(optional)</em></span><input value={f.location} onChange={set('location')} placeholder="City, or remote" /></label>
      </fieldset>

      <fieldset className="fieldset" style={{ marginTop: 16 }}>
        <legend style={{ fontSize: 20, fontFamily: 'var(--head)', marginBottom: 6 }}>Rights and requirements</legend>
        <div className="field"><span>How will you use the content? <em>(optional)</em></span>
          <div className="checks">{USAGE.map((u) => <label key={u} className="check"><input type="checkbox" checked={f.usage.includes(u)} onChange={() => tog('usage', u)} />{u}</label>)}</div>
          <small>Each use is priced and agreed before work starts. See the <Link to="policy" param="content-usage-rights-schedule" className="textlink">Content Usage Rights Schedule</Link>.</small>
        </div>
        <div className="row2">
          <label className="field"><span>Exclusivity <em>(optional)</em></span><input value={f.exclusivity} onChange={set('exclusivity')} placeholder="Category and period, if any" /></label>
          <label className="field"><span>Claims or restrictions <em>(optional)</em></span><input value={f.claims} onChange={set('claims')} placeholder="Required disclosures, claims to avoid" /></label>
        </div>
        <label className="agree"><input type="checkbox" checked={f.privacy} onChange={set('privacy')} /><span>I agree to TBI using these details to respond to my brief, as set out in the <Link to="policy" param="privacy-policy" className="textlink" target="_blank">Privacy Policy</Link>. <E k="privacy" /></span></label>
      </fieldset>
      {fail && <p className="err" role="alert">{fail}</p>}
      <div><button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending brief…' : 'Send brief'}</button></div>
    </form>
  );
}

export default function Brands() {
  return (
    <>
      <PageHead hero="brands" />

      <section className="photo-feature photo-feature--brand">
        <img src="/img/brands/event.jpg" alt="Presenter speaking to an audience at a live event" loading="lazy" />
        <div className="photo-feature-copy">
          <p className="label">Brand experiences</p>
          <h2>Turn attention into lasting perception.</h2>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head-row"><div><h2>Briefs we take</h2></div></div>
          <div className="svc">
            {services.map((s) => <div key={s.name}><h3>{s.name}</h3><p>{s.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band light">
        <div className="wrap">
          <div className="head-row"><div><h2>How a campaign runs</h2><p className="lede">Final talent selection always stays with you. Payment is never tied to sales unless we agree that in writing.</p></div></div>
          <ol className="steps">
            {process.map((s, i) => <li key={s.name}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: 'clamp(24px,5vw,72px)' }}>
          <div>
            <h2 style={{ marginBottom: 16 }}>Clear terms, safe sets</h2>
            <p className="muted">Every booking is covered by our <Link to="policy" param="brand-and-client-terms" className="textlink">Brand and Client Terms</Link>, a signed Campaign Confirmation and the creator safety standards in our <Link to="policy" param="creator-safety-and-dignity-charter" className="textlink">Safety and Dignity Charter</Link>.</p>
          </div>
          <Faq items={brandFaq} />
        </div>
      </section>

      <section className="band light" id="brief">
        <div className="wrap brief-grid">
          <div className="brief-side">
            <h2 style={{ marginBottom: 16 }}>Share your brief</h2>
            <p className="lede">Tell us what you are launching and how you want to be seen. We come back with an approach, a talent shortlist and a production plan.</p>
            <p className="muted" style={{ marginTop: 24 }}>Prefer to talk? {contact.briefsContact}<br /><a href={`mailto:${contact.email}`} className="textlink">{contact.email}</a> · <a href={`tel:${contact.phoneIntl}`} className="textlink nowrap">{contact.phone}</a></p>
          </div>
          <div><Brief /></div>
        </div>
      </section>
    </>
  );
}
