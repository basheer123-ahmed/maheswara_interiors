import PageBanner from '../components/PageBanner';
import ProjectGallery from '../components/ProjectGallery';
import EnquiryBanner from '../components/EnquiryBanner';

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        currentPage="Our Projects"
        eyebrow="Project Gallery"
        title="Residential Interiors & Signature Spaces"
        description="Browse modular kitchens, living room TV walls, bespoke wardrobes, pooja rooms, false ceilings, and hall partitions."
        backgroundImage="/images/gallery-living-tv.jpg"
      />
      <ProjectGallery />
      <EnquiryBanner />
    </>
  );
}
