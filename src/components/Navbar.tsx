import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS, buildGeneralEnquiryUrl } from '../data/business';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'bridal', label: 'Bridal', href: '#bridal' },
  { id: 'transformations', label: 'Lookbook', href: '#transformations' },
  { id: 'visit-studio', label: 'Visit Us', href: '#visit-studio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('home');
      const heroThreshold = heroEl
        ? Math.max(240, heroEl.offsetHeight - window.innerHeight * 0.45)
        : window.innerHeight * 0.8;

      setScrolledPastHero(window.scrollY > heroThreshold);

      // Use true document Y via getBoundingClientRect() + scrollY so nested anchors like #visit-studio match accurately
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';
      let bestTop = -Infinity;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const absTop = el.getBoundingClientRect().top + window.scrollY;
        if (absTop <= scrollMarker && absTop > bestTop) {
          bestTop = absTop;
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  // No border-b or heavy shadow over the hero—prevents any 1px dark seam at the header boundary
  const headerClasses = scrolledPastHero
    ? 'bg-[#FFF9F6]/95 backdrop-blur-md text-[#493B3D]'
    : 'bg-transparent text-[#FFF9F6]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${headerClasses}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="group flex flex-col leading-none focus-visible:rounded-sm"
          aria-label="Latha Beauty Makeover — Home"
        >
          <span
            className={`font-editorial text-2xl font-semibold tracking-wide transition-colors duration-300 sm:text-[26px] ${
              scrolledPastHero ? 'text-[#493B3D]' : 'text-[#EAD5B1]'
            }`}
          >
            Latha
          </span>
          <span
            className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.26em] transition-colors duration-300 ${
              scrolledPastHero ? 'text-[#8B6B47]' : 'text-[#FFF9F6]/80'
            }`}
          >
            Beauty Makeover
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-300 ${
                  scrolledPastHero
                    ? isActive
                      ? 'text-[#493B3D]'
                      : 'text-[#493B3D]/65 hover:text-[#493B3D]'
                    : isActive
                      ? 'text-[#EAD5B1]'
                      : 'text-[#FFF9F6]/85 hover:text-[#FFF9F6]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px w-full origin-left bg-[#C6A16B] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href={buildGeneralEnquiryUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition-colors duration-300 sm:inline-flex ${
              scrolledPastHero
                ? 'bg-[#493B3D] text-[#FFF9F6] hover:bg-[#382C2E]'
                : 'border border-[#C6A16B]/55 bg-[#140F0B]/40 text-[#FFF9F6] backdrop-blur-sm hover:bg-[#C6A16B]/20'
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D99AA5]" aria-hidden="true" />
            <span>Book on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              scrolledPastHero
                ? 'border-[#D99AA5]/40 bg-white/85 text-[#493B3D] hover:bg-[#F5E1E4]'
                : 'border-[#FFF9F6]/25 bg-[#140F0B]/45 text-[#FFF9F6] hover:bg-[#140F0B]/75'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${
          mobileOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="bg-[#FFF9F6] px-6 py-5 text-[#493B3D] shadow-lg"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F5E1E4]/70 text-[#493B3D]'
                        : 'text-[#493B3D]/80 hover:bg-[#F5E1E4]/40 hover:text-[#493B3D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#C6A16B]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-[#D99AA5]/25 pt-4">
            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#493B3D] px-5 py-3 text-sm font-medium text-[#FFF9F6] transition-colors hover:bg-[#382C2E]"
            >
              <MessageCircle className="h-4 w-4 text-[#D99AA5]" aria-hidden="true" />
              <span>Book Appointment on WhatsApp</span>
            </a>
            <p className="mt-2.5 text-center text-xs text-[#493B3D]/65">
              {BUSINESS.phoneDisplay} · {BUSINESS.city}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
