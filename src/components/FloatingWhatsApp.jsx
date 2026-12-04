import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/interiorData';

export default function FloatingWhatsApp() {
  return (
    <a
      href={BUSINESS_INFO.primaryWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with Maheswara Interiors on WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="floating-whatsapp__label">WhatsApp Enquiry</span>
    </a>
  );
}
