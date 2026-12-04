import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe2,
  Info,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { IMAGES } from '../data/content';
import { useSeo } from '../hooks/useSeo';
import { SafeArchitecturalImage } from '../components/ArchitecturalVisuals';

interface DiasporaFormState {
  fullName: string;
  country: string;
  phoneWhatsApp: string;
  ghanaLocation: string;
  propertyType: string;
  estimatedBudget: string;
  preferredStartDate: string;
  projectDescription: string;
}

const INITIAL_STATE: DiasporaFormState = {
  fullName: '',
  country: '',
  phoneWhatsApp: '',
  ghanaLocation: '',
  propertyType: 'Two-storey residential home',
  estimatedBudget: '',
  preferredStartDate: '',
  projectDescription: '',
};

export const DiasporaEnquiriesPage: React.FC = () => {
  useSeo({
    title: 'Diaspora Enquiries | Brain-bird Construction & Design Ltd.',
    description:
      'Living abroad and planning to build in Ghana? Initiate a structured project enquiry with Brain-bird Construction & Design Ltd. in Adenta, Accra.',
  });

  const [form, setForm] = useState<DiasporaFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof DiasporaFormState, string>>>({});
  const [generatedMessage, setGeneratedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof DiasporaFormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.country.trim()) nextErrors.country = 'Please enter your country of residence.';
    if (!form.phoneWhatsApp.trim() || form.phoneWhatsApp.replace(/\D/g, '').length < 7) {
      nextErrors.phoneWhatsApp = 'Please enter a valid telephone or WhatsApp number.';
    }
    if (!form.ghanaLocation.trim()) {
      nextErrors.ghanaLocation = 'Please enter the plot or project location in Ghana.';
    }
    if (!form.estimatedBudget.trim()) {
      nextErrors.estimatedBudget = 'Please provide an estimated budget or range.';
    }
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 15) {
      nextErrors.projectDescription = 'Please share a brief description of your building plans.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formatted = [
      `DIASPORA PROJECT ENQUIRY — ${COMPANY_CONFIG.companyName}`,
      `Full Name: ${form.fullName.trim()}`,
      `Country of Residence: ${form.country.trim()}`,
      `Telephone / WhatsApp: ${form.phoneWhatsApp.trim()}`,
      `Project Location in Ghana: ${form.ghanaLocation.trim()}`,
      `Property Type: ${form.propertyType}`,
      `Estimated Budget: ${form.estimatedBudget.trim()}`,
      `Preferred Start Date: ${form.preferredStartDate.trim() || 'To be discussed'}`,
      `Project Description: ${form.projectDescription.trim()}`,
    ].join('\n');

    setGeneratedMessage(formatted);
  };

  const handleCopy = async () => {
    if (!generatedMessage) return;
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Diaspora Project Enquiry Channel
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Living Abroad? Planning to Build in Ghana?
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            Whether you live in the UK, United States, Canada, Europe, or elsewhere, thoughtful
            early planning helps keep remote property development in Ghana organized and transparent.
          </p>
        </div>
      </section>

      {/* Main Split Content */}
      <section className="bg-[#F8F6F0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Diaspora Guidance */}
          <div className="lg:col-span-5 space-y-8">
            <div className="aspect-[4/3] border border-[#12372A]/15 overflow-hidden bg-[#12372A] relative">
              <SafeArchitecturalImage
                src={IMAGES.ghanaVilla}
                alt="Illustrative modern Ghanaian luxury villa with palm landscaping"
                className="w-full h-full object-cover"
                fallbackTitle="Modern Ghanaian Residence"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#0B241B]/85 px-4 py-2 text-xs text-[#F8F6F0]/85">
                Illustrative Ghanaian residence concept · East Legon / Adenta context
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#12372A]/12 p-6 space-y-5">
              <div className="flex items-center gap-2.5 text-[#12372A]">
                <Globe2 className="w-5 h-5 text-[#C6A76C]" />
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold">
                  Key Pillars for Remote Building
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#202826]/80 leading-relaxed">
                <div>
                  <h3 className="font-semibold text-[#12372A]">
                    1. Structured Project Planning &amp; Drawings
                  </h3>
                  <p className="mt-0.5">
                    Establish clear architectural layouts and structural assumptions before site
                    mobilization so revisions do not stall remote construction.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#12372A]">
                    2. Realistic Phased Budgeting
                  </h3>
                  <p className="mt-0.5">
                    Discuss material specifications and phased cost estimates in Ghana cedis (GHS)
                    aligned with substructure, superstructure, roofing, and finishes.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-[#12372A]">
                    3. Clear Communication &amp; Milestone Updates
                  </h3>
                  <p className="mt-0.5">
                    Agree upfront on how progress updates, site photos, and milestone reviews will
                    be shared across time zones.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#F8F6F0] border border-[#12372A]/12 flex items-start gap-2.5 text-xs text-[#202826]/80">
                <Info className="w-4 h-4 text-[#12372A] shrink-0 mt-0.5" />
                <p>
                  This page functions as a direct project enquiry channel to initiate discussions
                  with {COMPANY_CONFIG.companyName}, not a confirmed standalone diaspora project
                  management contract.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Diaspora Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#12372A]/15 p-6 sm:p-10">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
              Prepare a Diaspora Project Enquiry
            </h2>
            <p className="text-sm text-[#202826]/75 mt-1.5">
              Complete the form below to generate a formatted WhatsApp enquiry message. No personal
              data is stored on a server.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="d-name" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="d-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g. Kwame Boateng"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.fullName && <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="d-country" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Country of Residence *
                  </label>
                  <input
                    id="d-country"
                    type="text"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    placeholder="e.g. United Kingdom, USA, Canada"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.country && <p className="text-xs text-red-700 mt-1">{errors.country}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="d-phone" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Telephone or WhatsApp Number *
                  </label>
                  <input
                    id="d-phone"
                    type="tel"
                    value={form.phoneWhatsApp}
                    onChange={(e) => setForm({ ...form, phoneWhatsApp: e.target.value })}
                    placeholder="e.g. +44 7700 900123"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.phoneWhatsApp && (
                    <p className="text-xs text-red-700 mt-1">{errors.phoneWhatsApp}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="d-location" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Project Location in Ghana *
                  </label>
                  <input
                    id="d-location"
                    type="text"
                    value={form.ghanaLocation}
                    onChange={(e) => setForm({ ...form, ghanaLocation: e.target.value })}
                    placeholder="e.g. Adenta, Oyibi, East Legon, Kumasi"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.ghanaLocation && (
                    <p className="text-xs text-red-700 mt-1">{errors.ghanaLocation}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="d-type" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Property Type
                  </label>
                  <select
                    id="d-type"
                    value={form.propertyType}
                    onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm bg-[#FFFFFF] focus:outline-none focus:border-[#12372A]"
                  >
                    <option>Single-storey residential home</option>
                    <option>Two-storey residential home</option>
                    <option>Apartment / rental block</option>
                    <option>Commercial / mixed-use building</option>
                    <option>Renovation / completion of structure</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="d-budget" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Estimated Budget (GHS or Currency) *
                  </label>
                  <input
                    id="d-budget"
                    type="text"
                    value={form.estimatedBudget}
                    onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
                    placeholder="e.g. GHS 650,000 – 900,000"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.estimatedBudget && (
                    <p className="text-xs text-red-700 mt-1">{errors.estimatedBudget}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="d-date" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                  Preferred Start Date
                </label>
                <input
                  id="d-date"
                  type="text"
                  value={form.preferredStartDate}
                  onChange={(e) => setForm({ ...form, preferredStartDate: e.target.value })}
                  placeholder="e.g. Within 3 months, or Q2 2027"
                  className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                />
              </div>

              <div>
                <label htmlFor="d-desc" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                  Project Description *
                </label>
                <textarea
                  id="d-desc"
                  rows={4}
                  value={form.projectDescription}
                  onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                  placeholder="Describe your plot status, whether you have drawings, number of bedrooms/units, and any key questions."
                  className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                />
                {errors.projectDescription && (
                  <p className="text-xs text-red-700 mt-1">{errors.projectDescription}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#12372A] text-[#F8F6F0] font-semibold text-sm hover:bg-[#0B241B] transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A76C]" />
                <span>Generate WhatsApp Enquiry Preview</span>
              </button>
            </form>

            {generatedMessage && (
              <div className="mt-8 p-6 bg-[#F8F6F0] border border-[#12372A]/20 space-y-4">
                <div className="flex items-center gap-2 text-[#12372A]">
                  <ShieldCheck className="w-5 h-5 text-[#C6A76C]" />
                  <h3 className="font-[family-name:var(--font-heading)] text-base font-bold">
                    {COMPANY_CONFIG.isDemoMode
                      ? 'Demonstration Mode — Formatted Message Preview'
                      : 'Ready to Send via WhatsApp'}
                  </h3>
                </div>
                <p className="text-xs text-[#202826]/80">
                  {COMPANY_CONFIG.isDemoMode
                    ? 'This demonstration previews your formatted message without automatically contacting the company. Review below or explicitly open WhatsApp.'
                    : 'Review your message below and continue to WhatsApp to send.'}
                </p>
                <pre className="whitespace-pre-wrap font-[family-name:var(--font-body)] text-xs sm:text-sm bg-[#FFFFFF] border border-[#12372A]/15 p-4 text-[#202826]">
                  {generatedMessage}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#12372A]/25 bg-[#FFFFFF] text-[#12372A] text-sm font-medium hover:bg-[#12372A] hover:text-[#F8F6F0] transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(generatedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold hover:bg-[#0B241B] transition-colors"
                  >
                    <span>Continue to WhatsApp ({COMPANY_CONFIG.provisionalWhatsAppDisplay})</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
