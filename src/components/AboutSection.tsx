import { ArrowRight } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AboutSection() {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(0.15);

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-mt-16 bg-[#FFF9F6] py-12 sm:py-16 lg:flex lg:min-h-[90svh] lg:items-center lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Uploaded Owner Photograph (full portrait preserved without cropping) */}
        <div
          className={`reveal-base flex justify-center lg:col-span-5 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="overflow-hidden rounded-[1.5rem] border border-[#C6A16B]/35 bg-[#F5E1E4]/20">
            <img
              src="/images/owner-portrait.webp"
              alt="Owner of Latha Beauty Makeover seated at the studio reception desk in a traditional ivory and crimson silk saree"
              loading="lazy"
              width={1200}
              height={1600}
              className="block max-h-[360px] w-auto object-contain sm:max-h-[430px] lg:max-h-[min(68svh,510px)]"
            />
          </div>
        </div>

        {/* Editorial Narrative */}
        <div
          className={`reveal-base lg:col-span-7 ${isVisible ? 'is-visible' : ''}`}
          style={{ transitionDelay: '100ms' }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8B6B47]">
            About the Parlour · Nandyala
          </p>

          <h1 className="font-editorial mt-3 text-3xl font-semibold leading-[1.12] tracking-tight text-[#493B3D] sm:text-4xl lg:text-[3.1rem]">
            Your Beauty. Your Confidence. Your Signature.
          </h1>

          <div className="mt-4 h-px w-16 bg-[#C6A16B]/60" aria-hidden="true" />

          <p className="mt-4 text-base leading-relaxed text-[#493B3D]/85">
            Welcome to Latha Beauty Makeover, where beauty, care and creativity come together.
            Explore professional beauty services designed to help you look and feel your best,
            from everyday grooming and skincare to special occasion and bridal beauty.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[#493B3D]/75 sm:text-base">
            Located on Main Road in NGO&apos;s Colony, Lalitanagar, Nandyala, our women&apos;s
            studio brings hair care, facials, waxing, mehandi, makeup, and bridal preparation
            together in a calm, welcoming space.
          </p>

          <div className="mt-7">
            <a
              href="#services"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#493B3D] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFF9F6] transition-colors duration-300 hover:bg-[#372B2D]"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 text-[#EAD5B1] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
