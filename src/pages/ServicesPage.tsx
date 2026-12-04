import React from 'react';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { SERVICES_LIST } from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { Reveal } from '../components/MotionPrimitives';

export const ServicesPage: React.FC = () => {
  const { navigate } = useRouter();

  useSeo({
    title: 'Services | Brain-bird Construction & Design Ltd.',
    description:
      'Explore building construction, architectural design, civil engineering, quantity surveying, renovation, and project planning enquiries in Accra, Ghana.',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Services &amp; Project Enquiry Scope
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Construction, Design &amp; Technical Project Enquiries
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            {COMPANY_CONFIG.companyName} is publicly listed under building construction,
            architectural services, civil engineering, and quantity surveying in Adenta, Accra.
          </p>
        </div>
      </section>

      {/* Scope Transparency Callout */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="p-5 bg-[#F8F6F0] border border-[#12372A]/15 flex items-start gap-3.5 text-sm text-[#202826]/85">
            <Info className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="font-semibold text-[#12372A]">Scope &amp; Qualification Notice:</span>{' '}
              Items labeled <span className="font-medium">Publicly Listed Category</span> reflect
              the company’s public directory listing, while items labeled{' '}
              <span className="font-medium">Proposed Enquiry Option</span> represent structured
              client enquiry pathways. Confirm exact service scope, deliverables, and regulated
              professional sign-offs directly before commissioning work.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="bg-[#F8F6F0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {SERVICES_LIST.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.04}
              className="bg-[#FFFFFF] border border-[#12372A]/12 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-[family-name:var(--font-heading)] font-bold text-sm text-[#8C6B32] tabular-nums">
                    {service.index}
                  </span>
                  <span aria-hidden="true" className="text-[#202826]/40">
                    ·
                  </span>
                  <span className="font-semibold text-[#12372A]">{service.classification}</span>
                </div>
                <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
                  {service.title}
                </h2>
                <p className="text-sm sm:text-base text-[#202826]/85 leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-5 lg:border-l lg:border-[#12372A]/12 lg:pl-8">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#202826]/70 mb-2.5">
                    Common Discussion Topics
                  </h3>
                  <ul className="space-y-2 text-sm text-[#202826]/85">
                    {service.enquiryFocus.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#8C6B32] font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/request-quotation', {
                        category: service.enquiryCategoryValue,
                      })
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors whitespace-nowrap"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Bottom Navigation CTA */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#12372A]/12">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
                Not sure which category fits your building stage?
              </h2>
              <p className="text-sm text-[#202826]/75 mt-1">
                Start with a General Project Consultation and describe your plot and goals.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate('/request-quotation', {
                  category: 'General project consultation',
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A76C] text-[#12372A] text-sm font-semibold hover:bg-[#d6ba82] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Start General Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
