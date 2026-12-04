import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { IMAGES, PROPOSED_WORKFLOW_STEPS } from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { SafeArchitecturalImage } from '../components/ArchitecturalVisuals';
import { Reveal } from '../components/MotionPrimitives';

export const OurApproachPage: React.FC = () => {
  const { navigate } = useRouter();

  useSeo({
    title: 'Our Approach | Brain-bird Construction & Design Ltd.',
    description:
      'Review the proposed seven-stage consultation, architectural planning, budgeting, construction, and handover workflow.',
  });

  return (
    <div>
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Proposed Project Methodology
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            From First Enquiry to Disciplined Completion
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            Every residential or commercial build in Ghana benefits from structured sequencing,
            clear milestone definitions, and documented communication.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#12372A]">
              Clarity Before Mobilization
            </h2>
            <p className="text-base text-[#202826]/80 leading-relaxed">
              Many construction setbacks occur when work starts on site before spatial drawings,
              structural assumptions, and budget milestones are properly aligned. Our proposed
              approach separates discovery, planning, costing, and execution into clear reviewable
              checkpoints.
            </p>
            <p className="text-sm text-[#202826]/75 leading-relaxed">
              Note: This workflow represents a proposed client engagement structure prepared for the
              demonstration and is confirmed alongside exact project terms during consultation.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] border border-[#12372A]/15 overflow-hidden bg-[#12372A] relative">
              <SafeArchitecturalImage
                src={IMAGES.ghanaConceptModel}
                alt="Illustrative architectural floor plans paired with 3D building visualization"
                className="w-full h-full object-cover"
                fallbackTitle="Architectural Planning"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#0B241B]/85 px-4 py-2 text-xs text-[#F8F6F0]/85">
                Illustrative architectural design review study
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F6F0] py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {PROPOSED_WORKFLOW_STEPS.map((step, idx) => (
            <Reveal
              key={step.stepNumber}
              delay={idx * 0.04}
              className="bg-[#FFFFFF] border border-[#12372A]/12 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-[family-name:var(--font-heading)] font-bold text-[#C6A76C] text-sm tabular-nums">
                    Stage {step.stepNumber}
                  </span>
                  <span aria-hidden="true" className="text-[#202826]/40">
                    ·
                  </span>
                  <span className="text-[#202826]/65 font-medium">{step.subtitle}</span>
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-bold text-[#12372A]">
                  {step.title}
                </h2>
                <p className="text-sm sm:text-base text-[#202826]/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="md:w-60 shrink-0 p-4 bg-[#F8F6F0] border border-[#12372A]/10 text-xs space-y-1">
                <p className="uppercase tracking-wider text-[#202826]/60 font-semibold">
                  Stage Focus
                </p>
                <p className="text-[#12372A] font-medium flex items-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C6A76C] shrink-0 mt-0.5" />
                  <span>{step.deliverableFocus}</span>
                </p>
              </div>
            </Reveal>
          ))}

          <div className="pt-8 text-center">
            <button
              type="button"
              onClick={() => navigate('/request-quotation')}
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold hover:bg-[#0B241B] transition-colors"
            >
              <span>Begin Stage 01 · Start Your Project Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
