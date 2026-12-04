import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export const SafeArchitecturalImage: React.FC<SafeArchitecturalImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
  fallbackTitle = 'Architectural Study',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#12372A] bg-blueprint-grid-dark text-[#F8F6F0] p-6 text-center ${className}`}
      >
        <Compass className="w-8 h-8 text-[#C6A76C] mb-3" strokeWidth={1.5} />
        <p className="font-[family-name:var(--font-heading)] text-sm font-medium tracking-wide">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#F8F6F0]/70 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export type SvgPlanId = 'single-storey-plan' | 'two-storey-plan' | 'commercial-plan';

export const ArchitecturalPlanSvg: React.FC<{
  planId: SvgPlanId;
  className?: string;
}> = ({ planId, className = 'w-full h-full' }) => {
  if (planId === 'single-storey-plan') {
    return (
      <svg
        viewBox="0 0 800 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`bg-[#F8F6F0] ${className}`}
        role="img"
        aria-label="Conceptual architectural floor plan drawing for a 3-bedroom single-storey Ghanaian residence"
      >
        {/* Blueprint Grid */}
        <defs>
          <pattern id="grid-single" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="#12372A" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="560" fill="url(#grid-single)" />
        {/* Plot boundary */}
        <rect x="40" y="36" width="720" height="488" stroke="#12372A" strokeOpacity="0.3" strokeDasharray="8 6" strokeWidth="1.5" />
        {/* Dimension lines */}
        <line x1="90" y1="70" x2="710" y2="70" stroke="#C6A76C" strokeWidth="1.2" />
        <line x1="90" y1="62" x2="90" y2="78" stroke="#C6A76C" strokeWidth="1.2" />
        <line x1="710" y1="62" x2="710" y2="78" stroke="#C6A76C" strokeWidth="1.2" />
        <text x="400" y="63" textAnchor="middle" fill="#12372A" fontSize="11" fontFamily="Space Grotesk, sans-serif">
          CONCEPTUAL WIDTH · 18,600 mm (ILLUSTRATIVE ONLY)
        </text>

        {/* Outer walls */}
        <rect x="90" y="96" width="620" height="368" stroke="#12372A" strokeWidth="6" fill="#FFFFFF" fillOpacity="0.92" />
        {/* Internal partitions */}
        <line x1="360" y1="96" x2="360" y2="464" stroke="#12372A" strokeWidth="4" />
        <line x1="90" y1="280" x2="360" y2="280" stroke="#12372A" strokeWidth="4" />
        <line x1="360" y1="220" x2="710" y2="220" stroke="#12372A" strokeWidth="4" />
        <line x1="535" y1="220" x2="535" y2="464" stroke="#12372A" strokeWidth="4" />
        {/* Courtyard cutout */}
        <rect x="378" y="114" width="160" height="88" stroke="#C6A76C" strokeWidth="2" strokeDasharray="4 3" fill="#12372A" fillOpacity="0.06" />
        <text x="458" y="162" textAnchor="middle" fill="#12372A" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          CENTRAL COURTYARD
        </text>
        {/* Room labels */}
        <text x="225" y="185" textAnchor="middle" fill="#12372A" fontSize="14" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          LIVING &amp; DINING HALL
        </text>
        <text x="225" y="205" textAnchor="middle" fill="#202826" fillOpacity="0.65" fontSize="11" fontFamily="Inter, sans-serif">
          Cross-ventilated terrace access
        </text>
        <text x="225" y="365" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          KITCHEN &amp; STORE
        </text>
        <text x="625" y="162" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          BEDROOM 01
        </text>
        <text x="448" y="345" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          BEDROOM 02
        </text>
        <text x="622" y="345" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          PRIMARY SUITE
        </text>
        {/* Entrance porch */}
        <rect x="140" y="464" width="130" height="36" stroke="#12372A" strokeWidth="3" fill="#F8F6F0" />
        <text x="205" y="486" textAnchor="middle" fill="#12372A" fontSize="11" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          ENTRY PORCH
        </text>
        {/* Legend */}
        <text x="48" y="510" fill="#202826" fillOpacity="0.7" fontSize="10" fontFamily="Inter, sans-serif">
          ILLUSTRATIVE CONCEPTUAL PLAN · NOT CONSTRUCTION-READY DRAWINGS
        </text>
      </svg>
    );
  }

  if (planId === 'two-storey-plan') {
    return (
      <svg
        viewBox="0 0 800 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`bg-[#12372A] ${className}`}
        role="img"
        aria-label="Conceptual architectural schematic drawing for a 4-bedroom two-storey residence"
      >
        <defs>
          <pattern id="grid-two" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke="#C6A76C" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="560" fill="url(#grid-two)" />
        {/* Ground & First Floor Side-by-Side */}
        <text x="215" y="58" textAnchor="middle" fill="#C6A76C" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          GROUND LEVEL ZONING
        </text>
        <rect x="65" y="78" width="300" height="390" stroke="#F8F6F0" strokeWidth="4" fill="#0B241B" />
        <line x1="65" y1="230" x2="365" y2="230" stroke="#F8F6F0" strokeWidth="2.5" />
        <line x1="215" y1="230" x2="215" y2="468" stroke="#F8F6F0" strokeWidth="2.5" />
        <rect x="235" y="102" width="110" height="90" stroke="#C6A76C" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="150" y="158" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          MAIN LOUNGE
        </text>
        <text x="290" y="152" textAnchor="middle" fill="#C6A76C" fontSize="11" fontFamily="Space Grotesk, sans-serif">
          STAIR CORE
        </text>
        <text x="140" y="345" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          DINING &amp; KITCHEN
        </text>
        <text x="290" y="345" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          GUEST SUITE
        </text>

        <text x="585" y="58" textAnchor="middle" fill="#C6A76C" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          UPPER LEVEL ZONING
        </text>
        <rect x="435" y="78" width="300" height="390" stroke="#F8F6F0" strokeWidth="4" fill="#0B241B" />
        <line x1="435" y1="240" x2="735" y2="240" stroke="#F8F6F0" strokeWidth="2.5" />
        <line x1="585" y1="78" x2="585" y2="468" stroke="#F8F6F0" strokeWidth="2.5" />
        {/* Cantilevered Terrace */}
        <rect x="435" y="424" width="300" height="44" stroke="#C6A76C" strokeWidth="2" fill="#C6A76C" fillOpacity="0.14" />
        <text x="510" y="160" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          BEDROOM 02
        </text>
        <text x="660" y="160" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          BEDROOM 03
        </text>
        <text x="510" y="330" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          FAMILY LOUNGE
        </text>
        <text x="660" y="330" textAnchor="middle" fill="#F8F6F0" fontSize="12" fontFamily="Space Grotesk, sans-serif">
          PRIMARY SUITE
        </text>
        <text x="585" y="451" textAnchor="middle" fill="#C6A76C" fontSize="11" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          SHADED CANTILEVERED TERRACE
        </text>
        <text x="65" y="514" fill="#F8F6F0" fillOpacity="0.7" fontSize="10" fontFamily="Inter, sans-serif">
          ILLUSTRATIVE TWO-STOREY CONCEPT · SUBJECT TO SITE SURVEY &amp; STRUCTURAL ENGINEERING
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 800 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`bg-[#F8F6F0] ${className}`}
      role="img"
      aria-label="Conceptual mixed-use commercial ground floor column grid illustration"
    >
      <defs>
        <pattern id="grid-comm" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" stroke="#12372A" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="560" fill="url(#grid-comm)" />
      <rect x="70" y="80" width="660" height="380" stroke="#12372A" strokeWidth="5" fill="#FFFFFF" />
      {/* Structural column grid dots */}
      {[120, 290, 460, 630, 710].map((cx) =>
        [100, 270, 440].map((cy) => (
          <rect key={`${cx}-${cy}`} x={cx - 6} y={cy - 6} width="12" height="12" fill="#12372A" />
        ))
      )}
      <line x1="70" y1="270" x2="730" y2="270" stroke="#C6A76C" strokeWidth="1.5" strokeDasharray="6 4" />
      <rect x="330" y="96" width="140" height="150" stroke="#12372A" strokeWidth="2.5" fill="#12372A" fillOpacity="0.07" />
      <text x="400" y="168" textAnchor="middle" fill="#12372A" fontSize="12" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
        STAIR &amp; LIFT CORE
      </text>
      <text x="200" y="180" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
        RETAIL BAY A
      </text>
      <text x="600" y="180" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
        RETAIL BAY B
      </text>
      <text x="240" y="365" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
        RECEPTION &amp; SHOWROOM ZONE
      </text>
      <text x="590" y="365" textAnchor="middle" fill="#12372A" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
        SERVICE &amp; UTILITY BAY
      </text>
      <text x="70" y="505" fill="#202826" fillOpacity="0.7" fontSize="10" fontFamily="Inter, sans-serif">
        CONCEPTUAL COMMERCIAL COLUMN GRID · ILLUSTRATIVE ONLY
      </text>
    </svg>
  );
};

/**
 * Precision Architectural Elevation CAD Blueprint SVG matching the proportions
 * of the contemporary two-storey Ghanaian villa for Before/After comparison.
 */
export const VillaElevationBlueprintSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 1200 675"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`bg-[#0E2B21] ${className}`}
    role="img"
    aria-label="Conceptual architectural elevation CAD drawing for the two-storey Ghanaian residence"
  >
    <defs>
      <pattern id="cad-grid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M 30 0 L 0 0 0 30" stroke="#C6A76C" strokeOpacity="0.14" strokeWidth="0.8" />
      </pattern>
    </defs>
    <rect width="1200" height="675" fill="url(#cad-grid)" />
    {/* Blueprint frame */}
    <rect x="28" y="24" width="1144" height="627" stroke="#C6A76C" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Ground Datum Line */}
    <line x1="80" y1="530" x2="1120" y2="530" stroke="#C6A76C" strokeWidth="2" />
    <text x="95" y="554" fill="#C6A76C" fontSize="13" fontFamily="Space Grotesk, sans-serif">
      DATUM 0.000 · PAVED COMPOUND &amp; POOL DECK
    </text>

    {/* Left two-storey concrete volume */}
    <path d="M195 530V180L330 92L420 140V530" stroke="#F8F6F0" strokeWidth="2.5" />
    {/* Upper cantilevered slab & roof */}
    <polygon points="390,175 860,210 860,248 390,220" stroke="#F8F6F0" strokeWidth="2.5" fill="#12372A" fillOpacity="0.55" />
    <polygon points="390,340 860,340 860,368 390,368" stroke="#F8F6F0" strokeWidth="2.5" fill="#12372A" fillOpacity="0.55" />
    {/* Timber Louver Grid Lines */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <line
        key={`louver-l-${i}`}
        x1="340"
        y1={170 + i * 16}
        x2="390"
        y2={178 + i * 16}
        stroke="#C6A76C"
        strokeWidth="1.4"
      />
    ))}
    {/* Upper Floor Glazing & Balcony */}
    <rect x="440" y="226" width="350" height="114" stroke="#F8F6F0" strokeWidth="1.8" />
    <line x1="560" y1="226" x2="560" y2="340" stroke="#C6A76C" strokeWidth="1.2" />
    <line x1="680" y1="226" x2="680" y2="340" stroke="#C6A76C" strokeWidth="1.2" />
    {/* Glass balustrade */}
    <rect x="395" y="302" width="430" height="38" stroke="#C6A76C" strokeWidth="1.5" strokeDasharray="5 3" />

    {/* Ground Floor Opening & Entry */}
    <rect x="336" y="374" width="76" height="156" stroke="#C6A76C" strokeWidth="2" />
    <rect x="455" y="368" width="340" height="162" stroke="#F8F6F0" strokeWidth="1.8" />
    <line x1="570" y1="368" x2="570" y2="530" stroke="#C6A76C" strokeWidth="1.2" />

    {/* Elevation Height Dimension Chain */}
    <line x1="1030" y1="185" x2="1030" y2="530" stroke="#C6A76C" strokeWidth="1.4" />
    <line x1="1018" y1="185" x2="1042" y2="185" stroke="#C6A76C" strokeWidth="1.4" />
    <line x1="1018" y1="354" x2="1042" y2="354" stroke="#C6A76C" strokeWidth="1.4" />
    <line x1="1018" y1="530" x2="1042" y2="530" stroke="#C6A76C" strokeWidth="1.4" />
    <text x="1050" y="275" fill="#F8F6F0" fontSize="13" fontFamily="Space Grotesk, sans-serif">
      +3,450 mm
    </text>
    <text x="1050" y="445" fill="#F8F6F0" fontSize="13" fontFamily="Space Grotesk, sans-serif">
      +3,600 mm
    </text>

    {/* Drawing Title Block */}
    <rect x="780" y="564" width="372" height="68" stroke="#C6A76C" strokeWidth="1.2" fill="#0B241B" />
    <text x="798" y="590" fill="#F8F6F0" fontSize="13" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
      CONCEPT ELEVATION · TWO-STOREY TROPICAL RESIDENCE
    </text>
    <text x="798" y="614" fill="#C6A76C" fontSize="11" fontFamily="Inter, sans-serif">
      ILLUSTRATIVE DESIGN STUDY · NOT A VERIFIED PROJECT OR WORKING DRAWING
    </text>
  </svg>
);
