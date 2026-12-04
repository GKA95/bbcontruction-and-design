import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Compass, Layers, LayoutGrid, Eye } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SHOWCASE_ITEMS, ShowcaseItem } from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { ArchitecturalPlanSvg, SafeArchitecturalImage } from '../components/ArchitecturalVisuals';
import { BeforeAfterComparison } from '../components/BeforeAfterComparison';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { Reveal } from '../components/MotionPrimitives';

const DESIGN_DISCIPLINES = [
  {
    icon: Compass,
    title: 'Residential Building Design',
    description:
      'Spatial planning tailored for Ghanaian family life—balancing welcoming living rooms, en-suite bedrooms, shaded verandas, and functional kitchens.',
  },
  {
    icon: Layers,
    title: 'Commercial Building Concepts',
    description:
      'Column-grid layouts, mixed-use ground retail bays, office floors, and apartment blocks suited for Accra’s urban corridors.',
  },
  {
    icon: LayoutGrid,
    title: 'Space Planning & Floor Plan Enquiries',
    description:
      'Optimizing standard plots (such as 70 × 100 ft or 100 × 100 ft) for cross-ventilation, solar orientation, compound parking, and setbacks.',
  },
  {
    icon: Eye,
    title: 'Building Visualization & Interior / Exterior',
    description:
      'Pairing 2D floor plan logic with 3D exterior massing, facade materiality, and warm interior material palettes before construction starts.',
  },
];

export const ArchitecturalDesignPage: React.FC = () => {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial' | 'Floor Plans' | 'Interiors'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useSeo({
    title: 'Architectural Design Ghana | Brain-bird Construction & Design Ltd.',
    description:
      'Explore modern Ghanaian house design inspiration, floor plan studies, commercial concepts, and architectural design enquiries in Accra.',
  });

  const designItems = SHOWCASE_ITEMS.filter(
    (item) =>
      item.category !== 'Structural Works' && item.category !== 'Construction in Progress'
  ).filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Residential') {
      return (
        item.category === 'Single-Storey Homes' ||
        item.category === 'Two-Storey Houses' ||
        item.category === 'Modern Ghanaian Homes' ||
        Boolean(item.additionalCategories?.includes('Modern Ghanaian Homes'))
      );
    }
    if (filter === 'Commercial') {
      return (
        item.category === 'Commercial Concepts' ||
        item.category === 'Contemporary Apartments' ||
        Boolean(item.additionalCategories?.includes('Commercial Concepts'))
      );
    }
    if (filter === 'Floor Plans') return item.category === 'Floor Plan Illustrations';
    if (filter === 'Interiors') return item.category === 'Interior Inspiration';
    return true;
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Architectural Design &amp; Spatial Planning
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Contemporary Architectural Design for Ghana&apos;s Climate &amp; Communities
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            Explore modern Ghanaian house design inspiration, floor plan studies, and commercial
            concepts, and initiate an architectural design enquiry tailored to your plot.
          </p>
        </div>
      </section>

      {/* Educational & Enquiry Capabilities */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESIGN_DISCIPLINES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={idx * 0.05}
                  className="p-6 bg-[#F8F6F0] border border-[#12372A]/12 space-y-3"
                >
                  <Icon className="w-6 h-6 text-[#12372A]" strokeWidth={1.6} />
                  <h2 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#202826]/80 leading-relaxed">{item.description}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before-and-After Interactive Comparison */}
      <section className="bg-[#F8F6F0] bg-blueprint-grid border-b border-[#12372A]/10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
                Concept-to-Visualization Comparison
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#12372A]">
                From Conceptual CAD Elevation to Building Visualization
              </h2>
              <p className="text-sm sm:text-base text-[#202826]/80 leading-relaxed">
                Slide across the frame to compare an illustrative two-storey elevation blueprint
                with its matching exterior architectural visualization.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate('/request-quotation', { category: 'Architectural design' })
              }
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold hover:bg-[#0B241B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Enquire About Custom Design</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Reveal>

          <BeforeAfterComparison />
        </div>
      </section>

      {/* Interactive Architectural Concept Gallery */}
      <section className="bg-[#FFFFFF] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
                Interactive Concept Gallery
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#12372A] mt-2">
                Browse Illustrative Building &amp; Floor Plan Concepts
              </h2>
              <p className="text-sm text-[#202826]/75 mt-2">
                Select any concept to inspect full screen or request a tailored design discussion.
                All concepts are illustrative inspiration, not verified company projects.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(['All', 'Residential', 'Commercial', 'Floor Plans', 'Interiors'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                      filter === tab
                        ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                        : 'bg-[#F8F6F0] text-[#202826] border-[#12372A]/15 hover:border-[#12372A]'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {designItems.map((item, idx) => (
              <article
                key={item.id}
                className="border border-[#12372A]/12 bg-[#F8F6F0] flex flex-col justify-between overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#12372A] relative group text-left"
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
                </button>
                <div className="p-5 bg-[#FFFFFF] flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <p className="text-xs text-[#202826]/65">{item.attributionLabel}</p>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#202826]/75 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#12372A]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-semibold text-[#202826]/80 hover:text-[#12372A]"
                    >
                      Inspect Full Screen
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/request-quotation', {
                          concept: item.title,
                          category: 'Architectural design',
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#12372A] hover:text-[#C6A76C]"
                    >
                      <span>Enquire About Design</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={designItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onEnquireItem={(item: ShowcaseItem) => {
          setLightboxIndex(null);
          navigate('/request-quotation', {
            concept: item.title,
            category: 'Architectural design',
          });
        }}
      />
    </div>
  );
};
