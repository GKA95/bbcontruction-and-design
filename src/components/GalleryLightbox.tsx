import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { ShowcaseItem } from '../data/content';
import { ArchitecturalPlanSvg, SafeArchitecturalImage } from './ArchitecturalVisuals';

interface GalleryLightboxProps {
  items: readonly ShowcaseItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onEnquireItem: (item: ShowcaseItem) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onEnquireItem,
}) => {
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !currentItem || activeIndex === null) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 bg-[#0B241B]/95 backdrop-blur-sm flex flex-col justify-between p-4 md:p-8"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (delta > 50) goPrev();
        if (delta < -50) goNext();
        touchStartX.current = null;
      }}
    >
      {/* Top Controls */}
      <div className="flex items-center justify-between gap-4 text-[#F8F6F0]">
        <div className="min-w-0">
          <p className="text-xs tracking-wider uppercase text-[#C6A76C] font-medium truncate">
            {currentItem.attributionLabel}
          </p>
          <p className="text-xs text-[#F8F6F0]/70 tabular-nums mt-0.5">
            {activeIndex + 1} / {items.length} · {currentItem.category}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen preview"
          className="w-11 h-11 inline-flex items-center justify-center border border-[#F8F6F0]/25 text-[#F8F6F0] hover:bg-[#F8F6F0] hover:text-[#12372A] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A76C]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Media Frame */}
      <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous design"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#F8F6F0]/25 text-[#F8F6F0] hover:bg-[#C6A76C] hover:text-[#12372A] hover:border-[#C6A76C] transition-colors mr-4 shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A76C]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative max-w-5xl w-full max-h-full aspect-[16/10] bg-[#12372A] border border-[#C6A76C]/30 overflow-hidden flex items-center justify-center">
          {currentItem.svgPlanId ? (
            <ArchitecturalPlanSvg
              planId={currentItem.svgPlanId}
              className="w-full h-full object-contain"
            />
          ) : (
            <SafeArchitecturalImage
              src={currentItem.image ?? ''}
              alt={currentItem.imageAlt}
              eager
              className="w-full h-full object-contain bg-[#0B241B]"
              fallbackTitle={currentItem.title}
            />
          )}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next design"
          className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-[#F8F6F0]/25 text-[#F8F6F0] hover:bg-[#C6A76C] hover:text-[#12372A] hover:border-[#C6A76C] transition-colors ml-4 shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A76C]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Info & Action */}
      <div className="max-w-5xl w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 border-t border-[#F8F6F0]/15 pt-4 text-[#F8F6F0]">
        <div className="max-w-2xl">
          <h3 className="font-[family-name:var(--font-heading)] text-lg md:text-xl font-semibold">
            {currentItem.title}
          </h3>
          <p className="text-sm text-[#F8F6F0]/80 mt-1 leading-relaxed">
            {currentItem.description}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous design"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#F8F6F0]/25 text-[#F8F6F0]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next design"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#F8F6F0]/25 text-[#F8F6F0]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => onEnquireItem(currentItem)}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#C6A76C] text-[#12372A] font-medium text-sm hover:bg-[#d6ba82] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Enquire About This Concept</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
