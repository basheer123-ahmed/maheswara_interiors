import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BUSINESS_INFO } from '../data/interiorData';

export default function AboutSection({ isDetailPage = false }) {
  return (
    <section id="about" className="section about-editorial">
      <div className="container about-luxury-grid">
        {/* Left: Single Authentic Architectural Interior Photograph */}
        <div className="about-luxury-visual">
          <div className="about-luxury-frame">
            <img
              src="/images/service-false-ceilings.jpg"
              alt="Authentic Indian residential living and dining interior by Maheswara Interiors"
              className="about-luxury-img"
              loading="lazy"
            />
          </div>

          <div className="about-luxury-meta">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="about-luxury-meta__loc"
            >
              <MapPin size={15} />
              <span>{BUSINESS_INFO.address}</span>
            </a>

            <a href={BUSINESS_INFO.phoneHref} className="about-luxury-meta__phone">
              <Phone size={14} />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Right: Clean Editorial Story & Hairline Craft List */}
        <div className="about-luxury-content">
          <span className="eyebrow">About Us</span>
          <h2 className="section-heading">Crafted Residential Interiors &amp; Home Solutions</h2>
          <p className="section-lead about-luxury-lead">
            Based in Vizianagaram, <strong>Maheswara Interiors</strong> transforms apartments and independent homes
            through custom modular woodwork, modern finishes, and complete renovation trades coordinated seamlessly
            under one roof.
          </p>

          <div className="about-hairline-list">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div key={item.title} className="about-hairline-item">
                <span className="about-hairline-item__num">0{idx + 1}</span>
                <div>
                  <h3 className="about-hairline-item__title">{item.title}</h3>
                  <p className="about-hairline-item__desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-actions">
            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={16} />
              <span>Enquire Now</span>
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
