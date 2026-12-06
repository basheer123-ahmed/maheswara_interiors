import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Clock, MessageCircle, X } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import EnquiryBanner from '../components/EnquiryBanner';
import { BLOG_CATEGORIES, BLOG_POSTS, BUSINESS_INFO } from '../data/interiorData';

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredPosts =
    activeCategory === 'all' ? BLOG_POSTS : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const selectedPost = selectedIndex !== null ? filteredPosts[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % filteredPosts.length);
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + filteredPosts.length) % filteredPosts.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filteredPosts.length]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setSelectedIndex(null);
  };

  return (
    <>
      <PageBanner
        currentPage="Blogs"
        eyebrow="Design Journal & Guides"
        title="Interior Design Ideas & Home Planning Guides"
        description={`Practical guides from ${BUSINESS_INFO.shortName} in ${BUSINESS_INFO.city} on modular kitchens, wardrobes, pooja units, false ceilings, waterproofing, and budgeting.`}
        backgroundImage="/images/gallery-living-tv.jpg"
      />

      <section id="blogs" className="section section--white" aria-labelledby="blogs-heading">
        <div className="container">
          <div className="section-header-split">
            <div>
              <span className="eyebrow">Homeowner Guides</span>
              <h2 id="blogs-heading" className="section-heading">
                Tips, Layouts &amp; Material Insights
              </h2>
            </div>
            <p className="section-lead">
              Explore practical articles written for homeowners across {BUSINESS_INFO.city} and {BUSINESS_INFO.state}
              . Click any article to read the full checklist.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter blog articles by topic">
            {BLOG_CATEGORIES.map((category) => {
              const count =
                category.id === 'all'
                  ? BLOG_POSTS.length
                  : BLOG_POSTS.filter((post) => post.category === category.id).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  className={`filter-tab ${activeCategory === category.id ? 'filter-tab--active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  {category.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="blogs-grid">
            {filteredPosts.map((post, index) => (
              <article
                key={post.id}
                className="blog-card"
                itemScope
                itemType="https://schema.org/BlogPosting"
              >
                <div
                  className="blog-card__media"
                  role="button"
                  tabIndex={0}
                  aria-label={`Read article: ${post.title}`}
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedIndex(index);
                    }
                  }}
                >
                  <img
                    src={post.image}
                    alt={`${post.title} — ${BUSINESS_INFO.shortName}`}
                    className="blog-card__img"
                    loading="lazy"
                    itemProp="image"
                  />
                  <span className="blog-card__pill">{post.publishedLabel}</span>
                </div>

                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span className="blog-card__cat">{post.categoryLabel}</span>
                    <span className="blog-card__time">
                      <Clock size={13} aria-hidden="true" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="blog-card__title" itemProp="headline">
                    {post.title}
                  </h3>
                  <p className="blog-card__excerpt" itemProp="description">
                    {post.excerpt}
                  </p>

                  <div className="blog-card__actions">
                    <button
                      type="button"
                      className="btn btn--charcoal blog-card__read-btn"
                      onClick={() => setSelectedIndex(index)}
                    >
                      <BookOpen size={15} />
                      <span>Read Article</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPost && (
        <div
          className="lightbox blog-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPost.title}
          onClick={() => setSelectedIndex(null)}
        >
          <article className="blog-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close article"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={20} />
            </button>

            <div className="blog-modal__hero">
              <img src={selectedPost.image} alt={selectedPost.title} className="blog-modal__img" />
            </div>

            <div className="blog-modal__content">
              <div className="blog-card__meta">
                <span className="blog-card__cat">{selectedPost.categoryLabel}</span>
                <span className="blog-card__time">
                  <Clock size={13} aria-hidden="true" />
                  <span>{selectedPost.readTime}</span>
                </span>
              </div>

              <h2 className="blog-modal__title">{selectedPost.title}</h2>

              <div className="blog-modal__highlights">
                <div className="blog-modal__highlights-label">Key Takeaways</div>
                <ul>
                  {selectedPost.highlights.map((point) => (
                    <li key={point}>
                      <Check size={14} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="blog-modal__paragraphs">
                {selectedPost.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="blog-modal__footer">
                <div className="blog-modal__nav">
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev - 1 + filteredPosts.length) % filteredPosts.length)
                    }
                  >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => setSelectedIndex((prev) => (prev + 1) % filteredPosts.length)}
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <a
                  href={selectedPost.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <MessageCircle size={15} />
                  <span>Discuss on WhatsApp</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      )}

      <EnquiryBanner />
    </>
  );
}
