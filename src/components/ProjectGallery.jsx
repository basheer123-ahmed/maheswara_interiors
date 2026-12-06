import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageCircle, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_PROJECTS } from '../data/interiorData';

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredProjects =
    activeCategory === 'all'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeCategory);

  const selectedProject = selectedIndex !== null ? filteredProjects[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % filteredProjects.length);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredProjects.length]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setSelectedIndex(null);
  };

  return (
    <section id="projects" className="section section--white">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow">Our Projects &middot; Vizianagaram</span>
            <h2 className="section-heading">Vizianagaram Interior Portfolio &amp; Signature Spaces</h2>
          </div>
          <p className="section-lead">
            Explore modular kitchens, living room TV units, bespoke wardrobes, pooja rooms, false ceilings, and hall
            partitions crafted across Vizianagaram, Andhra Pradesh. Click any photograph to inspect it in full detail.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects by room category">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`filter-tab ${activeCategory === category.id ? 'filter-tab--active' : ''}`}
              onClick={() => handleCategoryChange(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredProjects.map((project, index) => (
            <article key={project.id} className="gallery-card">
              <div
                className="gallery-card__media"
                role="button"
                tabIndex={0}
                aria-label={`View enlarged photograph of ${project.title}`}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedIndex(index);
                  }
                }}
              >
                <img
                  src={project.image}
                  alt={`${project.title} in Vizianagaram — ${project.categoryLabel}`}
                  className="gallery-card__img"
                  loading="lazy"
                />
                <div className="gallery-card__overlay">
                  <span className="gallery-card__zoom-pill">
                    <Expand size={14} />
                    <span>View Larger</span>
                  </span>
                </div>
              </div>

              <div className="gallery-card__body">
                <div className="gallery-card__cat">{project.categoryLabel}</div>
                <h3 className="gallery-card__title">{project.title}</h3>
                <div className="gallery-card__scope">{project.scope}</div>
                <p className="gallery-card__desc">{project.description}</p>

                <div className="gallery-card__footer">
                  <button
                    type="button"
                    className="gallery-card__view-btn"
                    onClick={() => setSelectedIndex(index)}
                  >
                    <Expand size={14} />
                    <span>Enlarge</span>
                  </button>

                  <a
                    href={project.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                    style={{ padding: '9px 15px', fontSize: '0.76rem' }}
                  >
                    <MessageCircle size={14} />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox__dialog" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close project lightbox"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={18} />
            </button>

            <div className="lightbox__media">
              <img src={selectedProject.image} alt={selectedProject.title} className="lightbox__img" />

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox__nav-btn lightbox__nav-btn--prev"
                    aria-label="Previous project"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)
                    }
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav-btn lightbox__nav-btn--next"
                    aria-label="Next project"
                    onClick={() => setSelectedIndex((prev) => (prev + 1) % filteredProjects.length)}
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="lightbox__info">
              <div>
                <div className="gallery-card__cat">{selectedProject.categoryLabel}</div>
                <h3
                  className="section-heading"
                  style={{ fontSize: '1.9rem', marginBottom: '10px', lineHeight: 1.15 }}
                >
                  {selectedProject.title}
                </h3>
                <p className="gallery-card__scope" style={{ marginBottom: '16px' }}>
                  {selectedProject.scope}
                </p>
                <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                  {selectedProject.description}
                </p>
              </div>

              <div style={{ display: 'grid', gap: '10px' }}>
                <a
                  href={selectedProject.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <MessageCircle size={16} />
                  <span>Enquire About Similar Design</span>
                </a>
                <button
                  type="button"
                  className="btn btn--outline-dark"
                  onClick={() => setSelectedIndex(null)}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
