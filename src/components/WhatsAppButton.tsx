import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '6281234567890';
  const message = 'Halo Admin TK Kartika, saya ingin bertanya tentang pendaftaran siswa baru.';
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-2xl shadow-2xl hover:scale-110 transition-transform active:scale-95 group flex items-center gap-3"
      aria-label="Chat WhatsApp"
    >
      <div className="hidden group-hover:block whitespace-nowrap text-[10px] font-black uppercase tracking-widest pl-2">
        Tanya Admin
      </div>
      <MessageCircle size={24} />
      
      {/* Pulse notification effect */}
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-[#25D366] border-2 border-white"></span>
      </span>
    </a>
  );
}
