import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import EnquiryBanner from '../components/EnquiryBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection previewLimit={6} />
      <WhyChooseUs />
      <EnquiryBanner />
    </>
  );
}
