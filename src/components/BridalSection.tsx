import { MessageCircle } from 'lucide-react';
import { buildServiceEnquiryUrl } from '../data/business';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const BRIDAL_FEATURES = [
  'Bridal Makeup',
  'Bridal Mehandi',
  'Lotus Herbal Bridal Facial',
  'Wedding Glow Brightening',
];

export function BridalSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.12);

  return (
    <section
      id="bridal"
      ref={ref}
      className="scroll-mt-16 bg-[#FFF9F6] py-14 sm:py-16 lg:flex lg:min-h-[90svh] lg:items-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Bridal Photography Composition */}
          <div className={`reveal-base lg:col-span-7 ${isVisible ? 'is-visible' : ''}`}>
            <div className="grid gap-3.5 sm:grid-cols-12">
              <div className="overflow-hidden rounded-[1.25rem] border border-[#C6A16B]/25 bg-[#F5E1E4]/30 sm:col-span-7">
                <img
                  src="/images/bridal-hero-portrait.webp"
                  alt="South Indian bride in a maroon and gold Kanjeevaram silk saree with temple jewellery and jasmine flowers"
                  loading="lazy"
                  width={864}
                  height={1152}
                  className="aspect-[3/4] h-full w-full object-cover object-[50%_18%] transition-transform duration-700 hover:scale-[1.02] lg:max-h-[min(66svh,516px)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:col-span-5 sm:grid-cols-1">
                <div className="overflow-hidden rounded-[1.25rem] border border-[#C6A16B]/25 bg-[#F5E1E4]/30">
                  <img
                    src="/images/bridal-hairstyle-gajra.webp"
                    alt="Braided South Indian bridal hairstyle adorned with fresh jasmine garlands and gold jadai"
                    loading="lazy"
                    width={864}
                    height={1152}
                    className="aspect-[4/4] h-full w-full object-cover object-[50%_20%] transition-transform duration-700 hover:scale-[1.03] lg:max-h-[min(32svh,251px)]"
                  />
                </div>
                <div className="overflow-hidden rounded-[1.25rem] border border-[#C6A16B]/25 bg-[#F5E1E4]/30">
                  <img
                    src="/images/bridal-mehandi-detail.webp"
                    alt="South Indian bridal hands adorned with maroon mehandi and gold bangles"
                    loading="lazy"
                    width={864}
                    height={1152}
                    className="aspect-[4/4] h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03] lg:max-h-[min(32svh,251px)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Balanced Editorial Narrative & Single Prominent CTA */}
          <div
            className={`reveal-base lg:col-span-5 ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: '100ms' }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
              Bridal Beauty
            </p>

            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.12] text-[#493B3D] sm:text-4xl lg:text-[2.9rem]">
              Every Bride Deserves Her Beautiful Moment.
            </h2>

            <div className="mt-4 h-px w-16 bg-[#C6A16B]/65" aria-hidden="true" />

            <p className="mt-4 text-sm leading-relaxed text-[#493B3D]/85 sm:text-base">
              Celebrate your special moments with elegant bridal beauty and traditional-inspired
              makeover services.
            </p>

            <ul
              aria-label="Featured bridal services"
              className="mt-6 divide-y divide-[#D99AA5]/25 border-t border-b border-[#D99AA5]/25"
            >
              {BRIDAL_FEATURES.map((item) => (
                <li key={item} className="py-2.5 text-sm font-medium text-[#493B3D]">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={buildServiceEnquiryUrl('Bridal Beauty & Makeup Enquiry', 'Bridal Services')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#493B3D] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFF9F6] transition-colors hover:bg-[#372B2D]"
              >
                <MessageCircle className="h-4 w-4 text-[#EAD5B1]" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
