import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildGeneralEnquiryUrl } from '../data/business';

export function FloatingWhatsApp() {
  const [showFloating, setShowFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('home');
      const threshold = heroEl
        ? Math.max(300, heroEl.offsetHeight - window.innerHeight * 0.4)
        : 400;
      setShowFloating(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildGeneralEnquiryUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Latha Beauty Makeover on WhatsApp"
      className={`fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#C6A16B]/65 bg-[#493B3D] px-4 py-3 text-xs font-medium tracking-wide text-[#FFF9F6] shadow-[0_14px_34px_-10px_rgba(73,59,61,0.5)] transition-all duration-400 hover:bg-[#372B2D] sm:right-6 sm:bottom-6 sm:px-5 sm:py-3.5 sm:text-sm ${
        showFloating
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <MessageCircle className="h-4 w-4 text-[#D99AA5] sm:h-5 sm:w-5" aria-hidden="true" />
      <span>WhatsApp Enquiry</span>
    </a>
  );
}
