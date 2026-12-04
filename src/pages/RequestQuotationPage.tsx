import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { useSeo } from '../hooks/useSeo';

const ENQUIRY_CATEGORIES = [
  'Architectural design',
  'Residential construction',
  'Commercial construction',
  'Quantity surveying',
  'Civil engineering',
  'Renovation',
  'General project consultation',
] as const;

const PROPERTY_TYPES = [
  'Single-storey residential home',
  'Two-storey residential home',
  'Multi-storey apartment block',
  'Commercial / office building',
  'Mixed-use retail & residential',
  'Compound / ancillary structure',
  'Existing building renovation',
];

const CONSTRUCTION_STAGES = [
  'Land search / pre-purchase',
  'Land acquired — planning stage',
  'Drawings ready — seeking contractor',
  'Foundation / substructure started',
  'Uncompleted structure requiring continuation',
  'Existing building requiring renovation',
];

const DRAWINGS_STATUS = [
  'No drawings yet — need architectural concept/plans',
  'Rough sketches or reference inspiration only',
  'Architectural drawings available',
  'Full architectural & structural drawings available',
];

interface QuotationForm {
  enquiryCategories: string[];
  propertyType: string;
  floors: string;
  bedrooms: string;
  estimatedSize: string;
  projectLocation: string;
  constructionStage: string;
  drawingsAvailable: string;
  budgetGhs: string;
  preferredStartDate: string;
  customerName: string;
  telephone: string;
  email: string;
  projectDescription: string;
  consent: boolean;
}

export const RequestQuotationPage: React.FC = () => {
  const { routeState } = useRouter();

  useSeo({
    title: 'Request a Quotation | Brain-bird Construction & Design Ltd.',
    description:
      'Submit a structured building construction, architectural design, civil engineering, or quantity surveying quotation enquiry in Ghana.',
  });

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState<QuotationForm>({
    enquiryCategories: routeState.category ? [routeState.category] : ['Residential construction'],
    propertyType: PROPERTY_TYPES[1],
    floors: '2',
    bedrooms: '4',
    estimatedSize: '',
    projectLocation: '',
    constructionStage: CONSTRUCTION_STAGES[1],
    drawingsAvailable: DRAWINGS_STATUS[0],
    budgetGhs: '',
    preferredStartDate: '',
    customerName: '',
    telephone: '',
    email: '',
    projectDescription: routeState.concept
      ? `Interested in discussing a concept inspired by "${routeState.concept}". `
      : '',
    consent: false,
  });

  useEffect(() => {
    if (routeState.category || routeState.concept) {
      setForm((prev) => ({
        ...prev,
        enquiryCategories: routeState.category ? [routeState.category] : prev.enquiryCategories,
        projectDescription: routeState.concept
          ? `Interested in discussing a concept inspired by "${routeState.concept}". `
          : prev.projectDescription,
      }));
    }
  }, [routeState]);

  const toggleCategory = (cat: string) => {
    setForm((prev) => {
      const exists = prev.enquiryCategories.includes(cat);
      const next = exists
        ? prev.enquiryCategories.filter((c) => c !== cat)
        : [...prev.enquiryCategories, cat];
      return { ...prev, enquiryCategories: next };
    });
  };

  const isResidentialLike =
    form.propertyType.toLowerCase().includes('residential') ||
    form.propertyType.toLowerCase().includes('home') ||
    form.propertyType.toLowerCase().includes('apartment');

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (form.enquiryCategories.length === 0) {
        nextErrors.enquiryCategories = 'Please select at least one enquiry category.';
      }
      if (!form.floors.trim()) {
        nextErrors.floors = 'Please specify the planned number of floors.';
      }
      if (isResidentialLike && !form.bedrooms.trim()) {
        nextErrors.bedrooms = 'Please enter the approximate number of bedrooms.';
      }
    }

    if (targetStep === 2) {
      if (!form.projectLocation.trim()) {
        nextErrors.projectLocation = 'Please enter the project location in Ghana.';
      }
      if (!form.budgetGhs.trim()) {
        nextErrors.budgetGhs = 'Please provide an estimated budget in Ghana cedis (GHS).';
      }
      if (!form.preferredStartDate.trim()) {
        nextErrors.preferredStartDate = 'Please indicate a preferred starting timeframe.';
      }
    }

    if (targetStep === 3) {
      if (!form.customerName.trim()) {
        nextErrors.customerName = 'Please enter your full name.';
      }
      if (!form.telephone.trim() || form.telephone.replace(/\D/g, '').length < 7) {
        nextErrors.telephone = 'Please enter a valid telephone number.';
      }
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave it blank.';
      }
      if (!form.projectDescription.trim() || form.projectDescription.trim().length < 15) {
        nextErrors.projectDescription =
          'Please provide at least a short description of your project scope.';
      }
      if (!form.consent) {
        nextErrors.consent =
          'Please confirm consent to be contacted regarding this project enquiry.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (step === 1 && validateStep(1)) setStep(2);
    else if (step === 2 && validateStep(2)) setStep(3);
    else if (step === 3 && validateStep(3)) setStep(4);
  };

  const formattedWhatsAppMessage = [
    `PROJECT QUOTATION ENQUIRY — ${COMPANY_CONFIG.companyName}`,
    `--------------------------------`,
    `Client Name: ${form.customerName.trim()}`,
    `Telephone: ${form.telephone.trim()}`,
    form.email.trim() ? `Email: ${form.email.trim()}` : null,
    `Enquiry Categories: ${form.enquiryCategories.join(', ')}`,
    `Property Type: ${form.propertyType}`,
    `Number of Floors: ${form.floors}`,
    isResidentialLike ? `Number of Bedrooms: ${form.bedrooms}` : null,
    form.estimatedSize.trim() ? `Estimated Size: ${form.estimatedSize.trim()}` : null,
    `Project Location: ${form.projectLocation.trim()}`,
    `Current Stage: ${form.constructionStage}`,
    `Architectural Drawings: ${form.drawingsAvailable}`,
    `Estimated Budget (GHS): ${form.budgetGhs.trim()}`,
    `Preferred Start Date: ${form.preferredStartDate.trim()}`,
    `Project Description: ${form.projectDescription.trim()}`,
    `Contact Consent: Confirmed`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedWhatsAppMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore unavailable clipboard
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-b border-[#C6A76C]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Interactive Project Planning &amp; Quotation
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Request a Project Quotation
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-4 max-w-2xl leading-relaxed">
            Provide key project details in four clear steps to generate a structured quotation
            summary for {COMPANY_CONFIG.companyName}.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F6F0] py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Step Progress Indicator */}
          <div className="mb-8 grid grid-cols-4 gap-2 sm:gap-4" aria-label="Form progress">
            {[
              { num: 1, label: 'Scope & Type' },
              { num: 2, label: 'Site & Budget' },
              { num: 3, label: 'Your Details' },
              { num: 4, label: 'Review & Preview' },
            ].map((item) => {
              const active = step === item.num;
              const completed = step > item.num;
              return (
                <div
                  key={item.num}
                  className={`p-3 border transition-colors ${
                    active
                      ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                      : completed
                      ? 'bg-[#FFFFFF] text-[#12372A] border-[#C6A76C]'
                      : 'bg-[#FFFFFF]/60 text-[#202826]/60 border-[#12372A]/12'
                  }`}
                >
                  <p className="text-xs font-bold tabular-nums text-[#C6A76C]">
                    Step 0{item.num}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold mt-0.5 truncate">{item.label}</p>
                </div>
              );
            })}
          </div>

          {/* Step Card */}
          <div className="bg-[#FFFFFF] border border-[#12372A]/15 p-6 sm:p-10 shadow-xs">
            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
                    01. Enquiry Category &amp; Building Configuration
                  </h2>
                  <p className="text-sm text-[#202826]/75 mt-1">
                    Select one or more enquiry categories and specify basic property dimensions.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#12372A] mb-2.5">
                    Enquiry Categories * (select all that apply)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ENQUIRY_CATEGORIES.map((cat) => {
                      const selected = form.enquiryCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => toggleCategory(cat)}
                          aria-pressed={selected}
                          className={`px-4 py-3 text-left text-sm font-medium border flex items-center justify-between transition-colors ${
                            selected
                              ? 'bg-[#12372A] text-[#F8F6F0] border-[#12372A]'
                              : 'bg-[#F8F6F0] text-[#202826] border-[#12372A]/15 hover:border-[#12372A]'
                          }`}
                        >
                          <span>{cat}</span>
                          {selected && <Check className="w-4 h-4 text-[#C6A76C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {errors.enquiryCategories && (
                    <p className="text-xs text-red-700 mt-1.5">{errors.enquiryCategories}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-prop-type"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Property Type *
                    </label>
                    <select
                      id="q-prop-type"
                      value={form.propertyType}
                      onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm bg-[#FFFFFF] focus:outline-none focus:border-[#12372A]"
                    >
                      {PROPERTY_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="q-floors"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Number of Floors *
                    </label>
                    <select
                      id="q-floors"
                      value={form.floors}
                      onChange={(e) => setForm({ ...form, floors: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm bg-[#FFFFFF] focus:outline-none focus:border-[#12372A]"
                    >
                      <option value="1">1 (Single-storey)</option>
                      <option value="2">2 (Ground + First floor)</option>
                      <option value="3">3 Storeys</option>
                      <option value="4+">4 or more storeys</option>
                    </select>
                    {errors.floors && <p className="text-xs text-red-700 mt-1">{errors.floors}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {isResidentialLike && (
                    <div>
                      <label
                        htmlFor="q-bedrooms"
                        className="block text-xs font-semibold text-[#12372A] mb-1.5"
                      >
                        Number of Bedrooms *
                      </label>
                      <input
                        id="q-bedrooms"
                        type="text"
                        value={form.bedrooms}
                        onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                        placeholder="e.g. 3, 4, or 12 apartment units"
                        className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                      />
                      {errors.bedrooms && (
                        <p className="text-xs text-red-700 mt-1">{errors.bedrooms}</p>
                      )}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="q-size"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Estimated Property / Plot Size (Optional)
                    </label>
                    <input
                      id="q-size"
                      type="text"
                      value={form.estimatedSize}
                      onChange={(e) => setForm({ ...form, estimatedSize: e.target.value })}
                      placeholder="e.g. 240 sqm or 70 × 100 ft plot"
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
                    02. Location, Stage, Drawings &amp; Budget
                  </h2>
                  <p className="text-sm text-[#202826]/75 mt-1">
                    Share site context, drawings status, and target budget in Ghana cedis.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-location"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Project Location *
                    </label>
                    <input
                      id="q-location"
                      type="text"
                      value={form.projectLocation}
                      onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                      placeholder="e.g. Adenta, East Legon, Tema, Kumasi"
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                    {errors.projectLocation && (
                      <p className="text-xs text-red-700 mt-1">{errors.projectLocation}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="q-stage"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Current Construction Stage *
                    </label>
                    <select
                      id="q-stage"
                      value={form.constructionStage}
                      onChange={(e) => setForm({ ...form, constructionStage: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm bg-[#FFFFFF] focus:outline-none focus:border-[#12372A]"
                    >
                      {CONSTRUCTION_STAGES.map((st) => (
                        <option key={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="q-drawings"
                    className="block text-xs font-semibold text-[#12372A] mb-1.5"
                  >
                    Are Architectural Drawings Available? *
                  </label>
                  <select
                    id="q-drawings"
                    value={form.drawingsAvailable}
                    onChange={(e) => setForm({ ...form, drawingsAvailable: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm bg-[#FFFFFF] focus:outline-none focus:border-[#12372A]"
                  >
                    {DRAWINGS_STATUS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-budget"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Estimated Budget in Ghana Cedis (GHS) *
                    </label>
                    <input
                      id="q-budget"
                      type="text"
                      value={form.budgetGhs}
                      onChange={(e) => setForm({ ...form, budgetGhs: e.target.value })}
                      placeholder="e.g. GHS 500,000 – 800,000"
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                    {errors.budgetGhs && (
                      <p className="text-xs text-red-700 mt-1">{errors.budgetGhs}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="q-start-date"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Preferred Starting Date *
                    </label>
                    <input
                      id="q-start-date"
                      type="text"
                      value={form.preferredStartDate}
                      onChange={(e) => setForm({ ...form, preferredStartDate: e.target.value })}
                      placeholder="e.g. Next month, Q2 2027"
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                    {errors.preferredStartDate && (
                      <p className="text-xs text-red-700 mt-1">{errors.preferredStartDate}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
                    03. Contact Information &amp; Project Notes
                  </h2>
                  <p className="text-sm text-[#202826]/75 mt-1">
                    Provide your contact details and project summary for the quotation preview.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="q-name"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                    {errors.customerName && (
                      <p className="text-xs text-red-700 mt-1">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="q-phone"
                      className="block text-xs font-semibold text-[#12372A] mb-1.5"
                    >
                      Telephone Number *
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      value={form.telephone}
                      onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                      placeholder="e.g. +233 24 000 0000"
                      className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                    />
                    {errors.telephone && (
                      <p className="text-xs text-red-700 mt-1">{errors.telephone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="q-email"
                    className="block text-xs font-semibold text-[#12372A] mb-1.5"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label
                    htmlFor="q-desc"
                    className="block text-xs font-semibold text-[#12372A] mb-1.5"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="q-desc"
                    rows={4}
                    value={form.projectDescription}
                    onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                    placeholder="Describe your building goals, site terrain, finish expectations, or specific questions."
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.projectDescription && (
                    <p className="text-xs text-red-700 mt-1">{errors.projectDescription}</p>
                  )}
                </div>

                <div className="p-4 bg-[#F8F6F0] border border-[#12372A]/15">
                  <label className="flex items-start gap-3 text-sm text-[#202826] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1 w-4 h-4 accent-[#12372A]"
                    />
                    <span>
                      I consent to being contacted by {COMPANY_CONFIG.companyName} regarding this
                      project enquiry. (Your details are formatted locally in your browser and not
                      stored on a database.) *
                    </span>
                  </label>
                  {errors.consent && <p className="text-xs text-red-700 mt-2">{errors.consent}</p>}
                </div>
              </div>
            )}

            {/* STEP 4: SUMMARY & WHATSAPP PREVIEW */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#C6A76C] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
                      04. Enquiry Summary &amp; WhatsApp Preview
                    </h2>
                    <p className="text-sm text-[#202826]/75 mt-1">
                      Review your project details before continuing to WhatsApp.
                    </p>
                  </div>
                </div>

                {/* Structured Summary Grid */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-[#F8F6F0] border border-[#12372A]/12 text-sm">
                  <div>
                    <dt className="text-xs text-[#202826]/60">Customer Name</dt>
                    <dd className="font-semibold text-[#12372A]">{form.customerName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/60">Telephone</dt>
                    <dd className="font-semibold text-[#12372A] tabular-nums">{form.telephone}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#202826]/60">Selected Enquiry Categories</dt>
                    <dd className="font-medium text-[#202826]">
                      {form.enquiryCategories.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/60">Property &amp; Floors</dt>
                    <dd className="font-medium text-[#202826]">
                      {form.propertyType} ({form.floors} floor{form.floors === '1' ? '' : 's'})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/60">Location &amp; Budget</dt>
                    <dd className="font-medium text-[#202826]">
                      {form.projectLocation} · {form.budgetGhs}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/60">Stage &amp; Drawings</dt>
                    <dd className="font-medium text-[#202826]">
                      {form.constructionStage} · {form.drawingsAvailable}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#202826]/60">Preferred Start Date</dt>
                    <dd className="font-medium text-[#202826]">{form.preferredStartDate}</dd>
                  </div>
                </dl>

                {/* Demonstration Mode Notice */}
                <div className="p-4 bg-[#12372A]/5 border border-[#12372A]/20 flex items-start gap-3 text-xs sm:text-sm text-[#202826]/85">
                  <Info className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {COMPANY_CONFIG.isDemoMode ? (
                      <>
                        <span className="font-semibold text-[#12372A]">
                          Demonstration Mode Active:
                        </span>{' '}
                        This preview displays your formatted WhatsApp enquiry without automatically
                        contacting {COMPANY_CONFIG.companyName} or storing your information. You may
                        copy the message or explicitly open WhatsApp below.
                      </>
                    ) : (
                      <>
                        Click <span className="font-semibold">Continue to WhatsApp</span> below to
                        send this formatted enquiry directly to{' '}
                        {COMPANY_CONFIG.provisionalWhatsAppDisplay}.
                      </>
                    )}
                  </p>
                </div>

                {/* Exact Formatted WhatsApp Message */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#202826]/65 mb-2">
                    Formatted WhatsApp Message ({COMPANY_CONFIG.provisionalWhatsAppDisplay})
                  </p>
                  <pre className="whitespace-pre-wrap font-[family-name:var(--font-body)] text-xs sm:text-sm bg-[#F8F6F0] border border-[#12372A]/15 p-4 text-[#202826]">
                    {formattedWhatsAppMessage}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#12372A]/25 text-[#12372A] text-sm font-medium hover:bg-[#F8F6F0] transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied Summary' : 'Copy Message'}</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(formattedWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold hover:bg-[#0B241B] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C6A76C]" />
                    <span>Continue to WhatsApp</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

            {/* Navigation Footer Controls */}
            <div className="mt-8 pt-6 border-t border-[#12372A]/12 flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#12372A]/25 text-[#12372A] text-sm font-medium hover:bg-[#F8F6F0] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous Step</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 && (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold hover:bg-[#0B241B] transition-colors"
                >
                  <span>{step === 3 ? 'Review Summary & Preview' : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
