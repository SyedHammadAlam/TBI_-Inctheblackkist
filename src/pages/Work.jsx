import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';
import { work, clients } from '../data/content.js';

export default function Work() {
  return (
    <>
      <PageHead hero="work" />
      <section className="band">
        <div className="wrap">
          {work.map((w) => (
            <article className="case" key={w.slug} id={w.slug}>
              <div>
                <div className="who">
                  {w.logo ? <img src={w.logo} alt="" width="56" height="56" /> : <span className="mono" style={{ width: 56, height: 56, borderRadius: '50%', border: '1px solid var(--line-strong)', display: 'grid', placeItems: 'center', fontFamily: 'var(--head)', fontWeight: 800 }}>D4</span>}
                  <span className="muted small">{w.type}</span>
                </div>
                <h2 style={{ fontSize: 'clamp(28px,3vw,40px)' }}>{w.client}</h2>
              </div>
              <div>
                <dl>
                  <dt>Brief</dt><dd>{w.brief}</dd>
                  <dt>TBI's role</dt><dd>{w.role}</dd>
                  {w.delivered && <><dt>Delivered</dt><dd>{w.delivered}</dd></>}
                </dl>
                {w.figures && <div className="figs">{w.figures.map((f) => <div key={f.l}><b>{f.n}</b><span>{f.l}</span></div>)}</div>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="band light">
        <div className="wrap head-row" style={{ marginBottom: 0 }}>
          <div>
            <h2>Brands we work with</h2>
            <p className="lede">{clients.map((c) => c.name).join(', ')}.</p>
          </div>
          <Link to="brands" anchor="brief" className="btn">Share your brief</Link>
        </div>
      </section>
    </>
  );
}
