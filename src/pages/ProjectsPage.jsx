import PageBanner from '../components/PageBanner';
import ProjectGallery from '../components/ProjectGallery';
import EnquiryBanner from '../components/EnquiryBanner';

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        currentPage="Our Projects"
        eyebrow="Project Gallery · Vizianagaram"
        title="Residential Interiors & Signature Spaces in Vizianagaram"
        description="Browse modular kitchens, living room TV walls, bespoke wardrobes, pooja rooms, false ceilings, and hall partitions across Vizianagaram, Andhra Pradesh."
        backgroundImage="/images/gallery-living-tv.jpg"
      />
      <ProjectGallery />
      <EnquiryBanner />
    </>
  );
}
