import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';
import { categories, platforms, cities } from '../data/content.js';
import { pricing, contact } from '../config.js';
import { sendForm, isEmail, isPhone, ageFrom, useStored, store } from '../lib.js';

const STEPS = ['About you', 'Platforms and audience', 'Portfolio', 'Review and agree'];
const BLANK = {
  name: '', email: '', phone: '', city: '', dob: '',
  guardianName: '', guardianRelation: '', guardianPhone: '', guardianEmail: '',
  categories: [], niches: '', languages: '', platforms: [{ name: 'Instagram', handle: '', followers: '' }],
  audience: '', rates: '', links: '', bio: '',
  accurate: false, terms: false, offer: false, privacy: false, guardianOk: false, marketing: false,
};
const MAX_FILES = 10;
const MAX_MB = 25;

export default function Apply() {
  const [f, setF] = useState(() => ({ ...BLANK, ...useStored('tbi-apply-draft', {}), accurate: false, terms: false, offer: false, privacy: false, guardianOk: false }));
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState([]);
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const [fail, setFail] = useState('');
  const top = useRef(null);
  const age = ageFrom(f.dob);
  const minor = age != null && age < 18;

  useEffect(() => {
    const { accurate, terms, offer, privacy, guardianOk, ...draft } = f;
    store('tbi-apply-draft', draft);
  }, [f]);

  const previews = useMemo(() => files.map((file) => ({ file, url: URL.createObjectURL(file) })), [files]);
  useEffect(() => () => previews.forEach((p) => URL.revokeObjectURL(p.url)), [previews]);

  const set = (k) => (e) => { setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }); };
  const toggleCat = (c) => setErrs({ ...errs, categories: undefined }) || setF({ ...f, categories: f.categories.includes(c) ? f.categories.filter((x) => x !== c) : [...f.categories, c].slice(0, 3) });
  const setPlat = (i, k, v) => setErrs({ ...errs, platforms: undefined }) || setF({ ...f, platforms: f.platforms.map((p, j) => (j === i ? { ...p, [k]: v } : p)) });

  function validate(s) {
    const e = {};
    if (s === 0) {
      if (!f.name.trim()) e.name = 'Enter your full name.';
      if (!isEmail(f.email)) e.email = 'Enter a valid email address.';
      if (!isPhone(f.phone)) e.phone = 'Enter a phone number with at least 10 digits.';
      if (!f.city) e.city = 'Choose your city.';
      if (!f.dob) e.dob = 'Enter your date of birth.';
      else if (age < 13 || age > 100) e.dob = 'Check your date of birth. Creators must be at least 13 to apply with a guardian.';
      if (minor) {
        if (!f.guardianName.trim()) e.guardianName = 'Enter your parent or guardian’s name.';
        if (!f.guardianRelation.trim()) e.guardianRelation = 'Enter their relationship to you.';
        if (!isPhone(f.guardianPhone)) e.guardianPhone = 'Enter their phone number.';
        if (!isEmail(f.guardianEmail)) e.guardianEmail = 'Enter their email address.';
      }
    }
    if (s === 1) {
      if (!f.categories.length) e.categories = 'Choose at least one category.';
      const filled = f.platforms.filter((p) => p.handle.trim());
      if (!filled.length) e.platforms = 'Add at least one social profile.';
      else if (filled.some((p) => !(Number(p.followers) >= 0) || p.followers === '')) e.platforms = 'Add a follower count for each profile.';
      if (!f.audience.trim()) e.audience = 'Describe your main audience.';
    }
    if (s === 2) {
      if (f.bio.trim().length < 40) e.bio = 'Write at least 40 characters about yourself.';
      if (!files.length && !f.links.trim()) e.files = 'Upload at least one photo or video, or add a portfolio link.';
    }
    if (s === 3) {
      ['accurate', 'terms', 'offer', 'privacy'].forEach((k) => { if (!f[k]) e[k] = 'Required to apply.'; });
      if (minor && !f.guardianOk) e.guardianOk = 'Your parent or guardian must confirm.';
    }
    setErrs(e);
    return !Object.keys(e).length;
  }

  const go = (n) => { setStep(n); top.current?.scrollIntoView({ block: 'start' }); };
  const next = () => { if (validate(step)) go(step + 1); };

  function addFiles(list) {
    const ok = [...list].filter((x) => /^(image|video)\//.test(x.type));
    const tooBig = ok.filter((x) => x.size > MAX_MB * 1024 * 1024);
    const keep = ok.filter((x) => x.size <= MAX_MB * 1024 * 1024);
    const merged = [...files, ...keep].slice(0, MAX_FILES);
    setFiles(merged);
    const msg = [];
    if (tooBig.length) msg.push(`${tooBig.length} file${tooBig.length > 1 ? 's are' : ' is'} over ${MAX_MB} MB and ${tooBig.length > 1 ? 'were' : 'was'} skipped.`);
    if (ok.length < list.length) msg.push('Only photos and videos can be uploaded.');
    if (files.length + keep.length > MAX_FILES) msg.push(`You can upload up to ${MAX_FILES} files.`);
    setErrs({ ...errs, files: msg.join(' ') || undefined });
  }

  async function submit(e) {
    e.preventDefault();
    if (!validate(3)) return;
    setState('sending'); setFail('');
    try {
      await sendForm('application', { ...f, age, minor, platforms: f.platforms.filter((p) => p.handle.trim()), portfolio: files });
      store('tbi-apply-draft', {});
      setState('sent');
      top.current?.scrollIntoView({ block: 'start' });
    } catch (x) { setFail(x.message); setState('idle'); }
  }

  if (state === 'sent') {
    return (
      <>
        <PageHead title="Application received" lede={`Thank you, ${f.name.split(' ')[0]}. We review every application by hand, usually within five working days.`} />
        <section className="band" ref={top}>
          <div className="wrap" style={{ maxWidth: 860, marginInline: 'auto' }}>
            <ol className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }}>
              <li><span className="n">01</span><h3>We review</h3><p>We check your profiles, audience and portfolio for authenticity, quality and fit.</p></li>
              <li><span className="n">02</span><h3>You hear back</h3><p>We email {f.email} with a decision. We may ask for more information first.</p></li>
              <li><span className="n">03</span><h3>You subscribe</h3><p>If approved, you get an official payment link. Your Founding Creator place is secured once payment is received.</p></li>
            </ol>
            <div className="notice" style={{ marginTop: 24 }}>
              Only pay through official TBI invoices or payment links. We will never ask for your passwords, OTPs or payment to a personal account.
              If anything looks wrong, call {contact.phone} first. <Link to="policy" param="anti-fraud-notice" className="textlink">Anti-fraud notice</Link>
            </div>
            {minor && <p className="muted" style={{ marginTop: 20 }}>Because you are under 18, we will also send {f.guardianName} a Parent/Guardian Consent form to sign before any profile goes live.</p>}
            <div className="btns" style={{ marginTop: 28 }}><Link to="creators" className="btn ghost">Back to For creators</Link><Link to="home" className="btn">Go to homepage</Link></div>
          </div>
        </section>
      </>
    );
  }

  const E = ({ k }) => (errs[k] ? <span className="err">{errs[k]}</span> : null);

  return (
    <>
      <PageHead
        title="Apply to the TBI Creator Network"
        lede={`Applications are reviewed by hand. The first ${pricing.foundingSpots} creators who are approved and pay lock in ${pricing.currency} ${pricing.founding.toLocaleString()} a month for ${pricing.lockMonths} months.`}
      />
      <section className="band" ref={top}>
        <div className="wrap" style={{ maxWidth: 860, marginInline: 'auto' }}>
          <ol className="stepper">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined} className={i < step ? 'ok' : ''}><b>{i + 1}</b><span>{s}</span></li>
            ))}
          </ol>

          <form className="form" onSubmit={step === 3 ? submit : (e) => { e.preventDefault(); next(); }} noValidate>
            {step === 0 && (
              <>
                <label className="field"><span>Full name</span><input value={f.name} onChange={set('name')} aria-invalid={!!errs.name} autoComplete="name" /><E k="name" /></label>
                <div className="row2">
                  <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set('email')} aria-invalid={!!errs.email} autoComplete="email" /><E k="email" /></label>
                  <label className="field"><span>Phone (WhatsApp)</span><input type="tel" value={f.phone} onChange={set('phone')} aria-invalid={!!errs.phone} autoComplete="tel" placeholder="03XX XXXXXXX" /><E k="phone" /></label>
                </div>
                <div className="row2">
                  <label className="field"><span>City</span>
                    <select value={f.city} onChange={set('city')} aria-invalid={!!errs.city}><option value="">Choose a city</option>{cities.map((c) => <option key={c}>{c}</option>)}</select><E k="city" />
                  </label>
                  <label className="field"><span>Date of birth</span><input type="date" value={f.dob} onChange={set('dob')} aria-invalid={!!errs.dob} max={new Date().toLocaleDateString('en-CA')} /><E k="dob" /></label>
                </div>
                {minor && (
                  <fieldset className="fieldset notice">
                    <legend style={{ padding: '0 6px' }}>Parent or guardian details</legend>
                    <p className="muted small" style={{ margin: 0 }}>You are under 18, so a parent or legal guardian must apply with you and sign a consent form before your profile can go live.</p>
                    <div className="row2">
                      <label className="field"><span>Their full name</span><input value={f.guardianName} onChange={set('guardianName')} aria-invalid={!!errs.guardianName} /><E k="guardianName" /></label>
                      <label className="field"><span>Relationship to you</span><input value={f.guardianRelation} onChange={set('guardianRelation')} aria-invalid={!!errs.guardianRelation} placeholder="Mother, father, guardian" /><E k="guardianRelation" /></label>
                    </div>
                    <div className="row2">
                      <label className="field"><span>Their phone</span><input type="tel" value={f.guardianPhone} onChange={set('guardianPhone')} aria-invalid={!!errs.guardianPhone} /><E k="guardianPhone" /></label>
                      <label className="field"><span>Their email</span><input type="email" value={f.guardianEmail} onChange={set('guardianEmail')} aria-invalid={!!errs.guardianEmail} /><E k="guardianEmail" /></label>
                    </div>
                  </fieldset>
                )}
              </>
            )}

            {step === 1 && (
              <>
                <fieldset className="fieldset">
                  <legend>Category <em>(choose up to 3)</em></legend>
                  <div className="checks">
                    {categories.map((c) => (
                      <label key={c} className="check"><input type="checkbox" checked={f.categories.includes(c)} onChange={() => toggleCat(c)} />{c}</label>
                    ))}
                  </div>
                  <E k="categories" />
                </fieldset>
                <div className="row2">
                  <label className="field"><span>Niches <em>(optional)</em></span><input value={f.niches} onChange={set('niches')} placeholder="Beauty, food, cricket, tech…" /></label>
                  <label className="field"><span>Languages you create in <em>(optional)</em></span><input value={f.languages} onChange={set('languages')} placeholder="Urdu, English, Sindhi…" /></label>
                </div>
                <fieldset className="fieldset">
                  <legend>Social profiles</legend>
                  <span className="hint">Use your real, current follower counts. We check them, and inflated numbers lead to rejection.</span>
                  {f.platforms.map((p, i) => (
                    <div className="plat-row" key={i}>
                      <select value={p.name} onChange={(e) => setPlat(i, 'name', e.target.value)} aria-label={`Platform ${i + 1}`}>{platforms.map((x) => <option key={x}>{x}</option>)}</select>
                      <input value={p.handle} onChange={(e) => setPlat(i, 'handle', e.target.value.replace(/^@/, ''))} placeholder="@handle" aria-label={`Handle ${i + 1}`} />
                      <input type="number" min="0" inputMode="numeric" value={p.followers} onChange={(e) => setPlat(i, 'followers', e.target.value)} placeholder="Followers" aria-label={`Followers ${i + 1}`} />
                      <button type="button" aria-label={`Remove profile ${i + 1}`} onClick={() => setF({ ...f, platforms: f.platforms.length > 1 ? f.platforms.filter((_, j) => j !== i) : [{ name: 'Instagram', handle: '', followers: '' }] })}>×</button>
                    </div>
                  ))}
                  {f.platforms.length < 6 && <div><button type="button" className="btn ghost" onClick={() => setF({ ...f, platforms: [...f.platforms, { name: platforms.find((x) => !f.platforms.some((p) => p.name === x)) || 'Instagram', handle: '', followers: '' }] })}>Add another profile</button></div>}
                  <E k="platforms" />
                </fieldset>
                <label className="field"><span>Your main audience</span><textarea value={f.audience} onChange={set('audience')} aria-invalid={!!errs.audience} placeholder="For example: women 22–35 in Karachi and Lahore, mostly young mothers" /><E k="audience" /></label>
                <label className="field"><span>Your usual rates <em>(optional)</em></span><input value={f.rates} onChange={set('rates')} placeholder="For example: PKR 25,000 per reel, PKR 8,000 per story" /><small>Only shared with brands when you agree to a campaign.</small></label>
              </>
            )}

            {step === 2 && (
              <>
                <label className="field"><span>Short bio</span><textarea value={f.bio} onChange={set('bio')} aria-invalid={!!errs.bio} maxLength={600} placeholder="Who you are, what you create and the brands you have worked with" /><small>{f.bio.trim().length} / 600 characters</small><E k="bio" /></label>
                <div className="field">
                  <span>Photos and videos <em>(up to {MAX_FILES} files, {MAX_MB} MB each)</em></span>
                  <label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
                    <input type="file" accept="image/*,video/*" multiple onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }} />
                    <b>Choose files or drop them here</b>
                    <span className="muted small">Recent, high-quality work. At least one clear photo of you.</span>
                  </label>
                  {!!previews.length && (
                    <div className="uploads">
                      {previews.map((p, i) => (
                        <figure key={p.url}>
                          {p.file.type.startsWith('image/') ? <img src={p.url} alt={p.file.name} /> : <video src={p.url} muted />}
                          <button type="button" aria-label={`Remove ${p.file.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>×</button>
                        </figure>
                      ))}
                    </div>
                  )}
                  <E k="files" />
                </div>
                <label className="field"><span>Portfolio links <em>(optional)</em></span><textarea value={f.links} onChange={set('links')} style={{ minHeight: 90 }} placeholder="Drive folder, website, Behance, past campaign posts — one per line" /></label>
              </>
            )}

            {step === 3 && (
              <>
                <div className="box">
                  <h3 style={{ marginBottom: 14 }}>Check your details</h3>
                  <dl className="facts" style={{ margin: 0 }}>
                    {[
                      ['Name', f.name], ['Email', f.email], ['Phone', f.phone], ['City', f.city], ['Age', age],
                      ['Categories', f.categories.join(', ')],
                      ['Profiles', f.platforms.filter((p) => p.handle).map((p) => `${p.name} @${p.handle}`).join(', ')],
                      ['Uploads', `${files.length} file${files.length === 1 ? '' : 's'}`],
                    ].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || '—'}</dd></div>)}
                  </dl>
                  <div className="btns" style={{ marginTop: 16 }}>
                    {STEPS.slice(0, 3).map((s, i) => <button type="button" key={s} className="btn ghost" onClick={() => go(i)}>Edit {s.toLowerCase()}</button>)}
                  </div>
                </div>
                <fieldset className="fieldset">
                  <legend>Agreements</legend>
                  <label className="agree"><input type="checkbox" checked={f.accurate} onChange={set('accurate')} /><span>The information and follower numbers I have given are true, and I own or have the right to use everything I uploaded. <E k="accurate" /></span></label>
                  <label className="agree"><input type="checkbox" checked={f.terms} onChange={set('terms')} /><span>I have read and accept the <Link to="policy" param="creator-subscription-agreement" className="textlink" target="_blank">Creator Subscription Agreement</Link>, <Link to="policy" param="creator-subscription-terms" className="textlink" target="_blank">Creator Subscription Terms</Link> and <Link to="policy" param="creator-code-of-conduct" className="textlink" target="_blank">Code of Conduct</Link>. <E k="terms" /></span></label>
                  <label className="agree"><input type="checkbox" checked={f.offer} onChange={set('offer')} /><span>I understand the <Link to="policy" param="founding-creator-offer-terms" className="textlink" target="_blank">Founding Creator Offer Terms</Link>: applying does not secure a place, and membership does not guarantee campaigns or income. <E k="offer" /></span></label>
                  <label className="agree"><input type="checkbox" checked={f.privacy} onChange={set('privacy')} /><span>I have read the <Link to="policy" param="creator-application-privacy-notice" className="textlink" target="_blank">Creator Application Privacy Notice</Link> and agree to TBI reviewing my application and public profiles. <E k="privacy" /></span></label>
                  {minor && <label className="agree"><input type="checkbox" checked={f.guardianOk} onChange={set('guardianOk')} /><span>My parent or guardian, {f.guardianName || 'named above'}, has read these terms and agrees to this application. <E k="guardianOk" /></span></label>}
                  <label className="agree"><input type="checkbox" checked={f.marketing} onChange={set('marketing')} /><span className="muted">Optional: send me TBI news and opportunities by email or WhatsApp. This does not affect my application.</span></label>
                </fieldset>
                {fail && <p className="err" role="alert">{fail}</p>}
              </>
            )}

            <div className="btns" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--line)', paddingTop: 24 }}>
              {step > 0 ? <button type="button" className="btn ghost" onClick={() => go(step - 1)}>Back</button> : <span />}
              {step < 3
                ? <button className="btn">Continue to {STEPS[step + 1].toLowerCase()}</button>
                : <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending application…' : 'Submit application'}</button>}
            </div>
            <p className="muted small" style={{ margin: 0 }}>Your answers are saved on this device as you go, except uploads and agreements.</p>
          </form>
        </div>
      </section>
    </>
  );
}
