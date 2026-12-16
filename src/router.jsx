import { useEffect, useState, useCallback } from 'react';
import policies from './data/policies.json';

// Two modes:
//  - 'path' (default, production): clean URLs such as /talent/areeba-noor and
//    /creator-subscription-terms. The host must serve index.html for unknown paths.
//  - 'hash' (preview build): #talent-areeba-noor, #creator-subscription-terms.
export const MODE = import.meta.env.VITE_ROUTER === 'hash' ? 'hash' : 'path';

const PAGES = ['home', 'work', 'talent', 'creators', 'apply', 'brands', 'production', 'about', 'contact', 'policies'];
const POLICY = new Set(policies.map((p) => p.slug));

// Old WordPress URLs kept working so links already sent to creators and brands don't break.
const ALIASES = {
  'apply-now': ['apply'], 'about-us': ['about'], talents: ['talent'], men: ['talent'], women: ['talent'],
  'how-tbi-works-for-creators': ['creators'], 'creator-faq': ['creators', null, 'faq'],
  'how-tbi-works-for-brands': ['brands'], 'submit-a-campaign-brief': ['brands', null, 'brief'],
  'anti-fraud-notice-2': ['policy', 'anti-fraud-notice'], blog: ['home'], testimonial: ['home'],
};

function read() {
  const raw = MODE === 'hash'
    ? decodeURIComponent(window.location.hash.slice(1))
    : window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!raw || raw === 'home') return { page: 'home' };
  if (MODE === 'path' && raw.startsWith('talent/')) return { page: 'profile', param: raw.slice(7) };
  if (MODE === 'hash' && raw.startsWith('talent-')) return { page: 'profile', param: raw.slice(7) };
  if (POLICY.has(raw)) return { page: 'policy', param: raw };
  if (ALIASES[raw]) { const [page, param, anchor] = ALIASES[raw]; return { page, param, anchor }; }
  if (PAGES.includes(raw)) return { page: raw };
  return { page: 'notfound' };
}

export function href(page, param) {
  if (page === 'policy') return MODE === 'hash' ? `#${param}` : `/${param}`;
  if (page === 'profile') return MODE === 'hash' ? `#talent-${param}` : `/talent/${param}`;
  if (MODE === 'hash') return `#${page}`;
  return page === 'home' ? '/' : `/${page}`;
}

let pendingAnchor = null;

export function navigate(page, param, anchor) {
  pendingAnchor = anchor || null;
  const url = href(page, param);
  if (MODE === 'hash') {
    if (window.location.hash === url) window.dispatchEvent(new Event('hashchange'));
    else window.location.hash = url;
  } else {
    window.history.pushState({}, '', url);
    window.dispatchEvent(new Event('popstate'));
  }
}

export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => {
      const r = read();
      if (pendingAnchor) { r.anchor = pendingAnchor; pendingAnchor = null; }
      setRoute(r);
    };
    window.addEventListener(MODE === 'hash' ? 'hashchange' : 'popstate', on);
    return () => window.removeEventListener(MODE === 'hash' ? 'hashchange' : 'popstate', on);
  }, []);
  useEffect(() => {
    const el = route.anchor && document.getElementById(route.anchor);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    else window.scrollTo(0, 0);
  }, [route]);
  return route;
}

export function Link({ to, param, anchor, className, children, ...rest }) {
  const onClick = useCallback((e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || rest.target === '_blank') return;
    e.preventDefault();
    navigate(to, param, anchor);
  }, [to, param, anchor]);
  return <a href={href(to, param)} onClick={onClick} className={className} {...rest}>{children}</a>;
}
