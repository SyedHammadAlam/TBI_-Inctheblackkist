import { useState } from 'react';
import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';
import { contact } from '../config.js';
import { sendForm, isEmail } from '../lib.js';

const WHO = ['A brand or agency', 'A creator or talent', 'Press', 'Something else'];

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', phone: '', who: '', message: '' });
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const [fail, setFail] = useState('');
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (errs[k]) setErrs({ ...errs, [k]: undefined }); };
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Enter your name.';
    if (!isEmail(f.email)) er.email = 'Enter a valid email address.';
    if (!f.who) er.who = 'Tell us who you are.';
    if (f.message.trim().length < 10) er.message = 'Write a short message (at least 10 characters).';
    setErrs(er);
    if (Object.keys(er).length) return;
    setState('sending'); setFail('');
    try { await sendForm('contact', f); setState('sent'); } catch (x) { setFail(x.message); setState('idle'); }
  }

  return (
    <>
      <PageHead hero="contact" />
      <section className="band">
        <div className="wrap two-col" style={{ alignItems: 'start' }}>
          <div>
            <div className="case" style={{ display: 'block', border: 0, padding: 0 }}>
              <dl>
                <dt>Office</dt><dd>{contact.address}<br /><a className="textlink small" href={map} target="_blank" rel="noreferrer">Open in Google Maps</a></dd>
                <dt>Phone and WhatsApp</dt><dd><a className="textlink" href={`tel:${contact.phoneIntl}`}>{contact.phone}</a> · <a className="textlink" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></dd>
                <dt>Email</dt><dd><a className="textlink" href={`mailto:${contact.email}`}>{contact.email}</a></dd>
                <dt>Instagram</dt><dd><a className="textlink" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noreferrer">@{contact.instagram}</a></dd>
              </dl>
            </div>
            <div className="notice" style={{ marginTop: 32 }}>
              These are TBI’s only official contact details. If someone claiming to be TBI asks for passwords, OTPs or payment to a personal account, do not reply. <Link to="policy" param="anti-fraud-notice" className="textlink">Read the anti-fraud notice</Link>
            </div>
            <div className="btns" style={{ marginTop: 24 }}>
              <Link to="brands" anchor="brief" className="btn">Share a brief</Link>
              <Link to="apply" className="btn ghost">Apply as a creator</Link>
            </div>
          </div>
          {state === 'sent' ? (
            <div className="done"><h3>Message sent</h3><p className="muted" style={{ marginTop: 10 }}>Thanks, {f.name.split(' ')[0]}. We reply to {f.email}, usually within two working days.</p></div>
          ) : (
            <form className="form box" onSubmit={submit} noValidate>
              <h3>Send a message</h3>
              <div className="row2">
                <label className="field"><span>Name</span><input value={f.name} onChange={set('name')} aria-invalid={!!errs.name} autoComplete="name" />{errs.name && <span className="err">{errs.name}</span>}</label>
                <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set('email')} aria-invalid={!!errs.email} autoComplete="email" />{errs.email && <span className="err">{errs.email}</span>}</label>
              </div>
              <div className="row2">
                <label className="field"><span>Phone <em>(optional)</em></span><input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
                <label className="field"><span>I am</span><select value={f.who} onChange={set('who')} aria-invalid={!!errs.who}><option value="">Choose one</option>{WHO.map((w) => <option key={w}>{w}</option>)}</select>{errs.who && <span className="err">{errs.who}</span>}</label>
              </div>
              <label className="field"><span>Message</span><textarea value={f.message} onChange={set('message')} aria-invalid={!!errs.message} />{errs.message && <span className="err">{errs.message}</span>}</label>
              {fail && <p className="err" role="alert">{fail}</p>}
              <div><button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button></div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
