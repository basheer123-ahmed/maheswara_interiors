import { ClipboardList, Hammer, Layers, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import AboutSection from '../components/AboutSection';
import WhyChooseUs from '../components/WhyChooseUs';
import EnquiryBanner from '../components/EnquiryBanner';
import { DESIGN_PROCESS } from '../data/interiorData';

const PROCESS_ICONS = [ClipboardList, Layers, Hammer, Sparkles];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        currentPage="About Us"
        eyebrow="Maheswara Interiors · Vizianagaram"
        title="Crafting Functional, Stylish Residential Spaces"
        description="Complete residential interior design, custom modular woodwork, and 18 home improvement services coordinated under one roof."
        backgroundImage="/images/service-tv-unit.jpg"
      />

      <AboutSection isDetailPage />

      <section className="section section--white">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">How We Work &middot; Vizianagaram</span>
              <h2 className="section-heading">From First Consultation to Clean Handover</h2>
            </div>
            <p className="section-lead">
              Every Vizianagaram project is planned around practical layout flow, durable materials, and all 18
              coordinated trades under one roof.
            </p>
          </div>

          <div className="process-grid">
            {DESIGN_PROCESS.map((item, idx) => {
              const Icon = PROCESS_ICONS[idx];
              return (
                <article key={item.step} className="process-card">
                  <div className="process-card__top">
                    <span className="process-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="process-card__step">{item.step}</span>
                  </div>
                  <h3 className="process-card__title">{item.title}</h3>
                  <p className="process-card__desc">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <EnquiryBanner />
    </>
  );
}
