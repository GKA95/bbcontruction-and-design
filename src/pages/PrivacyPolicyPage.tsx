import React from 'react';
import { COMPANY_CONFIG } from '../config/company';
import { useSeo } from '../hooks/useSeo';

export const PrivacyPolicyPage: React.FC = () => {
  useSeo({
    title: 'Privacy Policy | Brain-bird Construction & Design Ltd.',
    description:
      'Privacy and data handling notice for the Brain-bird Construction & Design Ltd. website demonstration.',
  });

  return (
    <div>
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Privacy &amp; Data Protection
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-[#F8F6F0]/80 mt-4 max-w-2xl">
            How information entered into this website demonstration is handled with restraint and
            transparency.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#202826]/85 leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
              1. Purpose of This Website
            </h2>
            <p>
              This platform is a corporate website demonstration for{' '}
              {COMPANY_CONFIG.companyName} ({COMPANY_CONFIG.location}), designed to present
              construction and architectural design enquiry options and enable prospective clients
              to organize project briefs.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
              2. No Unnecessary Storage of Personal Information
            </h2>
            <p>
              Information entered into the Request a Quotation form, Diaspora Enquiries form, or
              Contact Us form is processed locally in your browser solely to validate your inputs
              and format a structured summary or WhatsApp message preview. No customer accounts,
              tracking profiles, or remote database records are created by this demonstration.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
              3. Explicit Outbound Communication
            </h2>
            <p>
              No enquiry is transmitted automatically in the background. When you choose to copy a
              formatted message or explicitly open the WhatsApp link (
              <span className="tabular-nums">{COMPANY_CONFIG.provisionalWhatsAppDisplay}</span>),
              communication takes place directly between your device and WhatsApp under WhatsApp’s
              applicable terms and privacy practices.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A]">
              4. Contact Regarding Privacy Questions
            </h2>
            <p>
              For corporate enquiries or questions regarding this demonstration, contact{' '}
              {COMPANY_CONFIG.companyName} at {COMPANY_CONFIG.postalAddress} or by telephone on{' '}
              <a href={COMPANY_CONFIG.telephoneHref} className="underline text-[#12372A] tabular-nums">
                {COMPANY_CONFIG.telephoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
