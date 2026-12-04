import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_CATEGORIES, SERVICES } from '../data/interiorData';

export default function ServicesSection({ previewLimit = null }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const isPreview = typeof previewLimit === 'number';
  const filteredServices =
    activeCategory === 'all' ? SERVICES : SERVICES.filter((service) => service.category === activeCategory);
  const visibleServices = isPreview ? filteredServices.slice(0, previewLimit) : filteredServices;

  return (
    <section id="services" className="section section--white" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">
              All {SERVICES.length} Services &middot; {BUSINESS_INFO.city}
            </span>
            <h2 id="services-heading" className="section-heading">
              {isPreview ? 'Signature Interior & Home Services' : 'Complete Interior & Home Solutions'}
            </h2>
          </div>
          <p className="section-lead">
            {isPreview
              ? `Browse by discipline below or explore all ${SERVICES.length} specialized interior and renovation services in ${BUSINESS_INFO.city}.`
              : `Explore all ${SERVICES.length} specialized services by ${BUSINESS_INFO.shortName} in ${BUSINESS_INFO.city}, ${BUSINESS_INFO.state} — ordered from modular woodwork to interior finishes and turnkey civil renovation.`}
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
            <article
              key={service.id}
              id={service.id}
              className="service-card"
              itemScope
              itemType="https://schema.org/Service"
            >
              <meta itemProp="serviceType" content={service.categoryLabel} />
              <meta itemProp="areaServed" content={`${BUSINESS_INFO.city}, ${BUSINESS_INFO.state}`} />

              <div className="service-card__media">
                <img
                  src={service.image}
                  alt={`${service.title} in ${BUSINESS_INFO.city} by ${BUSINESS_INFO.shortName}`}
                  className="service-card__img"
                  loading="lazy"
                  itemProp="image"
                />
                <span className="service-card__number">{service.number}</span>
              </div>

              <div className="service-card__body">
                <div className="service-card__cat">{service.categoryLabel}</div>
                <h3 className="service-card__title" itemProp="name">
                  {service.title}
                </h3>
                <p className="service-card__desc" itemProp="description">
                  {service.description}
                </p>

                <a
                  href={service.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--charcoal service-card__cta"
                  aria-label={`Enquire now about ${service.title} in ${BUSINESS_INFO.city} on WhatsApp`}
                >
                  <MessageCircle size={15} />
                  <span>Enquire Now</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div
          style={{
            marginTop: '44px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            paddingTop: '24px',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.9rem',
              color: 'var(--color-ink-muted)',
              fontWeight: 500,
            }}
          >
            <MapPin size={16} color="var(--color-gold-dark)" />
            <span>Serving {BUSINESS_INFO.address}</span>
          </a>

          {isPreview ? (
            <Link to="/services" className="btn btn--primary">
              <span>Explore All {SERVICES.length} Services</span>
              <ArrowRight size={16} />
            </Link>
          ) : (
            <Link to="/projects" className="btn btn--outline-dark">
              <span>Explore Project Gallery</span>
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
