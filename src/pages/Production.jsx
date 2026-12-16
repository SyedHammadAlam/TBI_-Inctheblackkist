import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';
import { videoSteps, spotifyUrl } from '../data/content.js';

const VIDEO_TEXT = {
  Concept: 'The idea, script and visual direction, built from how you want the brand to be seen.',
  'Pre-production': 'Casting from the TBI network, locations, wardrobe, schedule and a shot list you approve.',
  Shoot: 'Our crew shoots with TBI talent on safe, well-run sets.',
  'Post-production': 'Edit, colour, sound and every cut-down you need for each platform.',
};

export default function Production() {
  return (
    <>
      <PageHead hero="production" />
      <section className="photo-feature photo-feature--production">
        <img src="/img/production/camera.jpg" alt="Video editor reviewing a project timeline on a monitor" loading="lazy" />
        <div className="photo-feature-copy">
          <p className="label">In-house production</p>
          <h2>From first frame to final cut.</h2>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head-row"><div><h2>DVCs and video, from concept to post</h2><p className="lede">Digital video commercials, campaign films and social content, led by our head of video production.</p></div></div>
          <ol className="steps s4">
            {videoSteps.map((s, i) => <li key={s}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3>{s}</h3><p>{VIDEO_TEXT[s]}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="band light">
        <div className="wrap two-col" style={{ alignItems: 'center' }}>
          <div>
            <h2 style={{ marginBottom: 16 }}>Audio, built for the brand</h2>
            <p className="lede">Brand audio, jingles and original song production, made by the same team that plans your campaign.</p>
            <ul className="chips" style={{ marginTop: 20 }}><li>Audio production</li><li>Song production</li></ul>
          </div>
          <div className="box">
            <h3>Hear our work</h3>
            <p className="muted" style={{ margin: '8px 0 20px' }}>Songs produced by the TBI audio team are on Spotify.</p>
            <a className="btn" href={spotifyUrl} target="_blank" rel="noreferrer">Listen on Spotify</a>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap head-row" style={{ marginBottom: 0 }}>
          <div><h2>Need a DVC, a campaign film or a jingle?</h2><p className="lede">Send a production brief and we will come back with a concept and a quote.</p></div>
          <Link to="brands" anchor="brief" className="btn">Share your brief</Link>
        </div>
      </section>
    </>
  );
}
