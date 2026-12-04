import { Compass, Layers, MessageCircle, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { BUSINESS_INFO, WHY_CHOOSE_PILLARS } from '../data/interiorData';

const PILLAR_ICONS = [Layers, Compass, ShieldCheck, Sparkles, Users];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section--charcoal">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Why Choose Us</span>
            <h2 className="section-heading">Designed With Care, Built for Real Life</h2>
          </div>
          <p className="section-lead">
            With design, fabrication, finishes, and technical trades working together, we keep your home project
            clear, coordinated, and stress-free.
          </p>
        </div>

        <div className="pillars-grid">
          {WHY_CHOOSE_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];
            return (
              <article key={pillar.title} className="pillar-card">
                <div className="pillar-card__top">
                  <span className="pillar-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="pillar-card__num">{pillar.number}</span>
                </div>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__desc">{pillar.description}</p>
              </article>
            );
          })}

          <div className="pillar-cta-card">
            <div>
              <span className="eyebrow" style={{ marginBottom: '10px' }}>
                Start Today
              </span>
              <h3 className="pillar-card__title">Planning a New Home or Renovation?</h3>
              <p className="pillar-card__desc">
                Share your floor plan or requirements directly with us on WhatsApp for quick guidance and a tailored
                consultation.
              </p>
            </div>

            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <MessageCircle size={16} />
              <span>Enquire Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
