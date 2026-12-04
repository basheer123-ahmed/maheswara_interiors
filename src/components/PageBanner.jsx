import { Link } from 'react-router-dom';
import { ChevronRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorData';

export default function PageBanner({ eyebrow, title, description, backgroundImage = '/images/hero-living.jpg', currentPage }) {
  return (
    <section className="page-banner">
      <div className="container">
        <div className="page-banner__grid">
          <div className="page-banner__inner">
            <nav className="page-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} />
              <span>{currentPage}</span>
            </nav>

            <span className="eyebrow page-banner__eyebrow">{eyebrow}</span>
            <h1 className="page-banner__title">{title}</h1>
            <p className="page-banner__desc">{description}</p>

            <div className="page-banner__meta">
              <MapPin size={14} aria-hidden="true" />
              <span>{BUSINESS_INFO.city}, {BUSINESS_INFO.state} &middot; {BUSINESS_INFO.phoneDisplay}</span>
            </div>
          </div>

          <div className="page-banner__media">
            <img
              src={backgroundImage}
              alt={`${currentPage} — ${BUSINESS_INFO.shortName} ${BUSINESS_INFO.city}`}
              className="page-banner__img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
