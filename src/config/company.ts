export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/architectural-design'
  | '/projects-gallery'
  | '/our-approach'
  | '/diaspora-enquiries'
  | '/resources'
  | '/faq'
  | '/contact'
  | '/request-quotation'
  | '/privacy-policy';

export interface CompanyConfig {
  companyName: string;
  brandName: string;
  slogan: string;
  establishmentYear: number;
  establishmentNote: string;
  location: string;
  regionCountry: string;
  postalAddress: string;
  telephoneDisplay: string;
  telephoneHref: string;
  provisionalWhatsAppDigits: string;
  provisionalWhatsAppDisplay: string;
  industry: string;
  listedCategories: readonly string[];
  directoryReferenceUrl: string;
  googleMapsAreaSearchUrl: string;
  isDemoMode: boolean;
  allowSearchIndexing: boolean;
  developerCredit: {
    label: string;
    name: string;
    url: string;
  };
}

export const COMPANY_CONFIG: CompanyConfig = {
  companyName: 'Brain-bird Construction & Design Ltd.',
  brandName: 'BRAIN-BIRD',
  slogan: 'Intelligent Design. Exceptional Construction.',
  establishmentYear: 2009,
  establishmentNote: 'Establishment year of 2009 according to the public business directory.',
  location: 'Adenta, Accra, Ghana',
  regionCountry: 'Greater Accra, Ghana',
  postalAddress: 'Box AF2585, Adenta, Accra, Ghana',
  telephoneDisplay: '+233 24 985 8382',
  telephoneHref: 'tel:+233249858382',
  // Provisional WhatsApp destination — centrally configurable until confirmed by the owner
  provisionalWhatsAppDigits: '233249858382',
  provisionalWhatsAppDisplay: '+233 24 985 8382',
  industry: 'Construction and design',
  listedCategories: [
    'Building construction',
    'Architectural services',
    'Civil engineering',
    'Quantity surveying',
  ],
  directoryReferenceUrl:
    'https://www.ghanayello.com/company/47831/BRAIN_BIRD_CONSTRUCTION_DESIGN_LTD',
  googleMapsAreaSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Adenta%2C+Accra%2C+Ghana',
  // Demonstration mode prevents automatic outbound messaging & disables search engine indexing
  isDemoMode: true,
  allowSearchIndexing: false,
  developerCredit: {
    label: 'Designed and Developed by',
    name: 'NexaFlow Technologies',
    url: 'https://nexaflow-technologies.vercel.app/',
  },
};

export function buildWhatsAppUrl(message: string): string {
  const cleanDigits = COMPANY_CONFIG.provisionalWhatsAppDigits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}

export interface NavItem {
  label: string;
  path: RoutePath;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Services', path: '/services' },
  { label: 'Design', path: '/architectural-design' },
  { label: 'Gallery', path: '/projects-gallery' },
  { label: 'Diaspora', path: '/diaspora-enquiries' },
  { label: 'Contact', path: '/contact' },
];

export const ALL_ROUTES_NAV: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Architectural Design', path: '/architectural-design' },
  { label: 'Projects and Gallery', path: '/projects-gallery' },
  { label: 'Our Approach', path: '/our-approach' },
  { label: 'Diaspora Enquiries', path: '/diaspora-enquiries' },
  { label: 'Construction Resources', path: '/resources' },
  { label: 'Frequently Asked Questions', path: '/faq' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Request a Quotation', path: '/request-quotation' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
];
