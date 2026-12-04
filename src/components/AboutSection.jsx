import { Check, MessageCircle } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, BUSINESS_INFO } from '../data/interiorData';

export default function AboutSection() {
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
            <div className="about-visual__badge-title">{BUSINESS_INFO.name}</div>
            <div className="about-visual__badge-sub">
              End-to-end residential interiors, custom woodwork &amp; home renovation solutions.
            </div>
          </div>
        </div>

        <div>
          <span className="eyebrow">About Us</span>
          <h2 className="section-heading">Thoughtful Design Meets Dependable Execution</h2>
          <p className="section-lead about-content__lead">
            Maheswara Interiors is an interior design and complete home improvement service provider dedicated to
            turning residential spaces into calm, functional, and inviting homes tailored to each client&apos;s taste
            and lifestyle.
          </p>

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

          <a
            href={BUSINESS_INFO.primaryWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--charcoal"
          >
            <MessageCircle size={16} />
            <span>Discuss Your Home Project</span>
          </a>
        </div>
      </div>
    </section>
  );
}
