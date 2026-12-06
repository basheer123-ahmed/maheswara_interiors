import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import StudioLocationSection from '../components/StudioLocationSection';
import FaqSection from '../components/FaqSection';
import EnquiryBanner from '../components/EnquiryBanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <StudioLocationSection />
      <FaqSection />
      <EnquiryBanner />
    </>
  );
}
