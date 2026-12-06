import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorData';

export default function EnquiryBanner() {
  return (
    <section className="enquiry-banner" aria-label="Customer Enquiry Call to Action">
      <div className="container">
        <div className="enquiry-banner__box">
          <div>
            <span className="eyebrow">Ready to Transform Your Space in {BUSINESS_INFO.city}?</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)' }}>
              Book a Personalized Interior Consultation in {BUSINESS_INFO.city}
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--outline-dark">
              <Phone size={16} />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={16} />
              <span>Enquire Now on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
