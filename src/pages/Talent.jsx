import { useMemo, useState } from 'react';
import { Link } from '../router.jsx';
import { PageHead, Photo } from '../components/Layout.jsx';
import { talent, fmtFollowers, totalReach } from '../data/talent.js';
import { showSampleNotice } from '../config.js';
import { useStored, store } from '../lib.js';

export function TalentCard({ t }) {
  const top = [...t.platforms].sort((a, b) => b.followers - a.followers).slice(0, 2);
  return (
    <Link to="profile" param={t.slug} className="tcard">
      <Photo name={t.name} photo={t.photo}>{t.founding && <span className="badge">Founding Creator</span>}</Photo>
      <div className="meta">
        <h3>{t.name}</h3>
        <div className="sub">{t.category} · {t.city}</div>
        <div className="reach">
          {top.map((p) => <span key={p.name}>{p.name} <b>{fmtFollowers(p.followers)}</b></span>)}
        </div>
      </div>
    </Link>
  );
}

export default function Talent() {
  const cats = useMemo(() => ['All', ...new Set(talent.map((t) => t.category))], []);
  const cities = useMemo(() => ['All cities', ...new Set(talent.map((t) => t.city))], []);
  const saved = useStored('tbi-talent-filter', {});
  const [cat, setCat] = useState(cats.includes(saved.cat) ? saved.cat : 'All');
  const [city, setCity] = useState(cities.includes(saved.city) ? saved.city : 'All cities');
  const [gender, setGender] = useState(['All', 'Female', 'Male'].includes(saved.gender) ? saved.gender : 'All');
  const [q, setQ] = useState('');
  const [sort, setSort] = useState(saved.sort || 'reach');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return talent
      .filter((t) => cat === 'All' || t.category === cat)
      .filter((t) => city === 'All cities' || t.city === city)
      .filter((t) => gender === 'All' || t.gender === gender)
      .filter((t) => !term || [t.name, t.category, t.city, ...t.niches].join(' ').toLowerCase().includes(term))
      .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : totalReach(b) - totalReach(a)));
  }, [cat, city, gender, q, sort]);

  const remember = (next) => store('tbi-talent-filter', { cat, city, gender, sort, ...next });

  return (
    <>
      <PageHead hero="talent" />
      <section className="band" id="roster">
        <div className="wrap">
          {showSampleNotice && <p className="sample-note">Sample profiles shown while approved creators are added.</p>}
          <div className="filters">
            <div className="pills" role="group" aria-label="Category">
              {cats.map((c) => (
                <button key={c} className="pill" aria-pressed={cat === c} onClick={() => { setCat(c); remember({ cat: c }); }}>{c}</button>
              ))}
            </div>
            <input className="search" type="search" placeholder="Search name, niche or city" aria-label="Search talent" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="filters" style={{ marginTop: -12 }}>
            <label className="field" style={{ width: 180 }}>
              <span className="sr-only" style={{ position: 'absolute', left: -9999 }}>Gender</span>
              <select value={gender} onChange={(e) => { setGender(e.target.value); remember({ gender: e.target.value }); }} aria-label="Filter by gender">
                {['All', 'Female', 'Male'].map((option) => <option key={option} value={option}>{option === 'All' ? 'All genders' : option}</option>)}
              </select>
            </label>
            <label className="field" style={{ width: 200 }}>
              <span className="sr-only" style={{ position: 'absolute', left: -9999 }}>City</span>
              <select value={city} onChange={(e) => { setCity(e.target.value); remember({ city: e.target.value }); }} aria-label="City">
                {cities.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="field" style={{ width: 240 }}>
              <select value={sort} onChange={(e) => { setSort(e.target.value); remember({ sort: e.target.value }); }} aria-label="Sort">
                <option value="reach">Largest audience first</option>
                <option value="name">Name A–Z</option>
              </select>
            </label>
            <span className="muted small" style={{ marginLeft: 'auto' }} aria-live="polite">{list.length} {list.length === 1 ? 'profile' : 'profiles'}</span>
          </div>
          {list.length ? (
            <div className="talent-grid">{list.map((t) => <TalentCard key={t.slug} t={t} />)}</div>
          ) : (
            <div className="box">
              <h3>No talent matches those filters</h3>
              <p className="muted">Try another category or city, or tell us what you need and we will search the full network for you.</p>
              <div className="btns">
                <button className="btn ghost" onClick={() => { setCat('All'); setCity('All cities'); setGender('All'); setQ(''); remember({ cat: 'All', city: 'All cities', gender: 'All' }); }}>Clear filters</button>
                <Link to="brands" anchor="brief" className="btn">Send a brief</Link>
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="band light">
        <div className="wrap head-row" style={{ marginBottom: 0 }}>
          <div>
            <h2>Are you a creator?</h2>
            <p className="lede">Apply to be listed. Approval is not automatic, and the first 30 approved creators lock in the Founding Creator rate.</p>
          </div>
          <Link to="apply" className="btn">Apply to join</Link>
        </div>
      </section>
    </>
  );
}
