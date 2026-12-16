import { Link } from '../router.jsx';
import { PageHead } from '../components/Layout.jsx';

export default function NotFound({ what = 'page' }) {
  return (
    <PageHead title={`We can’t find that ${what}`} lede="The link may be old or mistyped. These pages are a good place to start.">
      <div className="btns" style={{ marginTop: 8 }}>
        <Link to="home" className="btn">Go to the homepage</Link>
        <Link to="talent" className="btn ghost">Browse talent</Link>
        <Link to="contact" className="btn ghost">Contact us</Link>
      </div>
    </PageHead>
  );
}
