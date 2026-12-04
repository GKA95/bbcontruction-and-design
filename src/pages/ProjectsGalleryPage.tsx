import React, { useState } from 'react';
import { ArrowRight, FolderClock } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SHOWCASE_ITEMS, ShowcaseItem } from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { ArchitecturalPlanSvg, SafeArchitecturalImage } from '../components/ArchitecturalVisuals';
import { GalleryLightbox } from '../components/GalleryLightbox';

type GalleryTab =
  | 'All'
  | 'Residential Architecture'
  | 'Commercial Buildings'
  | 'Architectural Concepts'
  | 'Construction in Progress'
  | 'Interior Design Inspiration'
  | 'Structural Works'
  | 'Modern Ghanaian Homes';

const GALLERY_TABS: GalleryTab[] = [
  'All',
  'Modern Ghanaian Homes',
  'Residential Architecture',
  'Commercial Buildings',
  'Architectural Concepts',
  'Construction in Progress',
  'Interior Design Inspiration',
  'Structural Works',
];

export const ProjectsGalleryPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedTab, setSelectedTab] = useState<GalleryTab>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useSeo({
    title: 'Projects and Gallery | Brain-bird Construction & Design Ltd.',
    description:
      'Browse illustrative Ghanaian residential architecture, commercial concepts, interior inspiration, and construction works.',
  });

  const filteredItems = SHOWCASE_ITEMS.filter((item) => {
    if (selectedTab === 'All') return true;
    if (selectedTab === 'Residential Architecture') {
      return (
        item.category === 'Single-Storey Homes' ||
        item.category === 'Two-Storey Houses' ||
        item.category === 'Contemporary Apartments' ||
        Boolean(item.additionalCategories?.includes('Modern Ghanaian Homes'))
      );
    }
    if (selectedTab === 'Commercial Buildings') {
      return (
        item.category === 'Commercial Concepts' ||
        Boolean(item.additionalCategories?.includes('Commercial Concepts'))
      );
    }
    if (selectedTab === 'Architectural Concepts') {
      return item.category === 'Floor Plan Illustrations' || item.category === 'Exterior Concepts';
    }
    if (selectedTab === 'Interior Design Inspiration') {
      return item.category === 'Interior Inspiration';
    }
    if (selectedTab === 'Construction in Progress') {
      return (
        item.category === 'Construction in Progress' ||
        Boolean(item.additionalCategories?.includes('Construction in Progress'))
      );
    }
    if (selectedTab === 'Structural Works') {
      return (
        item.category === 'Structural Works' ||
        Boolean(item.additionalCategories?.includes('Structural Works'))
      );
    }
    if (selectedTab === 'Modern Ghanaian Homes') {
      return (
        item.category === 'Modern Ghanaian Homes' ||
        Boolean(item.additionalCategories?.includes('Modern Ghanaian Homes'))
      );
    }
    return true;
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Visual Inspiration &amp; Portfolio Framework
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Projects &amp; Architectural Gallery
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            Explore illustrative Ghanaian homes, commercial concepts, interior studies, and active
            construction environments.
          </p>
        </div>
      </section>

      {/* Unpublished Authentic Company Projects Section (Explicitly Prepared) */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="border border-[#C6A76C]/50 bg-[#F8F6F0] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <div className="w-11 h-11 bg-[#12372A] text-[#C6A76C] flex items-center justify-center shrink-0">
                <FolderClock className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                  Verified Company Portfolio · Unpublished Pending Owner Assets
                </p>
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
                  Authentic Brain-bird Completed Projects Section Ready for Publication
                </h2>
                <p className="text-sm text-[#202826]/80 leading-relaxed">
                  In keeping with corporate accuracy, this dedicated portfolio section remains
                  unpublished until {COMPANY_CONFIG_COMPANY_NAME_FALLBACK()} supplies verified
                  photographs, project locations, and written descriptions of completed works. No
                  fabricated projects are displayed here.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Project Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Masonry-style Illustrative Gallery */}
      <section className="bg-[#F8F6F0] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery category filters">
            {GALLERY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTab(tab)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                  selectedTab === tab
                    ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                    : 'bg-[#FFFFFF] text-[#202826] border-[#12372A]/15 hover:border-[#12372A]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="break-inside-avoid bg-[#FFFFFF] border border-[#12372A]/12 overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-full overflow-hidden bg-[#12372A] group relative text-left ${
                    item.aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]'
                  }`}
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
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#202826]/65">
                    {item.category} · {item.attributionLabel}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#202826]/80 leading-relaxed">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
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

function COMPANY_CONFIG_COMPANY_NAME_FALLBACK() {
  return 'Brain-bird Construction & Design Ltd.';
}
