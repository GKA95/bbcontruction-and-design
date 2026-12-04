import React from 'react';
import { COMPANY_CONFIG } from '../config/company';

interface BrandLogoProps {
  variant?: 'dark-text' | 'light-text';
  compact?: boolean;
}

/**
 * Provisional corporate logo combining:
 * - Minimalist bird silhouette
 * - Architectural building outlines
 * - Geometric blueprint lines
 * - Clean BRAIN-BIRD Space Grotesk typography
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark-text',
  compact = false,
}) => {
  const primaryText = variant === 'light-text' ? 'text-[#F8F6F0]' : 'text-[#12372A]';
  const markBg = variant === 'light-text' ? '#F8F6F0' : '#12372A';
  const markStroke = variant === 'light-text' ? '#12372A' : '#F8F6F0';
  const goldAccent = '#C6A76C';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="6" fill={markBg} />
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="3"
          stroke={goldAccent}
          strokeOpacity="0.55"
          strokeWidth="1.4"
        />
        {/* Architectural structure outlines */}
        <path
          d="M16 48V28L28 21V48"
          stroke={markStroke}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M28 33L42 25V48"
          stroke={markStroke}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M13 48H51" stroke={goldAccent} strokeWidth="2.4" strokeLinecap="square" />
        {/* Minimalist geometric bird silhouette */}
        <path
          d="M24 20C29 14.5 36.5 13 44 15.5C40.2 16.5 37.8 18.4 36.5 21C34.2 18.8 30.2 18.2 24 20Z"
          fill={goldAccent}
        />
        <path
          d="M44 15.5L48 13.5L45.5 17"
          stroke={goldAccent}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-[family-name:var(--font-heading)] text-lg md:text-xl font-bold tracking-[0.06em] ${primaryText}`}
      >
        {COMPANY_CONFIG.brandName}
      </span>
    </span>
  );
};
