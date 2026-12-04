import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/interiorData';

export default function ServicesSection({ previewLimit = null }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const isPreview = typeof previewLimit === 'number';
  const filteredServices =
    activeCategory === 'all' ? SERVICES : SERVICES.filter((service) => service.category === activeCategory);
  const visibleServices = isPreview ? filteredServices.slice(0, previewLimit) : filteredServices;

  return (
    <section id="services" className="section section--white">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Our Services</span>
            <h2 className="section-heading">
              {isPreview ? 'Signature Interior & Home Services' : 'Complete Interior & Home Solutions'}
            </h2>
          </div>
          <p className="section-lead">
            {isPreview
              ? 'Browse by discipline below or explore all 18 specialized interior and renovation services offered by Maheswara Interiors.'
              : 'Explore all 18 specialized services offered by Maheswara Interiors. Select any service below to enquire directly with our team on WhatsApp.'}
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter services by category">
          {SERVICE_CATEGORIES.map((category) => {
            const count =
              category.id === 'all'
                ? SERVICES.length
                : SERVICES.filter((service) => service.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`filter-tab ${activeCategory === category.id ? 'filter-tab--active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="services-grid">
          {visibleServices.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-card__media">
                <img
                  src={service.image}
                  alt={`${service.title} by Maheswara Interiors`}
                  className="service-card__img"
                  loading="lazy"
                />
                <span className="service-card__number">{service.number}</span>
              </div>

              <div className="service-card__body">
                <div className="service-card__cat">{service.categoryLabel}</div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <a
                  href={service.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--charcoal service-card__cta"
                  aria-label={`Enquire now about ${service.title} on WhatsApp`}
                >
                  <MessageCircle size={15} />
                  <span>Enquire Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {isPreview && (
          <div style={{ marginTop: '44px', display: 'flex', justifyContent: 'center' }}>
            <Link to="/services" className="btn btn--primary">
              <span>Explore All 18 Services</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
