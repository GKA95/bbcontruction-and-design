import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../data/content';
import { SafeArchitecturalImage, VillaElevationBlueprintSvg } from './ArchitecturalVisuals';

export const BeforeAfterComparison: React.FC = () => {
  const [position, setPosition] = useState(50);

  return (
    <div className="w-full">
      <div className="relative w-full aspect-[16/9] overflow-hidden border border-[#12372A]/20 bg-[#0E2B21] select-none">
        {/* Completed Visualization Layer (Right / Full Base) */}
        <div className="absolute inset-0">
          <SafeArchitecturalImage
            src={IMAGES.ghanaVilla}
            alt="Illustrative completed Ghanaian two-storey residence visualization"
            className="w-full h-full object-cover"
            fallbackTitle="Completed Visualization"
          />
          <span className="absolute bottom-4 right-4 bg-[#12372A]/90 text-[#F8F6F0] px-3 py-1.5 text-xs font-medium tracking-wide">
            Illustrative Exterior Visualization
          </span>
        </div>

        {/* Conceptual CAD Elevation Layer (Left / Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <VillaElevationBlueprintSvg className="w-full h-full object-cover" />
          <span className="absolute bottom-4 left-4 bg-[#0B241B]/95 border border-[#C6A76C]/40 text-[#C6A76C] px-3 py-1.5 text-xs font-medium tracking-wide">
            Conceptual CAD Elevation Drawing
          </span>
        </div>

        {/* Vertical Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-[#C6A76C] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#12372A] border-2 border-[#C6A76C] text-[#F8F6F0] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible Full-Area Range Input */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Slide to compare conceptual architectural CAD elevation with completed building visualization"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-3 text-xs text-[#202826]/75">
        <p>
          Drag or use arrow keys on the slider to compare the conceptual elevation study with its architectural visualization.
        </p>
        <p className="font-medium text-[#12372A] shrink-0">
          Illustrative concept only · Not a verified company project
        </p>
      </div>
    </div>
  );
};
