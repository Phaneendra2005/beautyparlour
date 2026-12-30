import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

const STUDIO_HIGHLIGHTS = [
  {
    index: '01',
    text: 'Hair care, skin treatments, personal grooming, and bridal services under one roof.',
  },
  {
    index: '02',
    text: 'Thoughtfully suited for everyday salon care as well as wedding and festive occasions.',
  },
  {
    index: '03',
    text: 'Personalised beauty enquiries and direct appointment coordination via WhatsApp.',
  },
  {
    index: '04',
    text: "Local Nandyala studio on Main Road, opposite the Municipal High School in NGO's Colony.",
  },
];

export function StudioSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.15);

  return (
    <section
      id="studio"
      ref={ref}
      className="scroll-mt-16 bg-[#FFF9F6] py-14 sm:py-16 lg:flex lg:min-h-[86svh] lg:items-center lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Studio Vanity Atmosphere Photograph */}
        <div
          className={`reveal-base flex justify-center lg:col-span-5 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="overflow-hidden rounded-[1.5rem] border border-[#D99AA5]/30 bg-[#F5E1E4]/20">
            <img
              src="/images/brand-intro.webp"
              alt="Calm sunlit beauty vanity with pale roses, jasmine buds, and botanical serums"
              loading="lazy"
              width={864}
              height={1152}
              className="block max-h-[340px] w-auto object-contain sm:max-h-[400px] lg:max-h-[min(66svh,470px)]"
            />
          </div>
        </div>

        {/* Concise Editorial Copy & Restrained Highlights */}
        <div
          className={`reveal-base lg:col-span-7 ${isVisible ? 'is-visible' : ''}`}
          style={{ transitionDelay: '100ms' }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
            The Studio &amp; Personal Touch
          </p>

          <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.15] text-[#493B3D] sm:text-4xl lg:text-[2.9rem]">
            Beauty Is Personal. So Is Every Makeover.
          </h2>

          <div className="mt-4 h-px w-16 bg-[#C6A16B]/60" aria-hidden="true" />

          <p className="mt-4 text-base leading-relaxed text-[#493B3D]/85">
            Every visit starts by listening to what helps you feel comfortable and radiant—whether
            you are coming in for eyebrow grooming, a relaxing hair spa, or preparing for a bridal
            celebration.
          </p>

          <ul className="mt-6 divide-y divide-[#D99AA5]/25 border-t border-b border-[#D99AA5]/25">
            {STUDIO_HIGHLIGHTS.map((item) => (
              <li key={item.index} className="flex items-baseline gap-4 py-3">
                <span className="font-editorial text-lg font-medium text-[#C6A16B]">
                  {item.index}
                </span>
                <span className="text-sm leading-relaxed text-[#493B3D]/80">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
