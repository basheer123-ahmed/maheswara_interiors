import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/interiorData';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar__inner">
          <ShieldCheck size={14} className="top-bar__icon" aria-hidden="true" />
          <span className="top-bar__text">
            Complete Home Interiors{' '}
            <span className="top-bar__hide-mobile">&amp; Renovations &bull; Dasannapet Main Rd</span> &bull;
            Vizianagaram &bull;{' '}
            <a href={BUSINESS_INFO.phoneHref} className="top-bar__link">
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </span>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark" aria-label="Maheswara Interiors Home" onClick={handleNavClick}>
            <img src="/images/logo.png" alt="Maheswara Interiors Logo" className="brand-mark__logo" />
            <span className="brand-mark__text">
              <span className="brand-mark__name">MAHESWARA</span>
              <span className="brand-mark__sub">Interiors</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <a href={BUSINESS_INFO.phoneHref} className="header-phone" aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}>
              <Phone size={15} strokeWidth={2} />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary header-cta"
            >
              <MessageCircle size={15} />
              <span>Enquire Now</span>
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <nav className="mobile-drawer__links" aria-label="Mobile Menu">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="mobile-drawer__link"
                onClick={handleNavClick}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} />
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--outline-dark">
              <Phone size={16} />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              onClick={handleNavClick}
            >
              <MessageCircle size={16} />
              <span>Enquire Now on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
