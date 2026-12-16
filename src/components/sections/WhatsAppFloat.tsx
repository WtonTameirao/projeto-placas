import { Phone } from 'lucide-react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '@/lib/utils';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl(WHATSAPP_MESSAGES.cta)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-full font-semibold text-sm shadow-2xl shadow-[#25D366]/40 hover:bg-[#22BB5D] transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/50"
    >
      <Phone className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}