import { useState } from 'react';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, HOME_FAQS } from '../data/interiorData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      className="section section--white faq-section"
      aria-labelledby="faq-heading"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="container">
        <div className="faq-grid">
          <div className="faq-side">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 id="faq-heading" className="section-heading">
              Clear Answers Before You Start
            </h2>
            <p className="section-lead" style={{ marginTop: '14px' }}>
              Everything homeowners in {BUSINESS_INFO.city} ask about our 18 interior services, site visits, room-wise
              estimates, and turnkey execution.
            </p>

            <div className="faq-contact-box">
              <div className="faq-contact-box__title">Have a specific question about your home?</div>
              <p className="faq-contact-box__desc">
                Speak directly with {BUSINESS_INFO.shortName} at {BUSINESS_INFO.locality}, {BUSINESS_INFO.city}.
              </p>

              <div className="faq-contact-box__actions">
                <a
                  href={BUSINESS_INFO.primaryWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <MessageCircle size={15} />
                  <span>Ask on WhatsApp</span>
                </a>
                <a href={BUSINESS_INFO.phoneHref} className="btn btn--outline-dark">
                  <Phone size={15} />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="faq-list">
            {HOME_FAQS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-btn`;

              return (
                <article
                  key={item.id}
                  className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                  itemScope
                  itemProp="mainEntity"
                  itemType="https://schema.org/Question"
                >
                  <h3 className="faq-item__heading">
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(index)}
                    >
                      <span className="faq-trigger__num">0{index + 1}</span>
                      <span className="faq-trigger__text" itemProp="name">
                        {item.question}
                      </span>
                      <span className="faq-trigger__icon" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-panel"
                    hidden={!isOpen}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                  >
                    <p className="faq-panel__text" itemProp="text">
                      {item.answer}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
