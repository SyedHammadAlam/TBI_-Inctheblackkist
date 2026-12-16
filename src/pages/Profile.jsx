import { useState } from 'react';
import { Link } from '../router.jsx';
import { Photo } from '../components/Layout.jsx';
import { talent, fmtFollowers, totalReach } from '../data/talent.js';
import { showSampleNotice } from '../config.js';
import { TalentCard } from './Talent.jsx';
import { sendForm, isEmail } from '../lib.js';
import NotFound from './NotFound.jsx';

const URLS = {
  Instagram: (h) => `https://instagram.com/${h}`,
  TikTok: (h) => `https://tiktok.com/@${h}`,
  YouTube: (h) => `https://youtube.com/@${h}`,
  Facebook: (h) => `https://facebook.com/${h}`,
  X: (h) => `https://x.com/${h}`,
  Snapchat: (h) => `https://snapchat.com/add/${h}`,
};

function Enquiry({ t }) {
  const [f, setF] = useState({ name: '', company: '', email: '', phone: '', message: '' });
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const [fail, setFail] = useState('');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }); };
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Enter your name.';
    if (!f.company.trim()) er.company = 'Enter your brand or company.';
    if (!isEmail(f.email)) er.email = 'Enter a valid email address.';
    setErrs(er);
    if (Object.keys(er).length) return;
    setState('sending'); setFail('');
    try { await sendForm('enquiry', { ...f, talent: t.name, talent_slug: t.slug }); setState('sent'); }
    catch (x) { setFail(x.message); setState('idle'); }
  };
  if (state === 'sent') {
    return (
      <div className="done">
        <h3>Enquiry sent</h3>
        <p className="muted" style={{ marginTop: 10 }}>Thanks, {f.name.split(' ')[0]}. The TBI team will confirm {t.name}'s availability and rates and reply by email, usually within two working days.</p>
      </div>
    );
  }
  return (
    <form className="form box" onSubmit={submit} noValidate>
      <div>
        <h3>Enquire about {t.name}</h3>
        <p className="muted small" style={{ margin: '6px 0 0' }}>Bookings go through TBI, so terms, fees and usage rights are agreed in writing before any work starts.</p>
      </div>
      <div className="row2">
        <label className="field"><span>Your name</span><input value={f.name} onChange={set('name')} aria-invalid={!!errs.name} autoComplete="name" />{errs.name && <span className="err">{errs.name}</span>}</label>
        <label className="field"><span>Brand or company</span><input value={f.company} onChange={set('company')} aria-invalid={!!errs.company} autoComplete="organization" />{errs.company && <span className="err">{errs.company}</span>}</label>
      </div>
      <div className="row2">
        <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set('email')} aria-invalid={!!errs.email} autoComplete="email" />{errs.email && <span className="err">{errs.email}</span>}</label>
        <label className="field"><span>Phone <em>(optional)</em></span><input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
      </div>
      <label className="field"><span>What do you have in mind? <em>(optional)</em></span><textarea value={f.message} onChange={set('message')} placeholder="Campaign, dates, deliverables and budget range" /></label>
      {fail && <p className="err" role="alert">{fail}</p>}
      <div><button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send enquiry'}</button></div>
    </form>
  );
}

export default function Profile({ slug }) {
  const t = talent.find((x) => x.slug === slug);
  if (!t) return <NotFound what="profile" />;
  const related = talent.filter((x) => x.slug !== t.slug && x.category === t.category).concat(talent.filter((x) => x.category !== t.category)).slice(0, 3);
  const facts = [
    ['Category', t.category], ['City', t.city], ['Niches', t.niches.join(', ')],
    ['Languages', t.languages.join(', ')], ['Total audience', fmtFollowers(totalReach(t))],
    ...Object.entries(t.stats || {}),
  ];
  return (
    <>
      <section className="band">
        <div className="wrap">
          <Link to="talent" className="crumb">← All talent</Link>
          {showSampleNotice && <p className="sample-note">Sample profile shown while approved creators are added.</p>}
          <div className="profile">
            <div>
              <Photo name={t.name} photo={t.photo}>{t.founding && <span className="badge">Founding Creator</span>}</Photo>
              <div className="folio">
                {(t.portfolio || [null, null, null]).map((src, i) => (
                  <Photo key={i} name={`${t.name} portfolio ${i + 1}`} photo={src} slot={src ? null : 'Portfolio'} />
                ))}
              </div>
            </div>
            <div>
              <h1 style={{ fontSize: 'clamp(36px,4.6vw,56px)', marginBottom: 14 }}>{t.name}</h1>
              <p className="lede">{t.bio}</p>
              <dl className="facts">
                {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <table className="plats">
                <thead><tr><th>Platform</th><th>Handle</th><th className="num">Followers</th></tr></thead>
                <tbody>
                  {t.platforms.map((p) => (
                    <tr key={p.name}>
                      <td>{p.name}</td>
                      <td>{showSampleNotice || !URLS[p.name] ? `@${p.handle}` : <a className="textlink" href={URLS[p.name](p.handle)} target="_blank" rel="noreferrer">@{p.handle}</a>}</td>
                      <td className="num">{fmtFollowers(p.followers)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Enquiry t={t} />
            </div>
          </div>
        </div>
      </section>
      <section className="band rule">
        <div className="wrap">
          <div className="head-row"><h2>You may also consider</h2><Link to="talent" className="btn ghost">All talent</Link></div>
          <div className="talent-grid">{related.map((x) => <TalentCard key={x.slug} t={x} />)}</div>
        </div>
      </section>
    </>
  );
}
