import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildGeneralEnquiryUrl } from '../data/business';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Lookbook', href: '#transformations' },
  { label: 'Visit Us', href: '#visit-studio' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_CATEGORIES = [
  { label: 'Hair Care', href: '#services' },
  { label: 'Skin Care', href: '#services' },
  { label: 'Makeup', href: '#services' },
  { label: 'Bridal Services', href: '#bridal' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D99AA5]/30 bg-[#FFF9F6] text-[#493B3D]">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-20 sm:px-8 sm:pb-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <div className="flex flex-col leading-none">
              <span className="font-editorial text-3xl font-semibold text-[#493B3D]">
                Latha
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.28em] text-[#8B6B47]">
                Beauty Makeover
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#493B3D]/75">
              Personalised beauty, hair care, skincare, makeup, and bridal services for women in
              Nandyala, Andhra Pradesh.
            </p>
            <p className="font-editorial mt-4 text-lg italic text-[#8B6B47]">
              Made with care for your beauty and confidence.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B6B47]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#493B3D]/80 transition-colors hover:text-[#493B3D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Categories */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B6B47]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <a
                    href={cat.href}
                    className="text-[#493B3D]/80 transition-colors hover:text-[#493B3D]"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B6B47]">
              Contact &amp; Address
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#493B3D]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C6A16B]" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A16B]" aria-hidden="true" />
                <a href={BUSINESS.phoneHref} className="hover:underline">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildGeneralEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#493B3D] px-4 py-2 text-xs font-medium text-[#FFF9F6] transition-colors hover:bg-[#382C2E]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#D99AA5]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A16B]/55 bg-white px-4 py-2 text-xs font-medium text-[#493B3D] transition-colors hover:bg-[#F5E1E4]/40"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C6A16B]" aria-hidden="true" />
                  <span>{BUSINESS.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-hairline mt-12 h-px w-full" aria-hidden="true" />

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-[#493B3D]/65 sm:flex-row sm:pr-44">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Nandyala, Andhra Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
