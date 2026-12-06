import { useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, buildWhatsappUrl } from '../data/interiorData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const activeWhatsappLink = buildWhatsappUrl(
    `Hello Maheswara Interiors,\nName: ${formData.name || 'Customer'}\nPhone: ${formData.phone || 'N/A'}\nService: ${formData.service}\nMessage: ${formData.message || 'Interested in your interior services.'}`
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.service.trim()) {
      nextErrors.service = 'Please select the service required.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Please share brief details about your space or requirement.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section--beige">
      <div className="container contact-grid">
          <div className="contact-card">
            <span className="eyebrow">Contact Us &middot; {BUSINESS_INFO.city}</span>
            <h2 className="section-heading" style={{ fontSize: '2.35rem', marginBottom: '12px' }}>
              {BUSINESS_INFO.name}
            </h2>
            <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
              Whether you are designing a brand-new home or renovating individual rooms in {BUSINESS_INFO.city},{' '}
              {BUSINESS_INFO.state}, reach out directly by phone, WhatsApp, or visit our {BUSINESS_INFO.locality}{' '}
              studio.
            </p>

            <div className="contact-info-list">
              <a href={BUSINESS_INFO.phoneHref} className="contact-info-item">
                <span className="contact-info-item__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-ink-subtle)', fontWeight: 600 }}>
                    Phone Number
                  </div>
                  <div style={{ fontSize: '1.12rem', fontWeight: 700, color: 'var(--color-charcoal)', marginTop: '2px' }}>
                    {BUSINESS_INFO.phoneDisplay}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>Tap to call directly</div>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.primaryWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <span className="contact-info-item__icon" aria-hidden="true">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-ink-subtle)', fontWeight: 600 }}>
                    WhatsApp Enquiry
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-whatsapp)', marginTop: '2px' }}>
                    Instant WhatsApp Chat
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-ink-muted)' }}>
                    Share layouts, photos &amp; service enquiries
                  </div>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <span className="contact-info-item__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-ink-subtle)', fontWeight: 600 }}>
                    Location
                  </div>
                  <div style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--color-charcoal)', marginTop: '2px', lineHeight: 1.45 }}>
                    {BUSINESS_INFO.address}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-gold-dark)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                    <span>View on Google Maps</span>
                    <ExternalLink size={12} />
                  </div>
                </div>
              </a>
            </div>

            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
              style={{ width: '100%' }}
            >
              <MessageCircle size={17} />
              <span>Enquire Now on WhatsApp</span>
            </a>
          </div>

          <div className="contact-card">
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.9rem',
                fontWeight: 600,
                marginBottom: '8px',
                color: 'var(--color-charcoal)',
              }}
            >
              Send an Enquiry
            </h3>
            <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.92rem', marginBottom: '22px' }}>
              Fill in your details below and continue straight to WhatsApp for the service you need.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-phone" className="form-label">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="e.g. 93976 63999"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-service" className="form-label">
                  Service Required *
                </label>
                <select
                  id="contact-service"
                  name="service"
                  className="form-control"
                  value={formData.service}
                  onChange={handleChange}
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Complete Home Interiors">Complete Home Interiors</option>
                </select>
                {errors.service && <span className="form-error">{errors.service}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your apartment/house, rooms to design, or renovation requirements..."
                  className="form-control"
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn--charcoal" style={{ width: '100%' }}>
                <Send size={15} />
                <span>Submit Enquiry</span>
              </button>

              {submitted && (
                <div className="form-success" role="status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                    <CheckCircle2 size={18} color="#1e8750" />
                    <span>Thank you, {formData.name}! Your enquiry for {formData.service} is ready.</span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-ink-muted)' }}>
                    Tap below to connect instantly with Maheswara Interiors on WhatsApp, or call{' '}
                    <a href={BUSINESS_INFO.phoneHref} style={{ fontWeight: 700, textDecoration: 'underline' }}>
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <a
                    href={activeWhatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                  >
                    <MessageCircle size={16} />
                    <span>Continue to WhatsApp ({formData.service})</span>
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="container" style={{ marginTop: '36px' }}>
          <div className="contact-map-card">
            <div className="contact-map-card__header">
              <div>
                <span className="eyebrow" style={{ marginBottom: '6px' }}>Visit Our Location</span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                  {BUSINESS_INFO.address}
                </h3>
              </div>
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
                style={{ padding: '10px 18px', fontSize: '0.78rem' }}
              >
                <MapPin size={14} />
                <span>Open in Google Maps</span>
              </a>
            </div>

            <div className="contact-map-card__frame">
              <iframe
                title="Maheswara Interiors Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
  );
}
