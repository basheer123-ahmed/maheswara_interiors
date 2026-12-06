import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS, SERVICES } from '../data/interiorData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-mark" style={{ marginBottom: '16px' }}>
              <img src="/images/logo.png" alt="Maheswara Interiors Logo" className="brand-mark__logo brand-mark__logo--footer" />
              <span className="brand-mark__text">
                <span className="brand-mark__name" style={{ color: 'var(--color-white)' }}>
                  MAHESWARA
                </span>
                <span className="brand-mark__sub" style={{ color: 'var(--color-gold-light)' }}>
                  Interiors
                </span>
              </span>
            </Link>

            <p style={{ fontSize: '0.9rem', color: 'rgba(250, 247, 242, 0.74)', lineHeight: 1.7, maxWidth: '320px' }}>
              Residential interior designers and complete home improvement studio in {BUSINESS_INFO.city},{' '}
              {BUSINESS_INFO.state} &mdash; crafting modern, functional, and lasting spaces across{' '}
              {BUSINESS_INFO.serviceAreas.slice(0, 5).join(', ')}.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">All Services</h3>
            <ul className="footer-services-list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={service.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                    title={`Enquire about ${service.title} on WhatsApp`}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Get In Touch</h3>
            <div style={{ display: 'grid', gap: '14px' }}>
              <a
                href={BUSINESS_INFO.phoneHref}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '9px',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  color: 'var(--color-gold-light)',
                }}
              >
                <Phone size={16} />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style={{ display: 'flex', alignItems: 'flex-start', gap: '9px', lineHeight: 1.55 }}
              >
                <MapPin size={16} style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-gold-light)' }} />
                <span>{BUSINESS_INFO.address}</span>
              </a>

              <p style={{ fontSize: '0.86rem', color: 'rgba(250, 247, 242, 0.68)', lineHeight: 1.6 }}>
                Connect directly on WhatsApp for modular interiors, custom carpentry, or complete home renovations.
              </p>

              <a
                href={BUSINESS_INFO.primaryWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                style={{ width: '100%' }}
              >
                <MessageCircle size={16} />
                <span>Enquire Now</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {BUSINESS_INFO.name} &middot; {BUSINESS_INFO.city}, {BUSINESS_INFO.state} {BUSINESS_INFO.postalCode}
          </span>
          <span>Interior Designers &amp; Complete Home Improvement in {BUSINESS_INFO.city}</span>
        </div>
      </div>
    </footer>
  );
}
