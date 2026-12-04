import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ChevronDown,
  ExternalLink,
  Menu,
  MessageCircle,
  Phone,
  X,
  Copy,
  Check,
} from 'lucide-react';
import {
  ALL_ROUTES_NAV,
  buildWhatsAppUrl,
  COMPANY_CONFIG,
  PRIMARY_NAV_ITEMS,
  RoutePath,
} from '../config/company';
import { useRouter } from '../context/RouterContext';
import { BrandLogo } from './BrandLogo';

const MORE_MENU_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'About Us', path: '/about' },
  { label: 'Our Approach', path: '/our-approach' },
  { label: 'Construction Resources', path: '/resources' },
  { label: 'Frequently Asked Questions', path: '/faq' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentPath, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [companyMenuOpen, setCompanyMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);
  const [copiedQuickMsg, setCopiedQuickMsg] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const quickWhatsAppMessage = `Hello ${COMPANY_CONFIG.companyName}, I would like to discuss a construction or architectural design enquiry in Ghana.`;

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCompanyMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (path: RoutePath) => {
    setMobileMenuOpen(false);
    setCompanyMenuOpen(false);
    navigate(path);
  };

  const handleQuickWhatsApp = () => {
    if (COMPANY_CONFIG.isDemoMode) {
      setWhatsAppModalOpen(true);
    } else {
      window.open(buildWhatsAppUrl(quickWhatsAppMessage), '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopyQuickMessage = async () => {
    try {
      await navigator.clipboard.writeText(quickWhatsAppMessage);
      setCopiedQuickMsg(true);
      setTimeout(() => setCopiedQuickMsg(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const isMoreActive = MORE_MENU_ITEMS.some((item) => item.path === currentPath);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#202826]">
      {/* Skip to main content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-[#12372A] text-[#F8F6F0] px-4 py-2 text-sm font-medium"
      >
        Skip to main content
      </a>

      {/* Top Bar Contract: 3 clean horizontal zones */}
      <header className="sticky top-0 z-40 bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#12372A]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand mark & wordmark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#C6A76C] shrink-0"
            aria-label={`${COMPANY_CONFIG.companyName} Home`}
          >
            <BrandLogo variant="dark-text" compact />
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#202826]/85"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#12372A] focus-visible:outline-2 focus-visible:outline-[#C6A76C] ${
                    active ? 'text-[#12372A] font-semibold' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#C6A76C]" />
                  )}
                </button>
              );
            })}

            {/* Company Dropdown for additional pages */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCompanyMenuOpen((prev) => !prev)}
                aria-expanded={companyMenuOpen}
                className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#12372A] focus-visible:outline-2 focus-visible:outline-[#C6A76C] ${
                  isMoreActive ? 'text-[#12372A] font-semibold' : ''
                }`}
              >
                <span>Company</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    companyMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {companyMenuOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-[#FFFFFF] border border-[#12372A]/15 shadow-xl py-2 z-50">
                  {MORE_MENU_ITEMS.map((sub) => (
                    <button
                      key={sub.path}
                      type="button"
                      onClick={() => handleNav(sub.path)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-[#F8F6F0] ${
                        currentPath === sub.path
                          ? 'text-[#12372A] font-semibold bg-[#F8F6F0]'
                          : 'text-[#202826]'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('/request-quotation')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A76C]"
            >
              Request a Quotation
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-11 h-11 inline-flex items-center justify-center border border-[#12372A]/20 text-[#12372A] hover:bg-[#12372A] hover:text-[#F8F6F0] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Full Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFFFF] border-t border-[#12372A]/12 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
              {ALL_ROUTES_NAV.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`w-full text-left px-3 py-3 text-sm font-medium border-b border-[#12372A]/8 transition-colors ${
                    currentPath === item.path
                      ? 'text-[#12372A] bg-[#F8F6F0] font-semibold'
                      : 'text-[#202826] hover:bg-[#F8F6F0]/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 grid grid-cols-2 gap-3">
                <a
                  href={COMPANY_CONFIG.telephoneHref}
                  className="flex items-center justify-center gap-2 py-3 px-4 border border-[#12372A] text-[#12372A] text-sm font-medium"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Office</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleQuickWhatsApp();
                  }}
                  className="flex items-center justify-center gap-2 py-3 px-4 bg-[#12372A] text-[#F8F6F0] text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 pb-16 md:pb-0">
        {children}
      </main>

      {/* Corporate Footer */}
      <footer className="bg-[#12372A] text-[#F8F6F0] bg-blueprint-grid-dark border-t border-[#C6A76C]/25 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Corporate Info */}
            <div className="lg:col-span-4 space-y-5">
              <button
                type="button"
                onClick={() => handleNav('/')}
                className="text-left focus-visible:outline-2 focus-visible:outline-[#C6A76C]"
              >
                <BrandLogo variant="light-text" />
              </button>
              <p className="text-sm text-[#F8F6F0]/80 leading-relaxed max-w-sm">
                {COMPANY_CONFIG.companyName} — {COMPANY_CONFIG.slogan} Ghanaian construction
                and design company based in {COMPANY_CONFIG.location}.
              </p>
              <div className="text-sm space-y-2 text-[#F8F6F0]/85 pt-1">
                <p>
                  <span className="text-[#C6A76C] font-medium">Location:</span>{' '}
                  {COMPANY_CONFIG.location}
                </p>
                <p>
                  <span className="text-[#C6A76C] font-medium">Postal Address:</span>{' '}
                  {COMPANY_CONFIG.postalAddress}
                </p>
                <p>
                  <span className="text-[#C6A76C] font-medium">Telephone / Provisional WhatsApp:</span>{' '}
                  <a
                    href={COMPANY_CONFIG.telephoneHref}
                    className="hover:text-[#C6A76C] underline underline-offset-4 tabular-nums"
                  >
                    {COMPANY_CONFIG.telephoneDisplay}
                  </a>
                </p>
                <p className="text-xs text-[#F8F6F0]/65 pt-1">
                  {COMPANY_CONFIG.establishmentNote}{' '}
                  <a
                    href={COMPANY_CONFIG.directoryReferenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#C6A76C]"
                  >
                    Public directory profile
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Pages Navigation */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[#C6A76C]">
                Explore Pages
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
                {[
                  { label: 'Home', path: '/' as RoutePath },
                  { label: 'About Us', path: '/about' as RoutePath },
                  { label: 'Architectural Design', path: '/architectural-design' as RoutePath },
                  { label: 'Projects and Gallery', path: '/projects-gallery' as RoutePath },
                  { label: 'Our Approach', path: '/our-approach' as RoutePath },
                  { label: 'Diaspora Enquiries', path: '/diaspora-enquiries' as RoutePath },
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => handleNav(link.path)}
                      className="hover:text-[#C6A76C] transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services & Resources */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[#C6A76C]">
                Capabilities &amp; Guides
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
                {[
                  { label: 'Building Construction & Services', path: '/services' as RoutePath },
                  { label: 'Construction Resources', path: '/resources' as RoutePath },
                  { label: 'Frequently Asked Questions', path: '/faq' as RoutePath },
                  { label: 'Contact Us', path: '/contact' as RoutePath },
                  { label: 'Privacy Policy', path: '/privacy-policy' as RoutePath },
                ].map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => handleNav(link.path)}
                      className="hover:text-[#C6A76C] transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Project Enquiry Action */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[#C6A76C]">
                Project Enquiries
              </h2>
              <p className="text-sm text-[#F8F6F0]/75 leading-relaxed">
                Share your plot location, design goals, and timeline for a structured project review.
              </p>
              <button
                type="button"
                onClick={() => handleNav('/request-quotation')}
                className="w-full py-3 px-4 bg-[#C6A76C] text-[#12372A] text-sm font-semibold hover:bg-[#d5b97f] transition-colors whitespace-nowrap"
              >
                Start Project Enquiry
              </button>
              <button
                type="button"
                onClick={handleQuickWhatsApp}
                className="w-full py-2.5 px-4 border border-[#F8F6F0]/30 text-[#F8F6F0] text-sm font-medium hover:border-[#C6A76C] hover:text-[#C6A76C] transition-colors whitespace-nowrap"
              >
                WhatsApp Enquiry
              </button>
            </div>
          </div>

          {/* Bottom Legal & Credit Row */}
          <div className="mt-12 pt-8 border-t border-[#F8F6F0]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F6F0]/70">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY_CONFIG.companyName} All rights reserved.
            </p>
            <p>
              {COMPANY_CONFIG.developerCredit.label}{' '}
              <a
                href={COMPANY_CONFIG.developerCredit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C6A76C] hover:underline font-medium inline-flex items-center gap-1"
              >
                <span>{COMPANY_CONFIG.developerCredit.name}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Desktop Floating Action Stack (WhatsApp + Back to Top) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 bg-[#FFFFFF] border border-[#12372A]/25 text-[#12372A] shadow-lg flex items-center justify-center hover:bg-[#12372A] hover:text-[#F8F6F0] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={handleQuickWhatsApp}
          aria-label="Open WhatsApp project enquiry"
          className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#12372A] text-[#F8F6F0] border border-[#C6A76C]/45 shadow-xl hover:bg-[#0B241B] transition-colors text-sm font-medium"
        >
          <MessageCircle className="w-4 h-4 text-[#C6A76C]" />
          <span>WhatsApp</span>
        </button>
      </div>

      {/* Mobile Bottom Navigation Bar (<= 15% mobile height) */}
      <nav
        aria-label="Quick Mobile Actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#12372A] border-t border-[#C6A76C]/35 grid grid-cols-3 text-[#F8F6F0]"
      >
        <a
          href={COMPANY_CONFIG.telephoneHref}
          className="flex items-center justify-center gap-1.5 text-xs font-medium border-r border-[#F8F6F0]/15 active:bg-[#0B241B]"
        >
          <Phone className="w-4 h-4 text-[#C6A76C]" />
          <span>Call</span>
        </a>
        <button
          type="button"
          onClick={handleQuickWhatsApp}
          className="flex items-center justify-center gap-1.5 text-xs font-medium border-r border-[#F8F6F0]/15 active:bg-[#0B241B]"
        >
          <MessageCircle className="w-4 h-4 text-[#C6A76C]" />
          <span>WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={() => handleNav('/request-quotation')}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold bg-[#C6A76C] text-[#12372A] active:bg-[#b59457]"
        >
          <span>Start Project</span>
        </button>
      </nav>

      {/* Demo Mode WhatsApp Preview Modal */}
      {whatsAppModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Enquiry Preview"
          className="fixed inset-0 z-50 bg-[#0B241B]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-[#FFFFFF] border border-[#12372A]/20 max-w-lg w-full p-6 md:p-8 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#C6A76C]">
                  Demonstration Mode Preview
                </p>
                <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#12372A] mt-1">
                  WhatsApp Enquiry Message
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWhatsAppModalOpen(false)}
                aria-label="Close WhatsApp preview"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#12372A]/20 text-[#202826] hover:bg-[#F8F6F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#202826]/80 leading-relaxed">
              This demonstration website prepares your WhatsApp enquiry without automatically
              contacting the company. Provisional destination:{' '}
              <span className="font-semibold text-[#12372A] tabular-nums">
                {COMPANY_CONFIG.provisionalWhatsAppDisplay}
              </span>
              .
            </p>

            <div className="bg-[#F8F6F0] border border-[#12372A]/15 p-4 text-sm text-[#202826] leading-relaxed">
              {quickWhatsAppMessage}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyQuickMessage}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#12372A]/25 text-[#12372A] text-sm font-medium hover:bg-[#F8F6F0] transition-colors"
              >
                {copiedQuickMsg ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedQuickMsg ? 'Copied Message' : 'Copy Message'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('/request-quotation')}
                className="inline-flex items-center justify-center px-4 py-3 bg-[#12372A] text-[#F8F6F0] text-sm font-medium hover:bg-[#0B241B] transition-colors flex-1"
              >
                Open Full Quotation Form
              </button>
            </div>
            <div className="pt-1 text-right">
              <a
                href={buildWhatsAppUrl(quickWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#12372A] underline underline-offset-4 hover:text-[#C6A76C]"
              >
                <span>Open external wa.me link explicitly</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
