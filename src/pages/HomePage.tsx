import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  Hammer,
  HardHat,
  MessageCircle,
  Phone,
  Ruler,
  Scale,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import {
  HERO_SLIDES,
  IMAGES,
  PROPOSED_COMPANY_VALUES,
  PROPOSED_WORKFLOW_STEPS,
  SERVICES_LIST,
  SHOWCASE_ITEMS,
  ShowcaseCategory,
  ShowcaseItem,
} from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { ArchitecturalPlanSvg, SafeArchitecturalImage } from '../components/ArchitecturalVisuals';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ArchitecturalDivider, Reveal } from '../components/MotionPrimitives';

const HOME_FILTER_CATEGORIES: ShowcaseCategory[] = [
  'All',
  'Modern Ghanaian Homes',
  'Single-Storey Homes',
  'Two-Storey Houses',
  'Contemporary Apartments',
  'Commercial Concepts',
  'Floor Plan Illustrations',
  'Exterior Concepts',
  'Interior Inspiration',
];

const WORKFLOW_ICONS = [
  MessageCircle,
  Compass,
  Ruler,
  Scale,
  FileCheck2,
  HardHat,
  Hammer,
];

export const HomePage: React.FC = () => {
  const { navigate } = useRouter();
  const prefersReduced = useReducedMotion();

  useSeo({
    title: 'Brain-bird Construction & Design Ltd. | Construction and Design in Ghana',
    description:
      'Brain-bird Construction & Design Ltd. in Adenta, Accra, Ghana. Explore building construction, architectural design, civil engineering and quantity surveying enquiries.',
  });

  // Hero Slider State
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Showcase Filter & Lightbox State
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // WhatsApp Preview State for CTA
  const [ctaPreviewOpen, setCtaPreviewOpen] = useState(false);

  const nextSlide = useCallback(() => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReduced) return;
    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReduced, nextSlide]);

  const filteredShowcase = SHOWCASE_ITEMS.filter((item) => {
    if (activeCategory === 'All') return true;
    return (
      item.category === activeCategory ||
      Boolean(item.additionalCategories?.includes(activeCategory))
    );
  });

  const currentSlide = HERO_SLIDES[slideIndex];
  const ctaWhatsAppMsg = `Hello ${COMPANY_CONFIG.companyName}, I would like to discuss a building construction or architectural design project in Ghana.`;

  return (
    <div>
      {/* 1. HERO SECTION — Full-width animated slider */}
      <section
        aria-roledescription="carousel"
        aria-label="Featured Ghanaian Architectural & Construction Concepts"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
          if (delta > 45) prevSlide();
          if (delta < -45) nextSlide();
          touchStartX.current = null;
        }}
        className="relative w-full min-h-[600px] lg:min-h-[700px] bg-[#0B241B] overflow-hidden flex items-end"
      >
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== slideIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === slideIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SafeArchitecturalImage
              src={slide.image}
              alt={slide.imageAlt}
              eager={idx === 0}
              className="w-full h-full object-cover object-center"
              fallbackTitle={slide.headline}
            />
            {/* Measured Contrast Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B241B]/95 via-[#0B241B]/60 to-[#0B241B]/30" />
          </div>
        ))}

        {/* Architectural Grid Hairline Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint-grid-dark opacity-35 pointer-events-none z-10"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-20 pb-12 md:pb-16">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#C6A76C]">
              {COMPANY_CONFIG.companyName} · {COMPANY_CONFIG.location}
            </p>

            <h1
              aria-live="polite"
              className="font-[family-name:var(--font-heading)] text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold text-[#F8F6F0] leading-[1.08] tracking-tight"
            >
              {currentSlide.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#F8F6F0]/90 max-w-2xl leading-relaxed">
              {currentSlide.supportingText}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('/request-quotation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A76C] text-[#12372A] font-semibold text-sm hover:bg-[#d6ba82] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F8F6F0]/45 text-[#F8F6F0] font-medium text-sm hover:bg-[#F8F6F0] hover:text-[#12372A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Services</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/request-quotation')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-[#C6A76C] hover:text-[#F8F6F0] font-medium text-sm underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Quotation</span>
              </button>
            </div>
          </div>

          {/* Slider Controls & Attribution Row */}
          <div className="mt-10 pt-6 border-t border-[#F8F6F0]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#F8F6F0]/75">{currentSlide.caption}</p>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`Slide ${idx + 1}: ${s.headline}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-1.5 transition-all ${
                      idx === slideIndex
                        ? 'w-10 bg-[#C6A76C]'
                        : 'w-4 bg-[#F8F6F0]/35 hover:bg-[#F8F6F0]/60'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#F8F6F0]/30 text-[#F8F6F0] hover:bg-[#C6A76C] hover:text-[#12372A] hover:border-[#C6A76C] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#F8F6F0]/30 text-[#F8F6F0] hover:bg-[#C6A76C] hover:text-[#12372A] hover:border-[#C6A76C] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION — Split-screen layout */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6B32]">
                  Company Introduction · {COMPANY_CONFIG.location}
                </p>
                <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#12372A] leading-tight">
                  Construction &amp; Architectural Design Rooted in Adenta, Accra
                </h2>
                <p className="text-base text-[#202826]/85 leading-relaxed">
                  {COMPANY_CONFIG.companyName} is a Ghanaian construction and design company based
                  in {COMPANY_CONFIG.location}, with a publicly listed establishment year of{' '}
                  <span className="tabular-nums font-semibold text-[#12372A]">
                    {COMPANY_CONFIG.establishmentYear}
                  </span>
                  . Listed under building construction, architectural services, civil engineering,
                  and quantity surveying, the company serves as a direct point of enquiry for
                  property owners building across Ghana.
                </p>
                <p className="text-sm text-[#202826]/75 leading-relaxed">
                  Whether you are preparing to develop a family residence in Adenta or East Legon,
                  evaluating commercial building plans, or planning a build while living abroad, we
                  invite you to initiate a clear, well-structured project discussion.
                </p>
              </div>

              <div className="pt-4 border-t border-[#12372A]/12 flex flex-wrap items-center justify-between gap-4">
                <div className="text-sm text-[#202826]/80 space-y-1">
                  <p>
                    <span className="font-semibold text-[#12372A]">Postal Address:</span>{' '}
                    {COMPANY_CONFIG.postalAddress}
                  </p>
                  <p>
                    <span className="font-semibold text-[#12372A]">Direct Line:</span>{' '}
                    <a
                      href={COMPANY_CONFIG.telephoneHref}
                      className="underline underline-offset-4 hover:text-[#12372A] tabular-nums"
                    >
                      {COMPANY_CONFIG.telephoneDisplay}
                    </a>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[340px] lg:min-h-[460px] border border-[#12372A]/15 overflow-hidden relative bg-[#12372A]">
                <SafeArchitecturalImage
                  src={IMAGES.ghanaInterior}
                  alt="Illustrative contemporary Ghanaian residential interior with warm timber ceiling slats and garden courtyard"
                  className="w-full h-full object-cover"
                  fallbackTitle="Ghanaian Residential Architecture"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-[#0B241B]/85 backdrop-blur-xs px-4 py-2.5 text-xs text-[#F8F6F0]/85">
                  Illustrative Ghanaian interior architecture · Not a verified company project
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SERVICES & TECHNICAL ENQUIRIES — Redesigned Architectural Layout */}
      <section className="bg-[#F8F6F0] bg-blueprint-grid border-b border-[#12372A]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6B32]">
                Services &amp; Enquiry Disciplines
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#12372A]">
                Building Construction, Design &amp; Technical Enquiries
              </h2>
            </div>
            <p className="text-sm text-[#202826]/80 max-w-md leading-relaxed">
              Disciplines 01–04 reflect the company’s public business directory listing; tracks
              05–07 are proposed project enquiry options. Exact scope and professional
              qualifications are confirmed directly during consultation.
            </p>
          </Reveal>

          {/* Featured Discipline 01 — Dedicated Forest Green Architectural Panel */}
          {(() => {
            const leadService = SERVICES_LIST[0];
            return (
              <Reveal className="bg-[#12372A] text-[#F8F6F0] border border-[#C6A76C]/35 grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-[family-name:var(--font-heading)] font-bold text-sm text-[#C6A76C] tabular-nums">
                        {leadService.index}
                      </span>
                      <span aria-hidden="true" className="text-[#F8F6F0]/40">
                        ·
                      </span>
                      <span className="font-medium text-[#C6A76C] uppercase tracking-wider">
                        {leadService.classification}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#F8F6F0]">
                      {leadService.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#F8F6F0]/85 leading-relaxed max-w-2xl">
                      {leadService.summary}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-[#F8F6F0]/85">
                      {leadService.enquiryFocus.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="text-[#C6A76C] font-bold" aria-hidden="true">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#F8F6F0]/15 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/request-quotation', {
                          category: leadService.enquiryCategoryValue,
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#C6A76C] text-[#12372A] text-sm font-semibold hover:bg-[#d6ba82] transition-colors whitespace-nowrap"
                    >
                      <span>Start Building Construction Enquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[260px] bg-[#0B241B] border-t lg:border-t-0 lg:border-l border-[#C6A76C]/25">
                  <SafeArchitecturalImage
                    src={IMAGES.ghanaEngineers}
                    alt="Illustrative construction photograph of Ghanaian engineers and supervisors reviewing building plans on site"
                    className="w-full h-full object-cover"
                    fallbackTitle="Building Construction Enquiries"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-[#0B241B]/85 px-4 py-2 text-xs text-[#F8F6F0]/85">
                    Illustrative site coordination context · Not company staff
                  </div>
                </div>
              </Reveal>
            );
          })()}

          {/* Listed Technical Disciplines 02–04 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_LIST.slice(1, 4).map((service, idx) => (
              <Reveal
                key={service.id}
                delay={idx * 0.05}
                className="bg-[#FFFFFF] text-[#202826] border border-[#12372A]/15 p-7 flex flex-col justify-between transition-colors hover:border-[#12372A]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#12372A]/10 text-xs">
                    <span className="font-[family-name:var(--font-heading)] font-bold text-sm text-[#8C6B32] tabular-nums">
                      {service.index}
                    </span>
                    <span className="font-medium text-[#12372A]/80">
                      {service.classification}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#202826]/85 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="space-y-2 pt-1 text-xs sm:text-sm text-[#202826]/80">
                    {service.enquiryFocus.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-[#8C6B32] font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#12372A]/10">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/request-quotation', {
                        category: service.enquiryCategoryValue,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12372A] hover:text-[#8C6B32] transition-colors"
                  >
                    <span>Start Enquiry</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Proposed Enquiry Options 05–07 */}
          <div className="pt-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#12372A]/12 pb-3">
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                Proposed Project Enquiry Tracks
              </h3>
              <p className="text-xs text-[#202826]/70">
                Additional consultation options for planning, development, and property upgrades
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SERVICES_LIST.slice(4).map((service, idx) => (
                <Reveal
                  key={service.id}
                  delay={idx * 0.05}
                  className="bg-[#FFFFFF] text-[#202826] border border-[#12372A]/12 p-6 flex flex-col justify-between transition-colors hover:border-[#12372A]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-[family-name:var(--font-heading)] font-bold text-sm text-[#8C6B32] tabular-nums">
                        {service.index}
                      </span>
                      <span className="text-[#202826]/70">{service.classification}</span>
                    </div>

                    <h4 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                      {service.title}
                    </h4>

                    <p className="text-sm text-[#202826]/80 leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#12372A]/10">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/request-quotation', {
                          category: service.enquiryCategoryValue,
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12372A] hover:text-[#8C6B32] transition-colors"
                    >
                      <span>Select Track</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors"
            >
              <span>View Full Services &amp; Scope Guide</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. ARCHITECTURAL DESIGN SHOWCASE — Filterable Gallery + Lightbox */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6B32]">
                Architectural Design Showcase
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#12372A]">
                Ghanaian Residential, Commercial &amp; Floor Plan Concepts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/architectural-design')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#12372A] hover:text-[#C6A76C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Architectural Design Page</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          {/* Transparent Inspiration Notice */}
          <div className="mb-8 p-4 bg-[#F8F6F0] border border-[#12372A]/15 text-xs sm:text-sm text-[#202826]/85">
            <span className="font-semibold text-[#12372A]">Illustrative Concepts Only:</span>{' '}
            All house designs, interiors, construction scenes, and floor plans displayed below are
            architectural inspiration for client discussions—not completed Brain-bird projects or
            construction-ready working drawings.
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter architectural showcase by category"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {HOME_FILTER_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                      : 'bg-[#F8F6F0] text-[#202826] border-[#12372A]/15 hover:border-[#12372A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredShowcase.map((item, idx) => (
              <article
                key={item.id}
                className="group border border-[#12372A]/12 bg-[#F8F6F0] flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#12372A] text-left focus-visible:outline-2 focus-visible:outline-[#C6A76C]"
                  aria-label={`View ${item.title} in full screen`}
                >
                  {item.svgPlanId ? (
                    <ArchitecturalPlanSvg
                      planId={item.svgPlanId}
                      className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <SafeArchitecturalImage
                      src={item.image ?? ''}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      fallbackTitle={item.title}
                    />
                  )}
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#0B241B]/85 text-[#F8F6F0] text-xs font-medium opacity-90 group-hover:bg-[#C6A76C] group-hover:text-[#12372A] transition-colors">
                    Inspect Full Screen
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-[#FFFFFF]">
                  <div>
                    <p className="text-xs text-[#202826]/65">
                      {item.category} · {item.attributionLabel}
                    </p>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#202826]/75 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR APPROACH — 7-Step Proposed Project Workflow */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
                Our Proposed Approach
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold leading-tight">
                A Structured Seven-Stage Construction Workflow
              </h2>
              <p className="text-sm sm:text-base text-[#F8F6F0]/80 leading-relaxed">
                Good buildings begin long before concrete is poured. This proposed seven-step
                workflow outlines how enquiries move from initial conversation to disciplined site
                supervision and final handover.
              </p>

              <div className="aspect-[4/3] border border-[#C6A76C]/30 overflow-hidden bg-[#0B241B]">
                <SafeArchitecturalImage
                  src={IMAGES.ghanaSiteConstruction}
                  alt="Illustrative Ghanaian construction workers setting out reinforced concrete column and sandcrete blocks"
                  className="w-full h-full object-cover"
                  fallbackTitle="Site Construction Workflow"
                />
              </div>
              <p className="text-xs text-[#F8F6F0]/65">
                Illustrative Ghanaian residential construction environment · Adenta context
              </p>

              <button
                type="button"
                onClick={() => navigate('/our-approach')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C6A76C] text-[#12372A] text-sm font-semibold hover:bg-[#d6ba82] transition-colors"
              >
                <span>Explore Our Detailed Approach</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>

            <div className="lg:col-span-7 space-y-4">
              {PROPOSED_WORKFLOW_STEPS.map((step, idx) => {
                const Icon = WORKFLOW_ICONS[idx % WORKFLOW_ICONS.length];
                return (
                  <Reveal
                    key={step.stepNumber}
                    delay={idx * 0.05}
                    className="p-6 bg-[#0B241B]/75 border border-[#C6A76C]/25 flex items-start gap-5 hover:border-[#C6A76C] transition-colors"
                  >
                    <div className="w-11 h-11 shrink-0 border border-[#C6A76C]/45 flex items-center justify-center text-[#C6A76C]">
                      <Icon className="w-5 h-5" strokeWidth={1.6} />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6A76C]">
                        <span className="font-[family-name:var(--font-heading)] font-bold tabular-nums">
                          Stage {step.stepNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#F8F6F0]/70">{step.subtitle}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#F8F6F0]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#F8F6F0]/80 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE BRAIN-BIRD — Proposed Company Values */}
      <section className="bg-[#F8F6F0] border-b border-[#12372A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <Reveal className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6B32]">
              Why Choose Brain-bird?
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-[#12372A]">
              Core Principles Guiding Every Project Discussion
            </h2>
            <p className="text-sm sm:text-base text-[#202826]/75 leading-relaxed">
              Seven foundational values proposed to define how Brain-bird Construction &amp; Design
              Ltd. engages homeowners, commercial developers, and diaspora investors.
            </p>
          </Reveal>

          <ArchitecturalDivider className="mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {PROPOSED_COMPANY_VALUES.map((val, idx) => (
              <Reveal key={val.index} delay={idx * 0.04} className="space-y-2.5">
                <p className="font-[family-name:var(--font-heading)] text-xs font-bold text-[#8C6B32] tabular-nums">
                  {val.index}
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#202826]/80 leading-relaxed">{val.description}</p>
              </Reveal>
            ))}

            {/* 8th Grid Cell: Direct Diaspora Guide Link */}
            <Reveal
              delay={0.3}
              className="p-6 bg-[#FFFFFF] border border-[#12372A]/15 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6B32]">
                  Living Abroad?
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                  Dedicated Diaspora Enquiry Channel
                </h3>
                <p className="text-sm text-[#202826]/75 leading-relaxed">
                  Outline your Ghana plot location and timeline from anywhere in the world.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/diaspora-enquiries')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#12372A] hover:text-[#C6A76C] transition-colors"
              >
                <span>Open Diaspora Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="bg-[#12372A] text-[#F8F6F0] p-8 sm:p-12 lg:p-16 bg-blueprint-grid-dark border border-[#C6A76C]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
                Begin Your Building Conversation
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight">
                Let&apos;s Bring Your Building Vision to Life.
              </h2>
              <p className="text-sm sm:text-base text-[#F8F6F0]/80 leading-relaxed">
                Share your plot location, property type, and building stage to prepare a clear,
                structured project enquiry with {COMPANY_CONFIG.companyName}.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/request-quotation')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6A76C] text-[#12372A] font-semibold text-sm hover:bg-[#d6ba82] transition-colors whitespace-nowrap"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/request-quotation')}
                className="inline-flex items-center justify-center px-6 py-3 border border-[#F8F6F0]/35 text-[#F8F6F0] font-medium text-sm hover:bg-[#F8F6F0] hover:text-[#12372A] transition-colors whitespace-nowrap"
              >
                Request a Quotation
              </button>
              <button
                type="button"
                onClick={() => {
                  if (COMPANY_CONFIG.isDemoMode) {
                    setCtaPreviewOpen((prev) => !prev);
                  } else {
                    window.open(buildWhatsAppUrl(ctaWhatsAppMsg), '_blank', 'noopener,noreferrer');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#C6A76C]/50 text-[#C6A76C] font-medium text-sm hover:bg-[#C6A76C]/15 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ({COMPANY_CONFIG.provisionalWhatsAppDisplay})</span>
              </button>
            </div>
          </div>

          {ctaPreviewOpen && (
            <div className="mt-4 p-5 bg-[#F8F6F0] border border-[#12372A]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <div>
                <p className="font-semibold text-[#12372A]">
                  Demonstration Mode WhatsApp Preview
                </p>
                <p className="text-[#202826]/80 mt-0.5">{ctaWhatsAppMsg}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#12372A]/25 text-[#12372A] font-medium"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
                <a
                  href={buildWhatsAppUrl(ctaWhatsAppMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#12372A] text-[#F8F6F0] font-medium"
                >
                  <span>Continue to WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <GalleryLightbox
        items={filteredShowcase}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(index) => setLightboxIndex(index)}
        onEnquireItem={(item: ShowcaseItem) => {
          setLightboxIndex(null);
          navigate('/request-quotation', {
            concept: item.title,
            category: item.category.includes('Commercial')
              ? 'Commercial construction'
              : 'Architectural design',
          });
        }}
      />
    </div>
  );
};
