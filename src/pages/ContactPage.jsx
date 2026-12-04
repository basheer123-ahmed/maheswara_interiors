import PageBanner from '../components/PageBanner';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <>
      <PageBanner
        currentPage="Contact Us"
        eyebrow="Get In Touch"
        title="Start Your Interior Project With Us"
        description="Serving Dasannapet Main Rd, Jammu Narayana Puram Rural, Vizianagaram, Andhra Pradesh 535002. Call 93976 63999, message us on WhatsApp, or send your requirement details below."
        backgroundImage="/images/gallery-ceiling-lighting.jpg"
      />
      <ContactSection />
    </>
  );
}
