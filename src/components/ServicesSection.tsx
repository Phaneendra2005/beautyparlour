import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  PRIMARY_CATEGORIES,
  SERVICE_GROUPS,
  type PrimaryCategoryCard,
  type PrimaryCategoryId,
} from '../data/services';
import { buildGeneralEnquiryUrl, buildServiceEnquiryUrl } from '../data/business';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function ServicesSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.1);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const [explorerCategoryId, setExplorerCategoryId] = useState<PrimaryCategoryId | null>(null);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null);

  const activeCategory: PrimaryCategoryCard | null =
    PRIMARY_CATEGORIES.find((c) => c.id === explorerCategoryId) ?? null;

  const categorySubgroups = explorerCategoryId
    ? SERVICE_GROUPS.filter((g) => g.primaryCategory === explorerCategoryId)
    : [];

  const openExplorer = (categoryId: PrimaryCategoryId, triggerEl?: HTMLElement | null) => {
    if (triggerEl) lastTriggerRef.current = triggerEl;
    setExplorerCategoryId(categoryId);
    setSelectedSubcategoryId(null);
  };

  const closeExplorer = () => {
    setExplorerCategoryId(null);
    setSelectedSubcategoryId(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  };

  useEffect(() => {
    if (!explorerCategoryId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeExplorer();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [explorerCategoryId]);

  return (
    <section
      id="services"
      ref={ref}
      className="scroll-mt-16 bg-[#F9F2EE]/70 py-14 sm:py-16 lg:flex lg:min-h-[90svh] lg:items-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Editorial Header */}
        <div className={`reveal-base max-w-2xl ${isVisible ? 'is-visible' : ''}`}>
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
            Service Discovery
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#493B3D] sm:text-4xl lg:text-5xl">
            Explore Our Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#493B3D]/75 sm:text-base">
            Select a category to browse treatments, haircuts, facials, and bridal services.
          </p>
        </div>

        {/* Four Category Cards in One Horizontal Row on Desktop */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PRIMARY_CATEGORIES.map((category, idx) => {
            const isPortraitCrop = category.id === 'bridal-services';
            return (
              <article
                key={category.id}
                className={`reveal-base group h-full ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${idx * 65}ms` }}
              >
                <button
                  type="button"
                  onClick={(e) => openExplorer(category.id, e.currentTarget)}
                  aria-label={`Explore ${category.title} services`}
                  className="flex h-full w-full flex-col overflow-hidden rounded-[1.25rem] border border-[#D99AA5]/30 bg-white text-left transition-colors duration-300 hover:border-[#C6A16B]/70"
                >
                  <div className="relative w-full overflow-hidden bg-[#F5E1E4]/35">
                    <img
                      src={category.image}
                      alt={category.imageAlt}
                      loading="lazy"
                      width={800}
                      height={640}
                      className={`aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                        isPortraitCrop ? 'object-[50%_18%]' : 'object-center'
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8B6B47]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#493B3D]">
                        {category.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#493B3D]/75 sm:text-sm">
                        {category.description}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#493B3D] transition-colors group-hover:text-[#8B6B47]">
                      <span>Explore Services</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#C6A16B] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Responsive Service Explorer Modal / Drawer */}
      {activeCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="explorer-heading"
          className="fixed inset-0 z-50 flex justify-end bg-[#2A1F21]/55 backdrop-blur-sm transition-opacity"
          onClick={closeExplorer}
        >
          <div
            className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#FFF9F6] md:max-w-2xl md:border-l md:border-[#D99AA5]/30 lg:max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Explorer Header */}
            <div className="flex items-center justify-between border-b border-[#D99AA5]/25 bg-[#FFF9F6] px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                {selectedSubcategoryId && (
                  <button
                    type="button"
                    onClick={() => setSelectedSubcategoryId(null)}
                    aria-label="Back to subcategories"
                    className="inline-flex items-center gap-1 rounded-full border border-[#D99AA5]/45 bg-white px-3 py-1.5 text-xs font-medium text-[#493B3D] transition-colors hover:border-[#C6A16B]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Subcategories</span>
                  </button>
                )}
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#8B6B47]">
                  {activeCategory.title}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeExplorer}
                aria-label="Close service explorer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D99AA5]/45 bg-white text-[#493B3D] transition-colors hover:bg-[#F5E1E4]/60"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Explorer Content */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              {/* Category Banner with Image */}
              <div className="grid items-center gap-5 rounded-2xl border border-[#D99AA5]/25 bg-white p-4 sm:grid-cols-12 sm:p-5">
                <div className="overflow-hidden rounded-xl bg-[#F5E1E4]/35 sm:col-span-5">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    className={`aspect-[4/3] w-full object-cover ${
                      activeCategory.id === 'bridal-services'
                        ? 'object-[50%_20%]'
                        : 'object-center'
                    }`}
                  />
                </div>
                <div className="sm:col-span-7">
                  <h3
                    id="explorer-heading"
                    className="font-editorial text-3xl font-semibold text-[#493B3D] sm:text-4xl"
                  >
                    {activeCategory.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#493B3D]/75">
                    {activeCategory.description}
                  </p>
                  <a
                    href={buildGeneralEnquiryUrl(activeCategory.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#493B3D] px-5 py-2.5 text-xs font-medium text-[#FFF9F6] transition-colors hover:bg-[#372B2D]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#D99AA5]" aria-hidden="true" />
                    <span>Enquire About {activeCategory.title}</span>
                  </a>
                </div>
              </div>

              {/* Switch Between the 4 Categories Quickly */}
              <div
                role="tablist"
                aria-label="Switch service category"
                className="mt-6 flex flex-wrap gap-2"
              >
                {PRIMARY_CATEGORIES.map((cat) => {
                  const active = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => openExplorer(cat.id)}
                      className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#493B3D] text-[#FFF9F6]'
                          : 'border border-[#D99AA5]/40 bg-white text-[#493B3D]/80 hover:border-[#C6A16B]'
                      }`}
                    >
                      {cat.title}
                    </button>
                  );
                })}
              </div>

              {/* Subcategories (Services shown only after selecting a subcategory) */}
              <div className="mt-7">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8B6B47]">
                  Select a Subcategory
                </p>

                <div className="mt-3 space-y-3">
                  {categorySubgroups.map((group) => {
                    const isExpanded = selectedSubcategoryId === group.id;
                    return (
                      <div
                        key={group.id}
                        className="overflow-hidden rounded-2xl border border-[#D99AA5]/30 bg-white transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedSubcategoryId((prev) =>
                              prev === group.id ? null : group.id
                            )
                          }
                          aria-expanded={isExpanded}
                          aria-controls={`explorer-subgroup-${group.id}`}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FFF9F6]"
                        >
                          <div>
                            <span className="font-editorial block text-2xl font-semibold text-[#493B3D]">
                              {group.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#8B6B47]">
                              {group.services.length}{' '}
                              {group.services.length === 1 ? 'service' : 'services'}
                            </span>
                          </div>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#493B3D]/70 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isExpanded && (
                          <div
                            id={`explorer-subgroup-${group.id}`}
                            className="border-t border-[#D99AA5]/20 bg-[#FFF9F6]/60 px-5 py-4"
                          >
                            <p className="text-sm leading-relaxed text-[#493B3D]/80">
                              {group.description}
                            </p>

                            {group.disclaimer && (
                              <p className="mt-3 rounded-xl border border-[#AAB7A0]/50 bg-[#AAB7A0]/15 px-3.5 py-2.5 text-xs text-[#493B3D]/85">
                                {group.disclaimer}
                              </p>
                            )}

                            <ul className="mt-4 divide-y divide-[#D99AA5]/20 border-t border-[#D99AA5]/20">
                              {group.services.map((service) => (
                                <li
                                  key={`${group.id}-${service.name}`}
                                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                                >
                                  <span className="text-sm font-medium text-[#493B3D]">
                                    {service.name}
                                  </span>

                                  <a
                                    href={buildServiceEnquiryUrl(service.name, group.title)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Enquire on WhatsApp about ${service.name}`}
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A16B]/55 bg-white px-3.5 py-1.5 text-xs font-medium text-[#493B3D] transition-colors hover:border-[#493B3D] hover:bg-[#493B3D] hover:text-[#FFF9F6]"
                                  >
                                    <MessageCircle
                                      className="h-3.5 w-3.5 text-[#C6A16B]"
                                      aria-hidden="true"
                                    />
                                    <span>Enquire on WhatsApp</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
