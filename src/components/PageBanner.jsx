import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageBanner({ eyebrow, title, description, backgroundImage = '/images/hero-living.jpg', currentPage }) {
  return (
    <section className="page-banner">
      <div
        className="page-banner__bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        aria-hidden="true"
      />
      <div className="page-banner__scrim" aria-hidden="true" />

      <div className="container">
        <div className="page-banner__inner">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>{currentPage}</span>
          </nav>

          <span className="eyebrow" style={{ display: 'flex' }}>
            {eyebrow}
          </span>
          <h1 className="page-banner__title">{title}</h1>
          <p className="page-banner__desc">{description}</p>
        </div>
      </div>
    </section>
  );
}
