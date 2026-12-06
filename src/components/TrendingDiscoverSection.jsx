import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsappUrl } from '../data/interiorData';

const TRENDING_IDEAS = [
  {
    id: 'indian-contemporary',
    title: 'Top Indian Contemporary Styles',
    image: '/images/gallery-pooja.jpg',
    position: 'center center',
    to: '/projects',
  },
  {
    id: 'modular-kitchen-bliss',
    title: 'Modular Kitchen & Dining Bliss',
    image: '/images/gallery-kitchen.jpg',
    position: 'center center',
    to: '/projects',
  },
  {
    id: 'essential-spaces',
    title: 'Essential Bedroom Spaces',
    image: '/images/service-wallpaper.jpg',
    position: 'center center',
    to: '/projects',
  },
  {
    id: 'living-fluted-tv',
    title: 'Warm Fluted Living & Heritage Decor',
    image: '/images/hero-living.jpg',
    position: '28% center',
    to: '/projects',
  },
];

const INTERIOR_STYLES = [
  {
    id: 'terracotta-teak',
    name: 'Warm Teak & Terracotta',
    swatch: '#c87d55',
    image: '/images/gallery-pooja.jpg',
    note: 'Rich Indian teakwood veneers, brass accents & warm ambient lighting.',
  },
  {
    id: 'olive-oak',
    name: 'Earthy Olive & Natural Oak',
    swatch: '#8f9154',
    image: '/images/hero-living.jpg',
    note: 'Soft sage textiles, fluted oak panelling & airy daylight balance.',
  },
  {
    id: 'ivory-brass',
    name: 'Ivory Cashmere & Brass',
    swatch: '#e8d7be',
    image: '/images/service-pooja-unit.jpg',
    note: 'Warm teak & backlit jaali craftsmanship paired with serene ivory finishes.',
  },
];

const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4 BHK / Villa'];
const TIER_OPTIONS = ['Economy', 'Premium', 'Luxury'];
const ROOM_OPTIONS = [
  'Modular Kitchen',
  'Wardrobes',
  'TV Unit',
  'Pooja Unit',
  'False Ceiling',
  'Painting & Wallpapers',
];

export default function TrendingDiscoverSection() {
  const [selectedStyleIdx, setSelectedStyleIdx] = useState(0);
  const [showStylePanel, setShowStylePanel] = useState(false);

  const [showEstimator, setShowEstimator] = useState(false);
  const [bhk, setBhk] = useState('2 BHK');
  const [tier, setTier] = useState('Premium');
  const [rooms, setRooms] = useState(['Modular Kitchen', 'Wardrobes']);

  const activeStyle = INTERIOR_STYLES[selectedStyleIdx];

  const toggleRoom = (room) => {
    setRooms((prev) => (prev.includes(room) ? prev.filter((item) => item !== room) : [...prev, room]));
  };

  const handleDiscoverStyle = () => {
    setShowStylePanel(true);
    setSelectedStyleIdx((prev) => (showStylePanel ? (prev + 1) % INTERIOR_STYLES.length : prev));
  };

  const estimatorWhatsappUrl = buildWhatsappUrl(
    `Hello Maheswara Interiors, I want a free room-wise cost estimate in ${BUSINESS_INFO.city}.\nHome Size: ${bhk}\nFinish Tier: ${tier}\nRooms: ${
      rooms.length ? rooms.join(', ') : 'Complete Home Interiors'
    }`
  );

  const styleWhatsappUrl = buildWhatsappUrl(
    `Hello Maheswara Interiors, I liked the "${activeStyle.name}" home interior style for my home in ${BUSINESS_INFO.city}. Please share ideas & pricing.`
  );

  return (
    <section className="discover-section" aria-label="Trending Interior Ideas and Cost Estimator">
      <div className="container">
        {/* 1. Trending Ideas */}
        <div className="discover-trending-head">
          <h2 className="discover-section-title">Trending Ideas in {BUSINESS_INFO.city}</h2>
          <Link to="/projects" className="discover-view-link">
            <span>View All</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="trending-cards-track" role="list">
          {TRENDING_IDEAS.map((idea) => (
            <Link key={idea.id} to={idea.to} className="trending-idea-card" role="listitem">
              <img
                src={idea.image}
                alt={`${idea.title} in ${BUSINESS_INFO.city} by ${BUSINESS_INFO.shortName}`}
                className="trending-idea-card__img"
                style={{ objectPosition: idea.position }}
                loading="lazy"
              />
              <div className="trending-idea-card__scrim" aria-hidden="true" />
              <h3 className="trending-idea-card__title">{idea.title}</h3>
            </Link>
          ))}
        </div>

        {/* Lower Discovery Cards Grid (Style Banner + Cost Estimator) */}
        <div className="discover-lower-grid">
          {/* 2. Find Your Home Interior Style */}
          <div className="style-finder-card">
            <div className="style-finder-card__content">
              <h2 className="style-finder-card__title">Find Your Home Interior Style</h2>

              <div className="style-finder-card__controls">
                <button type="button" className="style-finder-card__btn" onClick={handleDiscoverStyle}>
                  <span>Discover my style</span>
                  <ArrowRight size={15} />
                </button>

                <div className="style-finder-card__swatches" role="radiogroup" aria-label="Choose interior colour mood">
                  {INTERIOR_STYLES.map((style, index) => (
                    <button
                      key={style.id}
                      type="button"
                      role="radio"
                      aria-checked={index === selectedStyleIdx}
                      aria-label={style.name}
                      title={style.name}
                      className={`style-swatch-dot ${index === selectedStyleIdx ? 'style-swatch-dot--active' : ''}`}
                      style={{ backgroundColor: style.swatch }}
                      onClick={() => {
                        setSelectedStyleIdx(index);
                        setShowStylePanel(true);
                      }}
                    />
                  ))}
                </div>
              </div>

              {showStylePanel && (
                <div className="style-finder-card__reveal">
                  <div className="style-finder-card__reveal-title">
                    <Sparkles size={13} />
                    <span>{activeStyle.name}</span>
                  </div>
                  <p>{activeStyle.note}</p>
                  <a
                    href={styleWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="style-finder-card__whatsapp"
                  >
                    <MessageCircle size={14} />
                    <span>Get {activeStyle.name} Ideas</span>
                  </a>
                </div>
              )}
            </div>

            <div className="style-finder-card__visual">
              <img
                key={activeStyle.image}
                src={activeStyle.image}
                alt={activeStyle.name}
                className="style-finder-card__img"
              />
            </div>
          </div>

          {/* 3. Wondering about the cost? Estimator + Free Quote */}
          <div className="cost-estimator-wrap">
            <div className="cost-estimator-card">
              <div className="cost-estimator-card__head">
                <span className="cost-estimator-card__bar" aria-hidden="true" />
                <div>
                  <h2 className="cost-estimator-card__title">Wondering about the cost in {BUSINESS_INFO.city}?</h2>
                  <p className="cost-estimator-card__sub">
                    Get a free room-wise estimate from our {BUSINESS_INFO.locality} studio.
                  </p>
                </div>
              </div>

              <div className="cost-estimator-card__pills">
                <button
                  type="button"
                  className="cost-pill-chip"
                  onClick={() => setShowEstimator(true)}
                >
                  1-4 BHK
                </button>
                <button
                  type="button"
                  className="cost-pill-chip"
                  onClick={() => setShowEstimator(true)}
                >
                  ECONOMY &bull; PREMIUM &bull; LUXURY
                </button>
                <button
                  type="button"
                  className="cost-pill-chip"
                  onClick={() => setShowEstimator(true)}
                >
                  ~3 MIN
                </button>
              </div>

              {showEstimator && (
                <div className="cost-estimator-drawer">
                  <div className="cost-estimator-drawer__group">
                    <span className="cost-estimator-drawer__label">Home Size</span>
                    <div className="cost-estimator-drawer__chips">
                      {BHK_OPTIONS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`estimator-chip ${bhk === item ? 'estimator-chip--active' : ''}`}
                          onClick={() => setBhk(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="cost-estimator-drawer__group">
                    <span className="cost-estimator-drawer__label">Finish Tier</span>
                    <div className="cost-estimator-drawer__chips">
                      {TIER_OPTIONS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`estimator-chip ${tier === item ? 'estimator-chip--active' : ''}`}
                          onClick={() => setTier(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="cost-estimator-drawer__group">
                    <span className="cost-estimator-drawer__label">Select Rooms</span>
                    <div className="cost-estimator-drawer__chips">
                      {ROOM_OPTIONS.map((room) => {
                        const selected = rooms.includes(room);
                        return (
                          <button
                            key={room}
                            type="button"
                            className={`estimator-chip ${selected ? 'estimator-chip--active' : ''}`}
                            onClick={() => toggleRoom(room)}
                          >
                            {selected && <Check size={12} />}
                            <span>{room}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="cost-estimator-card__actions">
                <button
                  type="button"
                  className="cost-estimator-btn"
                  onClick={() => setShowEstimator((prev) => !prev)}
                >
                  <span>{showEstimator ? 'Hide Room Options' : 'Try the Estimator'}</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href={estimatorWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cost-quote-btn"
                >
                  <MessageCircle size={16} />
                  <span>Get a Free Quote ({bhk} &middot; {tier})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
