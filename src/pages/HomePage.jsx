import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import EnquiryBanner from '../components/EnquiryBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection previewLimit={6} />
      <WhyChooseUs />
      <EnquiryBanner />
    </>
  );
}
