import PageBanner from '../components/PageBanner';
import ServicesSection from '../components/ServicesSection';
import EnquiryBanner from '../components/EnquiryBanner';

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        currentPage="Services"
        eyebrow="18 Specialized Services · Vizianagaram"
        title="Complete Interior & Home Improvement Services in Vizianagaram"
        description="From modular kitchens, wardrobes, TV units, and pooja rooms to ceilings, electrical, plumbing, granite, glass, and full renovations from our Dasannapet Main Rd studio."
        backgroundImage="/images/service-modular-kitchen.jpg"
      />
      <ServicesSection />
      <EnquiryBanner />
    </>
  );
}
