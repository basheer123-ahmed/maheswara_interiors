import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsappUrl } from '../data/interiorData';

const HERO_ROOMS = [
  {
    id: 'pooja',
    label: 'Pooja Room',
    tag: 'VIZIANAGARAM INTERIORS',
    caption: 'Home Interior Designers in Vizianagaram — Pooja Units & Woodwork',
    image: '/images/gallery-pooja.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Pooja Room designs in Vizianagaram.'),
  },
  {
    id: 'living',
    label: 'Living Space',
    tag: 'HOME INTERIORS VIZIANAGARAM',
    caption: 'Living Room & TV Unit Interior Design in Vizianagaram',
    image: '/images/hero-living.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Living Room interiors in Vizianagaram.'),
  },
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    tag: 'MODULAR KITCHENS VIZIANAGARAM',
    caption: 'Modular Kitchen Designers in Vizianagaram, Andhra Pradesh',
    image: '/images/gallery-kitchen.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Modular Kitchens in Vizianagaram.'),
  },
  {
    id: 'bedroom',
    label: 'Wardrobes',
    tag: 'WARDROBES & RENOVATION',
    caption: 'Custom Wardrobes & Complete Home Interiors in Vizianagaram',
    image: '/images/gallery-bedroom-wardrobe.jpg',
    whatsappUrl: buildWhatsappUrl('Hello Maheswara Interiors, I would like to enquire about Wardrobes & Bedrooms in Vizianagaram.'),
  },
];

const MARQUEE_DISCIPLINES = [
  'Modular Kitchens',
  'TV Units',
  'Wardrobes',
  'Pooja Units',
  'Hall Partitions',
  'Crockery Units',
  'Wallpaper',
  'Electrical Works',
  'Blinds & Wallpapers',
  'Granite & Tiles Works',
  'Glass Works',
  'Plumbing Works',
  'Painting Works',
  'UPVC Windows',
  'Waterproofing Works',
  'False Ceilings',
  'Renovation Works',
  'Aluminium Fabrication',
];

const FEATURED_SHOWCASE = [
  {
    tag: 'Signature Cabinetry',
    title: 'Modular Kitchens',
    subtitle: 'Ergonomic layouts, soft-close hardware & quartz finishes.',
    image: '/images/gallery-kitchen.jpg',
    to: '/projects',
    featured: true,
  },
  {
    tag: 'Living Aesthetics',
    title: 'Living & TV Units',
    subtitle: 'Fluted timber, stone backdrops & warm concealed lighting.',
    image: '/images/gallery-living-tv.jpg',
    to: '/projects',
    featured: false,
  },
  {
    tag: 'Architectural Ceilings',
    title: 'Ceilings & Cove Lighting',
    subtitle: 'Layered gypsum ceilings that transform evening ambiance.',
    image: '/images/gallery-ceiling-lighting.jpg',
    to: '/projects',
    featured: false,
  },
];

export default function Hero() {
  const [activeRoomIndex, setActiveRoomIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeRoom = HERO_ROOMS[activeRoomIndex];

  useEffect(() => {
    if (isPaused) return undefined;
    const delay = activeRoomIndex === 0 ? 10000 : 5200;
    const timer = window.setTimeout(() => {
      setActiveRoomIndex((prev) => (prev + 1) % HERO_ROOMS.length);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isPaused, activeRoomIndex]);

  return (
    <>
      <section
        className="hero-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Full-Window Horizontal Sliding HD Images */}
        <div className="hero-full__slider" aria-hidden="true">
          <div
            className="hero-full__track"
            style={{ transform: `translateX(-${activeRoomIndex * 100}%)` }}
          >
            {HERO_ROOMS.map((room) => (
              <div key={room.id} className="hero-full__slide">
                <img src={room.image} alt={room.caption} className="hero-full__img" />
              </div>
            ))}
          </div>
          <div className="hero-full__warm-wash" />
        </div>

        <button
          type="button"
          className="hero-full__arrow hero-full__arrow--prev"
          aria-label="Previous interior photo"
          onClick={() =>
            setActiveRoomIndex((prev) => (prev - 1 + HERO_ROOMS.length) % HERO_ROOMS.length)
          }
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          className="hero-full__arrow hero-full__arrow--next"
          aria-label="Next interior photo"
          onClick={() => setActiveRoomIndex((prev) => (prev + 1) % HERO_ROOMS.length)}
        >
          <ChevronRight size={20} />
        </button>

        <div className="container hero-full__overlay hero-full__overlay--clean">
          <div className="hero-full__controls hero-full__controls--wide">
            <div className="hero-full__caption-pill">
              <div>
                <span className="hero-showcase-frame__tag">
                  0{activeRoomIndex + 1} / 0{HERO_ROOMS.length} &middot; {activeRoom.tag}
                </span>
                <div className="hero-full__caption-text">{activeRoom.caption}</div>
              </div>
              <a
                href={activeRoom.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-showcase-frame__cta"
              >
                <MessageCircle size={14} />
                <span>Enquire</span>
              </a>
            </div>

            <div className="hero-full__tabs" role="tablist" aria-label="Preview featured interior rooms">
              {HERO_ROOMS.map((room, index) => (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={index === activeRoomIndex}
                  className={`hero-room-tab ${index === activeRoomIndex ? 'hero-room-tab--active' : ''}`}
                  onClick={() => setActiveRoomIndex(index)}
                >
                  <span className="hero-room-tab__num">0{index + 1}</span>
                  <span>{room.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="discipline-ribbon" aria-label="Interior Disciplines">
        <div className="discipline-ribbon__track">
          {[0, 1].map((groupIndex) => (
            <div key={groupIndex} className="discipline-ribbon__group" aria-hidden={groupIndex === 1}>
              {MARQUEE_DISCIPLINES.map((item) => (
                <Link
                  key={`${groupIndex}-${item}`}
                  to="/services"
                  className="discipline-ribbon__item"
                  tabIndex={groupIndex === 1 ? -1 : undefined}
                >
                  <span className="discipline-ribbon__dot" aria-hidden="true" />
                  <span>{item}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="hero-intro-band" aria-label="Maheswara Interiors Introduction">
        <div className="container hero-intro-band__inner">
          <div>
            <div className="hero-editorial__eyebrow">
              <Sparkles size={13} />
              <span>{BUSINESS_INFO.name} &middot; VIZIANAGARAM</span>
            </div>

            <h1 className="hero-intro-band__title">
              Transforming Spaces Into <em>Timeless, Beautiful</em> Homes
            </h1>
          </div>

          <div className="hero-intro-band__right">
            <p className="hero-intro-band__desc">
              Bespoke residential interiors and complete home improvement solutions &mdash; modular kitchens, wardrobes,
              TV units, pooja rooms, ceilings, and full renovations.
            </p>

            <div className="hero-full__actions" style={{ marginBottom: 0 }}>
              <a
                href={BUSINESS_INFO.primaryWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <MessageCircle size={16} />
                <span>Enquire Now</span>
              </a>

              <Link to="/projects" className="btn btn--outline-dark">
                <span>Explore Our Work</span>
                <ArrowRight size={16} />
              </Link>

              <a href={BUSINESS_INFO.phoneHref} className="btn btn--outline-dark">
                <Phone size={15} />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-strip" aria-label="Featured Interior Spaces">
        <div className="container">
          <div className="featured-strip__header">
            <div>
              <span className="eyebrow">Curated Spaces</span>
              <h2 className="section-heading">Crafted for Everyday Living</h2>
            </div>

            <Link to="/projects" className="btn btn--outline-dark">
              <span>Explore Project Gallery</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="editorial-showcase-grid">
            {FEATURED_SHOWCASE.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className={`editorial-card ${item.featured ? 'editorial-card--large' : ''}`}
              >
                <div className="editorial-card__media">
                  <img src={item.image} alt={item.title} className="editorial-card__img" loading="lazy" />
                  <div className="editorial-card__scrim" />
                </div>
                <div className="editorial-card__overlay">
                  <div>
                    <div className="editorial-card__tag">{item.tag}</div>
                    <h3 className="editorial-card__title">{item.title}</h3>
                    <p className="editorial-card__sub">{item.subtitle}</p>
                  </div>
                  <span className="editorial-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
