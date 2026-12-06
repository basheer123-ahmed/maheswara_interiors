import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS, buildWhatsappUrl } from '../data/interiorData';

const PILLAR_MEDIA = [
  {
    icon: Layers,
    image: '/images/service-renovation.jpg',
    tag: 'Turnkey Coordination',
    highlights: [
      'Concept layout, woodwork & civil finishes unified',
      'Single point of contact across all stages',
      'Cohesive styling across living, kitchen & bedrooms',
    ],
  },
  {
    icon: Compass,
    image: '/images/service-tv-unit.jpg',
    tag: 'Smart Space Planning',
    highlights: [
      'Ergonomic kitchen & wardrobe storage layouts',
      'Natural daylight & layered warm lighting flow',
      'Clean contemporary proportions built for daily ease',
    ],
  },
  {
    icon: ShieldCheck,
    image: '/images/gallery-kitchen.jpg',
    tag: 'Lasting Craftsmanship',
    highlights: [
      'Dependable soft-close hardware & core materials',
      'Precision edge finishing and clean joinery lines',
      'Thorough alignment checks before handover',
    ],
  },
  {
    icon: Sparkles,
    image: '/images/service-false-ceilings.jpg',
    tag: '18 Specialized Trades',
    highlights: [
      'Modular woodwork, UPVC, aluminium & glass works',
      'Electrical, plumbing, waterproofing & tiling covered',
      'False ceilings, wallpapers, blinds & painting in-house',
    ],
  },
  {
    icon: Users,
    image: '/images/about-studio.jpg',
    tag: 'Tailored For You',
    highlights: [
      'Material palettes matched to your home & budget',
      'Direct WhatsApp & phone updates from our team',
      'Personalized design adjustments before execution',
    ],
  },
];

const HOME_TYPES = ['2 BHK Home', '3 BHK Home', 'Independent House / Villa', 'Room Renovation'];
const SCOPE_OPTIONS = [
  'Modular Kitchen',
  'Wardrobes',
  'TV Unit',
  'Pooja Unit',
  'False Ceiling',
  'Painting & Wallpapers',
  'Electrical & Plumbing',
  'Granite & Tiles',
];

const FINISH_MOODS = [
  { name: 'Cashmere & Warm Oak', swatch: '#dfbe78', accent: '#f3e7d0' },
  { name: 'Walnut & Travertine', swatch: '#9c7848', accent: '#e5d4bb' },
  { name: 'Ivory & Brushed Brass', swatch: '#c7a45b', accent: '#f8f1e1' },
];

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedMood, setSelectedMood] = useState(0);
  const [homeType, setHomeType] = useState(HOME_TYPES[0]);
  const [selectedScopes, setSelectedScopes] = useState(['Modular Kitchen', 'Wardrobes']);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WHY_CHOOSE_PILLARS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activePillar = WHY_CHOOSE_PILLARS[activeIndex];
  const activeMedia = PILLAR_MEDIA[activeIndex];
  const ActiveIcon = activeMedia.icon;
  const currentMood = FINISH_MOODS[selectedMood];

  const toggleScope = (item) => {
    setSelectedScopes((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const scopeSummary =
    selectedScopes.length > 0 ? selectedScopes.join(', ') : 'Complete Home Interiors';

  const quoteWhatsappUrl = buildWhatsappUrl(
    `Hello Maheswara Interiors, I am planning interiors for a ${homeType} in Vizianagaram (${currentMood.name} finish preference). Services needed: ${scopeSummary}.`
  );

  return (
    <section
      id="why-us"
      className="section why-studio"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Why Choose Us &middot; Vizianagaram</span>
            <h2 className="section-heading">Designed With Care for Homes in Vizianagaram</h2>
          </div>
          <p className="section-lead">
            Explore how our five core principles bring modular design, 18 specialized trades, and calm execution
            together across Dasannapet, Jammu Narayana Puram Rural, and all of Vizianagaram, Andhra Pradesh.
          </p>
        </div>

        {/* Interactive Split Studio */}
        <div className="why-studio__grid">
          {/* Left Interactive Pillar Selector */}
          <div className="why-studio__list" role="tablist" aria-label="Why choose Maheswara Interiors">
            {WHY_CHOOSE_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_MEDIA[index].icon;
              const isActive = index === activeIndex;

              return (
                <button
                  key={pillar.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`why-tab ${isActive ? 'why-tab--active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="why-tab__header">
                    <span className="why-tab__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div className="why-tab__title-wrap">
                      <span className="why-tab__num">{pillar.number}</span>
                      <h3 className="why-tab__title">{pillar.title}</h3>
                    </div>
                    <ArrowRight size={16} className="why-tab__arrow" aria-hidden="true" />
                  </div>

                  {isActive && (
                    <div className="why-tab__body">
                      <p className="why-tab__desc">{pillar.description}</p>
                      <ul className="why-tab__highlights">
                        {PILLAR_MEDIA[index].highlights.map((point) => (
                          <li key={point}>
                            <Check size={14} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Live Preview Panel */}
          <div className="why-studio__preview">
            <div className="why-preview-card">
              <div className="why-preview-card__media">
                <img
                  key={activeMedia.image}
                  src={activeMedia.image}
                  alt={activePillar.title}
                  className="why-preview-card__img"
                />
                <div className="why-preview-card__badge">
                  <ActiveIcon size={14} />
                  <span>
                    {activePillar.number} / 0{WHY_CHOOSE_PILLARS.length} &middot; {activeMedia.tag}
                  </span>
                </div>
              </div>

              <div className="why-preview-card__body" style={{ backgroundColor: currentMood.accent }}>
                <div className="why-preview-card__moods">
                  <span className="why-preview-card__mood-label">Material Mood:</span>
                  <div className="why-preview-card__swatches">
                    {FINISH_MOODS.map((mood, idx) => (
                      <button
                        key={mood.name}
                        type="button"
                        className={`mood-chip ${idx === selectedMood ? 'mood-chip--active' : ''}`}
                        onClick={() => setSelectedMood(idx)}
                        title={mood.name}
                      >
                        <span className="mood-chip__dot" style={{ backgroundColor: mood.swatch }} />
                        <span>{mood.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="why-preview-card__footer">
                  <div>
                    <div className="why-preview-card__heading">{activePillar.title}</div>
                    <p className="why-preview-card__sub">
                      Tailored for {currentMood.name} styling &amp; coordinated execution.
                    </p>
                  </div>

                  <a
                    href={buildWhatsappUrl(
                      `Hello Maheswara Interiors, I would like to know more about ${activePillar.title} (${currentMood.name} mood).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    <MessageCircle size={15} />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Innovative Interactive Home Scope Quote Builder */}
        <div className="scope-builder">
          <div className="scope-builder__left">
            <span className="eyebrow" style={{ color: 'var(--color-gold-light)' }}>
              Interactive Scope Planner &middot; Vizianagaram
            </span>
            <h3 className="scope-builder__title">Plan Your Vizianagaram Home Interiors in 15 Seconds</h3>
            <p className="scope-builder__desc">
              Select your property type and rooms below &mdash; we&apos;ll pre-fill your exact requirement straight
              into WhatsApp for quick guidance.
            </p>

            <div className="scope-builder__group">
              <div className="scope-builder__label">1. Property Type</div>
              <div className="scope-chips">
                {HOME_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`scope-chip ${homeType === type ? 'scope-chip--active' : ''}`}
                    onClick={() => setHomeType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="scope-builder__right">
            <div className="scope-builder__group">
              <div className="scope-builder__label">2. Services Required</div>
              <div className="scope-chips">
                {SCOPE_OPTIONS.map((item) => {
                  const selected = selectedScopes.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`scope-chip ${selected ? 'scope-chip--active' : ''}`}
                      onClick={() => toggleScope(item)}
                    >
                      {selected && <Check size={13} />}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="scope-builder__action">
              <div className="scope-builder__summary">
                <small>Selected Brief</small>
                <strong>
                  {homeType} &middot; {selectedScopes.length || 'All'} Services
                </strong>
              </div>

              <a
                href={quoteWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <MessageCircle size={16} />
                <span>Send Scope on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
