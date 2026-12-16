import { useEffect, useRef } from 'react';
import { useRoute } from './router.jsx';
import { Header, Footer, CookieBanner } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import Talent from './pages/Talent.jsx';
import Profile from './pages/Profile.jsx';
import Creators from './pages/Creators.jsx';
import Apply from './pages/Apply.jsx';
import Brands from './pages/Brands.jsx';
import Production from './pages/Production.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Policy, { Policies } from './pages/Policy.jsx';
import NotFound from './pages/NotFound.jsx';
import policies from './data/policies.json';
import { talent } from './data/talent.js';

const TITLES = {
  home: 'The Blacklist (TBI) | Perception management, talent and production',
  work: 'Work', talent: 'Talent', creators: 'For creators', apply: 'Apply to join', brands: 'For brands',
  production: 'Video and audio production', about: 'About', contact: 'Contact', policies: 'Terms and policies', notfound: 'Page not found',
};

export default function App() {
  const { page, param } = useRoute();
  const mainRef = useRef(null);
  useEffect(() => {
    let t = TITLES[page];
    if (page === 'policy') t = policies.find((p) => p.slug === param)?.title;
    if (page === 'profile') t = talent.find((p) => p.slug === param)?.name;
    document.title = page === 'home' ? TITLES.home : `${t || 'TBI'} | The Blacklist`;
  }, [page, param]);
  useEffect(() => {
    const main = mainRef.current;
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const sections = [...main.children].filter((el) => el.tagName === 'SECTION' && !el.classList.contains('reveal'));
    sections.forEach((section) => section.classList.add('reveal'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => target.classList.toggle('revealed', isIntersecting));
    });
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove('reveal', 'revealed'));
    };
  }, [page, param]);

  const view = {
    home: <Home />, work: <Work />, talent: <Talent />, profile: <Profile slug={param} />, creators: <Creators />,
    apply: <Apply />, brands: <Brands />, production: <Production />, about: <About />, contact: <Contact />,
    policies: <Policies />, policy: <Policy slug={param} />,
  }[page] || <NotFound />;

  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Header page={page} />
      <main id="main" tabIndex={-1} key={`${page}-${param || ''}`} ref={mainRef}>{view}</main>
      <Footer />
      <CookieBanner />
    </>
  );
}
