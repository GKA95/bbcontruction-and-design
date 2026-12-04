import React from 'react';
import { ArrowRight, ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { IMAGES, PROPOSED_COMPANY_VALUES } from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { SafeArchitecturalImage } from '../components/ArchitecturalVisuals';
import { Reveal } from '../components/MotionPrimitives';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  useSeo({
    title: 'About Us | Brain-bird Construction & Design Ltd.',
    description:
      'Learn about Brain-bird Construction & Design Ltd., a Ghanaian construction and design company in Adenta, Accra, publicly listed since 2009.',
  });

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Corporate Profile · {COMPANY_CONFIG.location}
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            About {COMPANY_CONFIG.companyName}
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            A Ghanaian construction and architectural design company based in Adenta, Accra,
            with a publicly listed establishment year of{' '}
            <span className="tabular-nums font-semibold text-[#C6A76C]">
              {COMPANY_CONFIG.establishmentYear}
            </span>
            .
          </p>
        </div>
      </section>

      {/* Verified Public Facts Split Section */}
      <section className="bg-[#FFFFFF] border-b border-[#12372A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <Reveal className="lg:col-span-6 space-y-6">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#12372A]">
                Public Business Identity &amp; Listed Disciplines
              </h2>
              <p className="text-base text-[#202826]/85 leading-relaxed">
                According to the public GhanaYello business directory,{' '}
                {COMPANY_CONFIG.companyName} operates within the construction and design sector
                in Adenta, Accra, Ghana, with an establishment year recorded as 2009.
              </p>
              <p className="text-base text-[#202826]/80 leading-relaxed">
                This corporate web demonstration has been developed by NexaFlow Technologies to
                provide Brain-bird Construction &amp; Design Ltd. with a transparent, modern digital
                presence for client consultations, architectural design enquiries, and project
                quotations—without fabricating unverified corporate history, staff names, awards,
                or completed project portfolios.
              </p>

              <div className="border border-[#12372A]/15 bg-[#F8F6F0] p-6 space-y-4">
                <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-[#12372A]">
                  Listed Corporate Details
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#202826]/65">Company Name</dt>
                    <dd className="font-semibold text-[#12372A] mt-0.5">
                      {COMPANY_CONFIG.companyName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/65">Directory Establishment Year</dt>
                    <dd className="font-semibold text-[#12372A] mt-0.5 tabular-nums">
                      {COMPANY_CONFIG.establishmentYear} (Public directory)
                    </dd>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#C6A76C] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#202826]/65">Location</dt>
                      <dd className="font-medium text-[#202826] mt-0.5">
                        {COMPANY_CONFIG.location}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="w-4 h-4 text-[#C6A76C] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#202826]/65">Postal Address</dt>
                      <dd className="font-medium text-[#202826] mt-0.5">
                        {COMPANY_CONFIG.postalAddress}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Phone className="w-4 h-4 text-[#C6A76C] mt-0.5 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#202826]/65">Telephone</dt>
                      <dd className="font-semibold text-[#12372A] mt-0.5 tabular-nums">
                        <a href={COMPANY_CONFIG.telephoneHref} className="underline">
                          {COMPANY_CONFIG.telephoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/65">Public Directory Reference</dt>
                    <dd className="mt-0.5">
                      <a
                        href={COMPANY_CONFIG.directoryReferenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#12372A] underline hover:text-[#C6A76C]"
                      >
                        <span>View GhanaYello Listing</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full min-h-[340px] border border-[#12372A]/15 overflow-hidden relative bg-[#12372A]">
                <SafeArchitecturalImage
                  src={IMAGES.ghanaEngineers}
                  alt="Illustrative photograph of Ghanaian engineers and site supervisors reviewing blueprints at a construction site"
                  className="w-full h-full object-cover"
                  fallbackTitle="Ghanaian Construction & Engineering Context"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-[#0B241B]/85 px-4 py-2.5 text-xs text-[#F8F6F0]/85">
                  Illustrative Ghanaian construction site photography · Not company staff
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Listed Categories & Proposed Values */}
      <section className="bg-[#F8F6F0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="space-y-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
                Publicly Listed Categories
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#12372A] mt-2">
                Core Directory Disciplines
              </h2>
              <p className="text-sm text-[#202826]/75 mt-2">
                Exact professional scope and regulatory registrations should be confirmed directly
                with the company prior to formal engagement.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMPANY_CONFIG.listedCategories.map((cat, index) => (
                <div
                  key={cat}
                  className="bg-[#FFFFFF] border border-[#12372A]/12 p-6 space-y-2"
                >
                  <p className="font-[family-name:var(--font-heading)] text-xs font-bold text-[#C6A76C] tabular-nums">
                    0{index + 1}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                    {cat}
                  </h3>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#12372A]/12 space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
                Proposed Corporate Values
              </p>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-[#12372A] mt-2">
                Guiding Principles for Client Care
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROPOSED_COMPANY_VALUES.map((val) => (
                <div
                  key={val.index}
                  className="bg-[#FFFFFF] border border-[#12372A]/12 p-6 space-y-2"
                >
                  <p className="font-[family-name:var(--font-heading)] text-xs font-bold text-[#C6A76C] tabular-nums">
                    {val.index}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#12372A]">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#202826]/80 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/request-quotation')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold hover:bg-[#0B241B] transition-colors"
            >
              <span>Request a Project Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#12372A] text-[#12372A] text-sm font-medium hover:bg-[#12372A] hover:text-[#F8F6F0] transition-colors"
            >
              <span>Contact Details</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
