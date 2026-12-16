import { useEffect, useRef } from 'react';
import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';
import policies from '../data/policies.json';
import { policyContacts } from '../config.js';
import NotFound from './NotFound.jsx';

const GROUPS = [['creators', 'For creators'], ['brands', 'For brands'], ['general', 'Website and policies']];
const fill = (html) => html.replace(/\{\{(\w+)\}\}/g, (_, k) => (policyContacts[k] ?? `[${k}]`).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])));

function PolicyNav({ slug }) {
  return (
    <nav className="policy-nav" aria-label="Policies">
      {GROUPS.map(([g, label]) => (
        <div key={g}>
          <b>{label}</b>
          {policies.filter((p) => p.group === g).map((p) => (
            <Link key={p.slug} to="policy" param={p.slug} aria-current={p.slug === slug ? 'page' : undefined}>{p.title}</Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

export function Policies() {
  return (
    <>
      <PageHead light title="Terms and policies" lede="How TBI works with creators and brands, and how we handle your information." />
      <section className="band light">
        <div className="wrap grid g3">
          {GROUPS.map(([g, label]) => (
            <div key={g} className="box">
              <h3 style={{ marginBottom: 14 }}>{label}</h3>
              {policies.filter((p) => p.group === g).map((p) => <p key={p.slug} style={{ margin: '0 0 8px' }}><Link to="policy" param={p.slug} className="textlink" style={{ fontWeight: 500 }}>{p.title}</Link></p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function Policy({ slug }) {
  const p = policies.find((x) => x.slug === slug);
  const doc = useRef(null);
  useEffect(() => {
    // Label table cells for the stacked mobile layout.
    doc.current?.querySelectorAll('table.stack').forEach((t) => {
      const heads = [...t.querySelectorAll('thead th')].map((th) => th.textContent);
      t.querySelectorAll('tbody tr').forEach((tr) => [...tr.cells].forEach((td, i) => td.setAttribute('data-l', heads[i] || '')));
    });
  }, [slug]);
  if (!p) return <NotFound what="policy" />;
  return (
    <>
      <PageHead light title={p.title} lede={p.intro} crumb={<Link to="policies" className="crumb">Terms and policies</Link>} />
      <section className="band light">
        <div className="wrap policy-layout">
          <PolicyNav slug={slug} />
          <article className="doc" ref={doc}>
            <div dangerouslySetInnerHTML={{ __html: fill(p.html) }} />
            <p className="small" style={{ color: 'var(--dim)', marginTop: 40, borderTop: '1px solid var(--line-dark)', paddingTop: 16 }}>
              Effective {policyContacts.agreementDate}. Questions about this page: <a className="textlink" href={`mailto:${policyContacts.officialEmail}`}>{policyContacts.officialEmail}</a>
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
