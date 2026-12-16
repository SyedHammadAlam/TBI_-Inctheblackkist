import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';
import { team, tiers } from '../data/content.js';

export default function About() {
  return (
    <>
      <PageHead hero="about" />
      <section className="band">
        <div className="wrap grid g2">
          <div className="box">
            <p className="label">Vision</p>
            <h3 style={{ fontSize: 26 }}>To be the region’s most complete perception management agency, with talent, video and audio under one roof.</h3>
          </div>
          <div className="box">
            <p className="label">Mission</p>
            <h3 style={{ fontSize: 26 }}>To take a brand from “how do we want to be seen?” to finished content, using influencers, models, celebrities and in-house production.</h3>
          </div>
        </div>
      </section>
      <section className="band rule">
        <div className="wrap">
          <div className="head-row"><div><h2>Three talent tiers, one goal</h2></div></div>
          <div className="grid g3">
            {tiers.map((t) => <div className="box" key={t.name}><h3>{t.name}</h3><p className="muted">{t.text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="band light">
        <div className="wrap">
          <div className="head-row"><div><h2>The people behind TBI</h2></div><Link to="contact" className="btn ghost">Get in touch</Link></div>
          <div className="team" id="team">
            {team.map((m) => (
              <figure key={m.name}>
                <img src={m.photo} alt={m.name} loading="lazy" width="600" height="750" />
                <figcaption><b>{m.name}</b><span>{m.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap two-col">
          <div><h2>What we stand for</h2></div>
          <div>
            <p className="lede">We tell creators the truth: membership is not a promise of income. We tell brands the truth: rights, fees and commission are written down before work begins. Nobody on a TBI set is pressured into unsafe or degrading work, and nobody’s face or voice is used for AI without their written consent.</p>
            <div className="btns" style={{ marginTop: 24 }}>
              <Link to="policy" param="creator-safety-and-dignity-charter" className="btn ghost">Safety and Dignity Charter</Link>
              <Link to="policy" param="creator-code-of-conduct" className="btn ghost">Code of Conduct</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
