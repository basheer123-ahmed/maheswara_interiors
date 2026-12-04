import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BUSINESS_INFO, SERVICE_CATEGORIES, SERVICES } from '../data/interiorData';

export default function AboutSection({ isDetailPage = false }) {
  const [activeTab, setActiveTab] = useState('highlights');

  return (
    <section id="about" className="section section--beige">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-visual__frame">
            <img
              src="/images/about-studio.jpg"
              alt="Custom walnut foyer console and travertine interior styling by Maheswara Interiors"
              className="about-visual__img"
              loading="lazy"
            />
          </div>

          <div className="about-visual__badge">
            <div className="about-visual__badge-top">
              <div>
                <div className="about-visual__badge-title">{BUSINESS_INFO.name}</div>
                <div className="about-visual__badge-sub">
                  Complete Home &amp; Renovation Solutions Under One Roof
                </div>
              </div>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="about-visual__phone-pill"
                aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
              >
                <Phone size={13} />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="about-visual__location"
            >
              <MapPin size={14} />
              <span>{BUSINESS_INFO.address}</span>
            </a>
          </div>
        </div>

        <div>
          <span className="eyebrow">About Us</span>
          <h2 className="section-heading">Complete Home &amp; Interior Solutions in Vizianagaram</h2>
          <p className="section-lead about-content__lead">
            <strong>Maheswara Interiors</strong> is a residential interior design and complete home improvement
            service provider in Vizianagaram dedicated to creating modern, functional, and inviting living spaces.
            From custom modular kitchens, TV units, wardrobes, and pooja units to electrical, plumbing, tiling,
            glass, false ceilings, UPVC windows, waterproofing, and full renovations &mdash; we deliver coordinated
            workmanship with careful attention to detail.
          </p>

          <div className="about-tabs" role="tablist" aria-label="Explore Maheswara Interiors overview">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'highlights'}
              className={`about-tab-btn ${activeTab === 'highlights' ? 'about-tab-btn--active' : ''}`}
              onClick={() => setActiveTab('highlights')}
            >
              Why Families Trust Us
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'scope'}
              className={`about-tab-btn ${activeTab === 'scope' ? 'about-tab-btn--active' : ''}`}
              onClick={() => setActiveTab('scope')}
            >
              All 18 Services Directory
            </button>
          </div>

          {activeTab === 'highlights' ? (
            <div className="about-highlights">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="about-highlight-item">
                  <span className="about-highlight-item__icon" aria-hidden="true">
                    <Check size={16} strokeWidth={2.4} />
                  </span>
                  <div>
                    <h3 className="about-highlight-item__title">{item.title}</h3>
                    <p className="about-highlight-item__desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="about-scope-directory">
              {SERVICE_CATEGORIES.filter((cat) => cat.id !== 'all').map((category) => {
                const items = SERVICES.filter((service) => service.category === category.id);
                return (
                  <div key={category.id} className="about-scope-group">
                    <div className="about-scope-group__header">
                      <span>{category.label}</span>
                      <span>{items.length} Services</span>
                    </div>
                    <div className="about-scope-pills">
                      {items.map((service) => (
                        <a
                          key={service.id}
                          href={service.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="about-scope-pill"
                          title={`Enquire about ${service.title} on WhatsApp`}
                        >
                          <MessageCircle size={12} />
                          <span>{service.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="about-actions">
            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={16} />
              <span>Enquire Now on WhatsApp</span>
            </a>

            {!isDetailPage && (
              <Link to="/about" className="btn btn--outline-dark">
                <span>Our Design Process</span>
                <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
