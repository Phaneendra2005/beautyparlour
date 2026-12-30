import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { buildServiceEnquiryUrl } from '../data/business';

export type LookbookCategory =
  | 'All'
  | 'Bridal Makeup'
  | 'Glam Makeup'
  | 'Hair Styling'
  | 'Skin Care';

interface LookbookTile {
  id: string;
  category: Exclude<LookbookCategory, 'All'>;
  title: string;
  relatedService: string;
  image: string;
  alt: string;
}

const CATEGORIES: LookbookCategory[] = [
  'All',
  'Bridal Makeup',
  'Glam Makeup',
  'Hair Styling',
  'Skin Care',
];

const LOOKBOOK_TILES: LookbookTile[] = [
  {
    id: 'bridal-portrait',
    category: 'Bridal Makeup',
    title: 'South Indian Bridal Radiance',
    relatedService: 'Bridal Makeup',
    image: '/images/bridal-hero-portrait.webp',
    alt: 'Illustrative bridal beauty campaign portrait in Kanjeevaram silk saree and gold temple jewellery',
  },
  {
    id: 'glam-rose',
    category: 'Glam Makeup',
    title: 'Soft Rose-Gold Occasion Glam',
    relatedService: 'Glam Makeup',
    image: '/images/service-makeup.webp',
    alt: 'Illustrative soft-glam editorial makeup portrait in warm studio lighting',
  },
  {
    id: 'hair-layers',
    category: 'Hair Styling',
    title: 'Layered Feather & Wave Styling',
    relatedService: 'Feather Cut',
    image: '/images/lookbook-glam-hair.webp',
    alt: 'Illustrative glossy layered hair styling editorial portrait',
  },
  {
    id: 'skin-glow',
    category: 'Skin Care',
    title: 'Hydrating Glass-Skin Care',
    relatedService: 'Korean Glass Skin Facial',
    image: '/images/service-skin-care.webp',
    alt: 'Illustrative soothing facial glow skincare editorial photograph',
  },
  {
    id: 'bridal-hair',
    category: 'Hair Styling',
    title: 'Jasmine Mallipoo & Jadai Braid',
    relatedService: 'Bridal Makeup',
    image: '/images/bridal-hairstyle-gajra.webp',
    alt: 'Illustrative braided bridal hairstyle with white jasmine flowers and jadai ornament',
  },
  {
    id: 'bridal-mehandi',
    category: 'Bridal Makeup',
    title: 'Bridal Mehandi & Silk Styling',
    relatedService: 'Bridal Mehandi',
    image: '/images/bridal-mehandi-detail.webp',
    alt: 'Illustrative close-up of bridal mehandi patterns and gold bangles',
  },
];

export function LookbookSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.1);
  const [selectedCategory, setSelectedCategory] = useState<LookbookCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? LOOKBOOK_TILES
      : LOOKBOOK_TILES.filter((item) => item.category === selectedCategory);

  const closeLightbox = () => {
    setLightboxIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="transformations"
      ref={ref}
      className="scroll-mt-16 bg-[#F9F2EE]/70 py-14 sm:py-16 lg:flex lg:min-h-[92svh] lg:items-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Visual-First Header & Minimal Filters */}
        <div
          className={`reveal-base flex flex-col justify-between gap-6 lg:flex-row lg:items-end ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
              Beauty Lookbook
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#493B3D] sm:text-4xl lg:text-5xl">
              Refined Craft Across Every Look
            </h2>
            <p className="mt-2.5 text-xs text-[#493B3D]/70 sm:text-sm">
              Illustrative editorial lookbook — approved client photographs will appear here once
              supplied by the studio.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter lookbook by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                    active
                      ? 'bg-[#493B3D] text-[#FFF9F6]'
                      : 'border border-[#D99AA5]/45 bg-white text-[#493B3D]/80 hover:border-[#C6A16B] hover:text-[#493B3D]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual-First Editorial Tile Grid */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => {
                lastTriggerRef.current = e.currentTarget;
                setLightboxIndex(idx);
              }}
              aria-label={`View ${item.title} (${item.category}) in lightbox`}
              className={`reveal-base group relative overflow-hidden rounded-[1.25rem] border border-[#D99AA5]/25 bg-[#F5E1E4]/30 text-left transition-all duration-500 ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 55}ms` }}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                width={800}
                height={720}
                className="aspect-[11/10] w-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1F21]/75 via-[#2A1F21]/25 to-transparent p-3.5 sm:p-4">
                <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#EAD5B1]">
                  Illustrative · {item.category}
                </span>
                <span className="font-editorial mt-0.5 block text-base font-medium text-[#FFF9F6] sm:text-lg">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1F21]/85 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-[1.75rem] bg-[#FFF9F6] md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3.5 right-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#493B3D] transition-colors hover:bg-[#F5E1E4]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative bg-[#F5E1E4]/35 md:col-span-7">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[55vh] w-full object-cover md:h-full md:max-h-[84vh]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8B6B47]">
                  Illustrative · {activeLightboxItem.category}
                </span>
                <h3 className="font-editorial mt-3 text-3xl font-semibold text-[#493B3D]">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#493B3D]/75">
                  Illustrative beauty campaign look. Real client transformations will appear here
                  once approved for publication.
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#D99AA5]/25 pt-5">
                <a
                  href={buildServiceEnquiryUrl(
                    activeLightboxItem.relatedService,
                    activeLightboxItem.category
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#493B3D] px-5 py-3 text-sm font-medium text-[#FFF9F6] transition-colors hover:bg-[#382C2E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D99AA5]" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                {visibleItems.length > 1 && (
                  <div className="flex items-center justify-between text-xs text-[#493B3D]/75">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + visibleItems.length) % visibleItems.length
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#D99AA5]/45 px-3.5 py-1.5 font-medium hover:bg-[#F5E1E4]/50"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <span>
                      {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % visibleItems.length
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#D99AA5]/45 px-3.5 py-1.5 font-medium hover:bg-[#F5E1E4]/50"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
