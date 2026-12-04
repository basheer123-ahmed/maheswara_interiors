import { useEffect, useState } from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorData';

function formatIstNow() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date());
}

export default function StudioLocationSection() {
  const [istTime, setIstTime] = useState(formatIstNow);
  const [locating, setLocating] = useState(false);
  const [locationNote, setLocationNote] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstTime(formatIstNow());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLiveDirections = () => {
    if (!navigator.geolocation) {
      window.open(BUSINESS_INFO.directionsUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setLocating(true);
    setLocationNote('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const liveUrl = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${encodeURIComponent(
          BUSINESS_INFO.address
        )}`;
        setLocating(false);
        setLocationNote('Live GPS route opened in Google Maps.');
        window.open(liveUrl, '_blank', 'noopener,noreferrer');
      },
      () => {
        setLocating(false);
        setLocationNote('Opened Google Maps directions to our Vizianagaram studio.');
        window.open(BUSINESS_INFO.directionsUrl, '_blank', 'noopener,noreferrer');
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  return (
    <section id="location" className="section section--beige" aria-labelledby="studio-location-heading">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">
              Studio Location &amp; Service Area &middot; {BUSINESS_INFO.city}
            </span>
            <h2 id="studio-location-heading" className="section-heading">
              Visit {BUSINESS_INFO.shortName} in {BUSINESS_INFO.city}
            </h2>
          </div>

          <div className="location-live-pill" aria-live="polite">
            <span className="location-live-pill__dot" aria-hidden="true" />
            <Clock size={14} aria-hidden="true" />
            <span>
              Live Local Time (IST): <strong>{istTime}</strong>
            </span>
          </div>
        </div>

        <div className="location-showcase-grid">
          <div className="contact-card location-details-card">
            <div className="location-badge-row">
              <span className="location-pin-badge">
                <MapPin size={14} />
                <span>Pinned Studio Address</span>
              </span>
              <span className="location-pin-code">PIN {BUSINESS_INFO.postalCode}</span>
            </div>

            <address className="location-address-block">
              <strong>{BUSINESS_INFO.name}</strong>
              <span>{BUSINESS_INFO.locality}</span>
              <span>
                {BUSINESS_INFO.city}, {BUSINESS_INFO.state} {BUSINESS_INFO.postalCode}
              </span>
            </address>

            <div className="location-areas-wrap">
              <div className="location-areas-label">Areas We Serve Across {BUSINESS_INFO.city}</div>
              <ul className="location-areas-list">
                {BUSINESS_INFO.serviceAreas.map((area) => (
                  <li key={area} className="location-area-chip">
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="location-actions-grid">
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleLiveDirections}
                disabled={locating}
              >
                <Navigation size={15} />
                <span>{locating ? 'Pinpointing Route...' : 'Live Directions From Me'}</span>
              </button>

              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                <ExternalLink size={15} />
                <span>Open Pin on Maps</span>
              </a>

              <a href={BUSINESS_INFO.phoneHref} className="btn btn--charcoal">
                <Phone size={15} />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.primaryWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Studio</span>
              </a>
            </div>

            {locationNote && (
              <p className="location-status-note" role="status">
                {locationNote}
              </p>
            )}
          </div>

          <div className="contact-map-card location-map-panel">
            <div className="contact-map-card__header">
              <div>
                <span className="eyebrow" style={{ marginBottom: '4px' }}>
                  Exact Location Pin
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.35rem',
                    fontWeight: 600,
                    color: 'var(--color-charcoal)',
                  }}
                >
                  {BUSINESS_INFO.locality}, {BUSINESS_INFO.city}
                </h3>
              </div>

              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
                style={{ padding: '10px 16px', fontSize: '0.78rem' }}
              >
                <MapPin size={14} />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="contact-map-card__frame location-map-panel__frame">
              <iframe
                title="Maheswara Interiors Vizianagaram Exact Location Map"
                src={BUSINESS_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
