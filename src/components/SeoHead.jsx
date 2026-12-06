import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/interiorData';

const ROUTE_SEO = {
  '/': {
    title: 'MAHESWARA INTERIORS | Interior Designers & Modular Kitchens in Vizianagaram',
    description:
      'Maheswara Interiors at Dasannapet Main Rd, Vizianagaram, AP 535002. Explore all 18 residential interior & renovation services: modular kitchens, wardrobes, TV units, pooja units, false ceilings, UPVC windows & complete renovations.',
  },
  '/about': {
    title: 'About Us | MAHESWARA INTERIORS — Vizianagaram Home Interior Studio',
    description:
      'Learn about Maheswara Interiors in Vizianagaram — our 4-step interior design process, custom modular woodwork, and 18 home improvement trades under one roof.',
  },
  '/services': {
    title: 'All 18 Interior Services | MAHESWARA INTERIORS Vizianagaram',
    description:
      'Browse all 18 specialized services by Maheswara Interiors in Vizianagaram: modular kitchens, wardrobes, TV units, pooja units, false ceilings, glass, UPVC windows, granite, electrical, plumbing & renovations.',
  },
  '/projects': {
    title: 'Our Projects | MAHESWARA INTERIORS — Residential Interiors in Vizianagaram',
    description:
      'Explore completed residential interior projects by Maheswara Interiors in Vizianagaram: modular kitchens, living room TV walls, bespoke wardrobes, pooja rooms & false ceilings.',
  },
  '/blogs': {
    title: 'Interior Design Blogs & Guides | MAHESWARA INTERIORS Vizianagaram',
    description:
      'Read interior design and home renovation guides from Maheswara Interiors in Vizianagaram: modular kitchens, wardrobes, pooja units, false ceilings, UPVC windows & budgeting.',
  },
  '/contact': {
    title: 'Contact & Studio Location | MAHESWARA INTERIORS Vizianagaram (535002)',
    description:
      'Visit Maheswara Interiors at Dasannapet Main Rd, Jammu Narayana Puram Rural, Vizianagaram, Andhra Pradesh 535002 or call 93976 63999 for WhatsApp consultation and directions.',
  },
};

function upsertMeta(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = meta.title;

    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    const canonicalUrl = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:locality"]', 'property', 'og:locality', BUSINESS_INFO.city);
  }, [pathname]);

  return null;
}
