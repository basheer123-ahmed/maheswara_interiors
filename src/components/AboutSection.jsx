import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BUSINESS_INFO, SERVICE_CATEGORIES, SERVICES } from '../data/interiorData';

export default function AboutSection({ isDetailPage = false }) {
  const [activeTab, setActiveTab] = useState('highlights');

  return (
    <section id="about" className="section about-editorial">
      <div className="container about-grid">
        {/* Left Layered Architectural Visual */}
        <div className="about-visual">
          <div className="about-collage">
            <div className="about-collage__offset" aria-hidden="true" />
            <div className="about-collage__main">
              <img
                src="/images/about-studio.jpg"
                alt="Custom walnut foyer console and travertine interior styling by Maheswara Interiors"
                className="about-visual__img"
                loading="lazy"
              />
            </div>

            <div className="about-collage__inset">
              <img
                src="/images/service-false-ceilings.jpg"
                alt="Indian residential living, dining and false ceiling work by Maheswara Interiors"
                loading="lazy"
              />
            </div>
          </div>

          <div className="about-studio-card">
            <div className="about-studio-card__top">
              <div>
                <div className="about-studio-card__eyebrow">
                  <Sparkles size={12} />
                  <span>Vizianagaram Interior Studio</span>
                </div>
                <div className="about-studio-card__name">{BUSINESS_INFO.name}</div>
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

        {/* Right Editorial Content & Interactive Highlights */}
        <div className="about-content">
          <span className="eyebrow">About Us</span>
          <h2 className="section-heading">Complete Home &amp; Interior Solutions in Vizianagaram</h2>
          <p className="section-lead about-content__lead">
            <strong>Maheswara Interiors</strong> brings modern residential design, precision woodwork, and 18
            essential home improvement trades together under one roof &mdash; creating functional, stylish homes
            with attentive finishing from start to handover.
          </p>

          <div className="about-tabs" role="tablist" aria-label="Explore Maheswara Interiors overview">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'highlights'}
              className={`about-tab-btn ${activeTab === 'highlights' ? 'about-tab-btn--active' : ''}`}
              onClick={() => setActiveTab('highlights')}
            >
              Our Craft &amp; Standards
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
            <div className="about-bento-grid">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <article
                  key={item.title}
                  className={`about-bento-card ${idx === ABOUT_HIGHLIGHTS.length - 1 ? 'about-bento-card--wide' : ''}`}
                >
                  <div className="about-bento-card__head">
                    <span className="about-bento-card__icon" aria-hidden="true">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className="about-bento-card__num">0{idx + 1}</span>
                  </div>
                  <h3 className="about-bento-card__title">{item.title}</h3>
                  <p className="about-bento-card__desc">{item.description}</p>
                </article>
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
