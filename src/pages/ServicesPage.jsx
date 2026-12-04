import PageBanner from '../components/PageBanner';
import ServicesSection from '../components/ServicesSection';
import EnquiryBanner from '../components/EnquiryBanner';

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        currentPage="Services"
        eyebrow="18 Specialized Services"
        title="Complete Interior & Home Improvement Services"
        description="From modular kitchens, TV units, and wardrobes to ceilings, electrical, plumbing, granite, glass, and full renovations."
        backgroundImage="/images/service-modular-kitchen.jpg"
      />
      <ServicesSection />
      <EnquiryBanner />
    </>
  );
}
