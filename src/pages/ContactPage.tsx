import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_CONFIG } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { useSeo } from '../hooks/useSeo';

export const ContactPage: React.FC = () => {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Project Enquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [previewText, setPreviewText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useSeo({
    title: 'Contact Us | Brain-bird Construction & Design Ltd.',
    description:
      'Contact Brain-bird Construction & Design Ltd. in Adenta, Accra, Ghana. Box AF2585, Adenta, Accra. Telephone +233 24 985 8382.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid telephone or WhatsApp number.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message describing your enquiry.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const formatted = [
      `CONTACT ENQUIRY — ${COMPANY_CONFIG.companyName}`,
      `Name: ${name.trim()}`,
      `Telephone / WhatsApp: ${phone.trim()}`,
      `Subject: ${subject}`,
      `Message: ${message.trim()}`,
    ].join('\n');
    setPreviewText(formatted);
  };

  const handleCopy = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A76C]">
            Direct Communication
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-5xl font-bold mt-3 max-w-3xl leading-tight">
            Contact {COMPANY_CONFIG.companyName}
          </h1>
          <p className="text-base sm:text-lg text-[#F8F6F0]/80 mt-5 max-w-2xl leading-relaxed">
            Reach out by telephone, provisional WhatsApp, or postal correspondence in Adenta,
            Accra, Ghana.
          </p>
        </div>
      </section>

      <section className="bg-[#F8F6F0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information & Map Search */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#12372A]/15 p-6 sm:p-8 space-y-6">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
                Corporate Details
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#C6A76C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#12372A]">Location</p>
                    <p className="text-[#202826]/80 mt-0.5">{COMPANY_CONFIG.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#C6A76C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#12372A]">Postal Address</p>
                    <p className="text-[#202826]/80 mt-0.5">{COMPANY_CONFIG.postalAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#C6A76C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#12372A]">Telephone</p>
                    <a
                      href={COMPANY_CONFIG.telephoneHref}
                      className="text-[#12372A] font-semibold underline underline-offset-4 mt-0.5 inline-block tabular-nums"
                    >
                      {COMPANY_CONFIG.telephoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#C6A76C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#12372A]">Provisional WhatsApp Number</p>
                    <p className="text-[#202826]/80 mt-0.5 tabular-nums">
                      {COMPANY_CONFIG.provisionalWhatsAppDisplay}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#12372A]/10 flex flex-wrap gap-3">
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C6A76C]" />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  onClick={() => navigate('/request-quotation')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#12372A] text-[#12372A] text-sm font-medium hover:bg-[#12372A] hover:text-[#F8F6F0] transition-colors"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Adenta Area Map Search Card (No unverified street pin) */}
            <div className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border border-[#C6A76C]/30 p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A76C]">
                Area Reference
              </p>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold">
                Adenta, Greater Accra, Ghana
              </h3>
              <p className="text-sm text-[#F8F6F0]/80 leading-relaxed">
                Exact office street directions are shared directly upon appointment. Open Google
                Maps to explore the general Adenta, Accra service area.
              </p>
              <a
                href={COMPANY_CONFIG.googleMapsAreaSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C6A76C] text-[#12372A] text-sm font-semibold hover:bg-[#d6ba82] transition-colors"
              >
                <span>Open Adenta, Accra on Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#12372A]/15 p-6 sm:p-10">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#12372A]">
              Send a Direct Contact Message
            </h2>
            <p className="text-sm text-[#202826]/75 mt-1.5">
              For detailed building specifications and budgets, use the{' '}
              <button
                type="button"
                onClick={() => navigate('/request-quotation')}
                className="underline font-medium text-[#12372A]"
              >
                Request a Quotation
              </button>{' '}
              form.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                    Telephone / WhatsApp Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +233 24 000 0000"
                    className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                  />
                  {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                  Enquiry Topic
                </label>
                <select
                  id="c-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm bg-[#FFFFFF] focus:outline-none focus:border-[#12372A]"
                >
                  <option>General Project Enquiry</option>
                  <option>Architectural Design Consultation</option>
                  <option>Building Construction</option>
                  <option>Quantity Surveying / Costing</option>
                  <option>Civil Engineering Enquiry</option>
                  <option>Appointment Request</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold text-[#12372A] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can Brain-bird Construction & Design Ltd. assist with your upcoming project?"
                  className="w-full px-3.5 py-2.5 border border-[#12372A]/25 text-sm focus:outline-none focus:border-[#12372A]"
                />
                {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#12372A] text-[#F8F6F0] font-semibold text-sm hover:bg-[#0B241B] transition-colors"
              >
                Preview Contact Message
              </button>
            </form>

            {previewText && (
              <div className="mt-8 p-6 bg-[#F8F6F0] border border-[#12372A]/20 space-y-4">
                <h3 className="font-[family-name:var(--font-heading)] text-base font-bold text-[#12372A]">
                  Demonstration Mode — Formatted Message Preview
                </h3>
                <p className="text-xs text-[#202826]/80">
                  Your message has not been sent automatically. Review it below and choose to copy
                  or continue explicitly to WhatsApp.
                </p>
                <pre className="whitespace-pre-wrap font-[family-name:var(--font-body)] text-xs sm:text-sm bg-[#FFFFFF] border border-[#12372A]/15 p-4 text-[#202826]">
                  {previewText}
                </pre>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#12372A]/25 bg-[#FFFFFF] text-[#12372A] text-sm font-medium"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy Text'}</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(previewText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#12372A] text-[#F8F6F0] text-sm font-semibold"
                  >
                    <span>Continue to WhatsApp</span>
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
