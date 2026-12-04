export const IMAGES = {
  ghanaVilla: '/src/assets/images/hero_ghana_villa_1796401413931.jpg',
  ghanaEngineers: '/src/assets/images/hero_ghana_engineers_1796401412768.jpg',
  ghanaCommercial: '/src/assets/images/hero_ghana_commercial_1796401414270.jpg',
  ghanaInterior: '/src/assets/images/ghana_interior_living_1796401413951.jpg',
  ghanaConceptModel: '/src/assets/images/ghana_concept_model_1796401415529.jpg',
  ghanaSiteConstruction: '/src/assets/images/ghana_site_construction_1796401415235.jpg',
} as const;

export interface HeroSlide {
  id: string;
  headline: string;
  supportingText: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'slide-1',
    headline: 'Intelligent Design. Exceptional Construction.',
    supportingText:
      'Explore construction and design solutions for your next property development project in Ghana.',
    image: IMAGES.ghanaVilla,
    imageAlt:
      'Illustrative contemporary Ghanaian two-storey residential villa with warm timber louvers, concrete cantilevers, and tropical palm landscaping in afternoon sunlight',
    caption: 'Illustrative Residential Architecture Concept · Accra Context',
  },
  {
    id: 'slide-2',
    headline: 'From Architectural Vision to Reality.',
    supportingText:
      'Take the next step towards turning your building ideas into a well-planned construction project.',
    image: IMAGES.ghanaEngineers,
    imageAlt:
      'Illustrative construction photograph of Ghanaian engineering and site supervision personnel wearing protective helmets reviewing architectural drawings on site',
    caption: 'Illustrative Site Coordination & Plan Review · Ghana Construction Context',
  },
  {
    id: 'slide-3',
    headline: 'Designing Spaces. Building the Future.',
    supportingText:
      'Connect with Brain-bird Construction & Design Ltd. to discuss your residential, commercial or property development requirements.',
    image: IMAGES.ghanaCommercial,
    imageAlt:
      'Illustrative contemporary multi-storey commercial and apartment building in Accra with geometric concrete facade and landscaped courtyard',
    caption: 'Illustrative Mixed-Use Commercial & Apartment Concept · Accra Context',
  },
];

export interface ServiceEnquiryItem {
  id: string;
  index: string;
  title: string;
  classification: 'Publicly Listed Category' | 'Proposed Enquiry Option';
  summary: string;
  enquiryFocus: string[];
  enquiryCategoryValue: string;
}

export const SERVICES_LIST: readonly ServiceEnquiryItem[] = [
  {
    id: 'building-construction',
    index: '01',
    title: 'Building Construction',
    classification: 'Publicly Listed Category',
    summary:
      'Listed on the public business directory. Discuss residential, multi-unit, or commercial building construction requirements from substructure through finishes.',
    enquiryFocus: [
      'New residential homes & villas',
      'Sandcrete blockwork & reinforced concrete frames',
      'Commercial & mixed-use structures',
    ],
    enquiryCategoryValue: 'Residential construction',
  },
  {
    id: 'architectural-services',
    index: '02',
    title: 'Architectural Design Enquiries',
    classification: 'Publicly Listed Category',
    summary:
      'Architectural services are listed under the company directory profile. Confirm exact design scope and professional sign-off requirements directly during consultation.',
    enquiryFocus: [
      'Residential spatial planning & concepts',
      'Floor plan & elevation discussions',
      '3D building visualization enquiries',
    ],
    enquiryCategoryValue: 'Architectural design',
  },
  {
    id: 'civil-engineering',
    index: '03',
    title: 'Civil Engineering Enquiries',
    classification: 'Publicly Listed Category',
    summary:
      'Listed under the company public directory profile. Enquire about structural coordination, drainage planning, and site engineering support subject to scope confirmation.',
    enquiryFocus: [
      'Site layout & foundation considerations',
      'Reinforced concrete framing coordination',
      'Compound drainage & retaining works',
    ],
    enquiryCategoryValue: 'Civil engineering',
  },
  {
    id: 'quantity-surveying',
    index: '04',
    title: 'Quantity Surveying Enquiries',
    classification: 'Publicly Listed Category',
    summary:
      'Listed under the company directory profile. Discuss bill of quantities, material take-offs, and staged cost planning subject to confirmed project drawings and scope.',
    enquiryFocus: [
      'Preliminary budget & cost planning discussions',
      'Bill of quantities enquiry',
      'Staged material & work-phase scheduling',
    ],
    enquiryCategoryValue: 'Quantity surveying',
  },
  {
    id: 'residential-commercial-dev',
    index: '05',
    title: 'Residential & Commercial Development',
    classification: 'Proposed Enquiry Option',
    summary:
      'Proposed project enquiry track for landowners, private families, and commercial developers seeking coordinated planning and execution discussions in Greater Accra and beyond.',
    enquiryFocus: [
      'Single-storey & multi-storey residences',
      'Apartment blocks & rental developments',
      'Office & retail commercial premises',
    ],
    enquiryCategoryValue: 'Commercial construction',
  },
  {
    id: 'renovation-refurbishment',
    index: '06',
    title: 'Renovation & Refurbishment Enquiries',
    classification: 'Proposed Enquiry Option',
    summary:
      'Proposed enquiry option for upgrading existing Ghanaian properties, extending living spaces, modernizing interiors, or completing stalled building structures.',
    enquiryFocus: [
      'Structural extensions & upper-floor additions',
      'Interior remodeling & modern finishes',
      'Completion of uncompleted structures',
    ],
    enquiryCategoryValue: 'Renovation',
  },
  {
    id: 'project-planning',
    index: '07',
    title: 'Construction Project Planning',
    classification: 'Proposed Enquiry Option',
    summary:
      'Proposed consultation option for early-stage property owners who want to organize timelines, phases, and preliminary documentation before breaking ground.',
    enquiryFocus: [
      'Phased construction roadmapping',
      'Pre-construction readiness review',
      'Structured quotation preparation',
    ],
    enquiryCategoryValue: 'General project consultation',
  },
];

export type ShowcaseCategory =
  | 'All'
  | 'Modern Ghanaian Homes'
  | 'Single-Storey Homes'
  | 'Two-Storey Houses'
  | 'Contemporary Apartments'
  | 'Commercial Concepts'
  | 'Floor Plan Illustrations'
  | 'Exterior Concepts'
  | 'Interior Inspiration'
  | 'Construction in Progress'
  | 'Structural Works';

export interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  additionalCategories?: Exclude<ShowcaseCategory, 'All'>[];
  attributionLabel: string;
  locationContext: string;
  description: string;
  image?: string;
  svgPlanId?: 'single-storey-plan' | 'two-storey-plan' | 'commercial-plan';
  imageAlt: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export const SHOWCASE_ITEMS: readonly ShowcaseItem[] = [
  {
    id: 'concept-two-storey-villa',
    title: 'Cantilevered Tropical Residence Concept',
    category: 'Two-Storey Houses',
    additionalCategories: ['Modern Ghanaian Homes', 'Exterior Concepts'],
    attributionLabel: 'Architectural Inspiration · Not a Verified Company Project',
    locationContext: 'East Legon / Adenta Architectural Context',
    description:
      'Illustrative two-storey tropical concrete and timber-louver residence designed for natural cross-ventilation, shaded terraces, and warm West African sunlight.',
    image: IMAGES.ghanaVilla,
    imageAlt:
      'Illustrative contemporary two-storey Ghanaian home with cantilevered upper balcony, timber sun-breakers, and tropical garden',
    aspect: 'landscape',
  },
  {
    id: 'concept-mixed-use-accra',
    title: 'Mixed-Use Commercial & Apartment Facade',
    category: 'Commercial Concepts',
    additionalCategories: ['Contemporary Apartments', 'Exterior Concepts'],
    attributionLabel: 'Architectural Inspiration · Not a Verified Company Project',
    locationContext: 'Greater Accra Urban Corridor Context',
    description:
      'Illustrative multi-storey mixed-use building pairing ground-level retail glazing with deep recessed apartment balconies for solar shading.',
    image: IMAGES.ghanaCommercial,
    imageAlt:
      'Illustrative multi-storey commercial and apartment building in Accra with concrete frame and shaded balconies',
    aspect: 'landscape',
  },
  {
    id: 'plan-single-storey-3bed',
    title: '3-Bedroom Single-Storey Courtyard Layout',
    category: 'Floor Plan Illustrations',
    additionalCategories: ['Single-Storey Homes', 'Modern Ghanaian Homes'],
    attributionLabel: 'Conceptual Floor Plan Illustration · Not Construction-Ready',
    locationContext: 'Standard 70 × 100 ft Plot Study',
    description:
      'Conceptual spatial zoning illustration separating semi-public living areas from private en-suite bedrooms around a ventilated central courtyard.',
    svgPlanId: 'single-storey-plan',
    imageAlt:
      'Conceptual CAD-style architectural floor plan drawing for a single-storey three-bedroom Ghanaian residence',
    aspect: 'landscape',
  },
  {
    id: 'concept-interior-courtyard',
    title: 'Hardwood Ceiling & Courtyard Living Space',
    category: 'Interior Inspiration',
    additionalCategories: ['Modern Ghanaian Homes', 'Single-Storey Homes'],
    attributionLabel: 'Interior Design Inspiration · Not a Verified Company Project',
    locationContext: 'Contemporary Ghanaian Residential Interior',
    description:
      'Illustrative open-plan living and dining interior featuring West African hardwood ceiling slats, stone flooring, and sliding doors opening onto tropical greenery.',
    image: IMAGES.ghanaInterior,
    imageAlt:
      'Illustrative modern Ghanaian living room interior with timber ceiling slats and sliding glass garden doors',
    aspect: 'square',
  },
  {
    id: 'concept-drafting-visualization',
    title: 'Floor Plan Study & 3D Elevation Pairing',
    category: 'Floor Plan Illustrations',
    additionalCategories: ['Two-Storey Houses', 'Exterior Concepts'],
    attributionLabel: 'Illustrative Design Concept · Not Construction-Ready Drawings',
    locationContext: 'Design Development Study',
    description:
      'Illustrative architectural drafting table pairing technical floor plan zoning with a three-dimensional exterior visualization for client review.',
    image: IMAGES.ghanaConceptModel,
    imageAlt:
      'Illustrative architectural floor plans beside a 3D rendering of a modern tropical house on a drafting table',
    aspect: 'landscape',
  },
  {
    id: 'site-reinforced-column-blocks',
    title: 'Reinforced Column & Sandcrete Block Masonry',
    category: 'Structural Works',
    additionalCategories: ['Construction in Progress'],
    attributionLabel: 'Illustrative Construction Photograph · Not a Company Project',
    locationContext: 'Adenta Residential Construction Environment',
    description:
      'Illustrative site activity showing steel column reinforcement, timber formwork bracing, and sandcrete blockwork laid with protective site gear.',
    image: IMAGES.ghanaSiteConstruction,
    imageAlt:
      'Illustrative photograph of Ghanaian builders in safety helmets constructing reinforced concrete column and sandcrete block wall',
    aspect: 'square',
  },
  {
    id: 'plan-two-storey-executive',
    title: '4-Bedroom Two-Storey Executive Floor Zoning',
    category: 'Floor Plan Illustrations',
    additionalCategories: ['Two-Storey Houses'],
    attributionLabel: 'Conceptual Floor Plan Illustration · Not Construction-Ready',
    locationContext: 'Double-Storey Residential Concept',
    description:
      'Conceptual ground and upper level schematic illustrating double-volume entry foyer, guest suite, family lounge, and shaded upper terrace.',
    svgPlanId: 'two-storey-plan',
    imageAlt:
      'Conceptual architectural schematic drawing for a four-bedroom two-storey residence',
    aspect: 'landscape',
  },
  {
    id: 'site-blueprint-supervision',
    title: 'On-Site Drawing Coordination & Inspection',
    category: 'Construction in Progress',
    additionalCategories: ['Structural Works'],
    attributionLabel: 'Illustrative Construction Photograph · Not Company Personnel',
    locationContext: 'Accra Multi-Storey Concrete Frame Context',
    description:
      'Illustrative site scene depicting engineering and supervisory staff cross-checking structural drawings against active concrete framing works.',
    image: IMAGES.ghanaEngineers,
    imageAlt:
      'Illustrative construction photograph of Ghanaian engineers in hard hats reviewing blueprints at a concrete building site',
    aspect: 'landscape',
  },
  {
    id: 'plan-commercial-ground',
    title: 'Mixed-Use Retail & Office Ground Floor Grid',
    category: 'Floor Plan Illustrations',
    additionalCategories: ['Commercial Concepts', 'Contemporary Apartments'],
    attributionLabel: 'Conceptual Floor Plan Illustration · Not Construction-Ready',
    locationContext: 'Commercial Column-Grid Concept',
    description:
      'Conceptual structural column grid layout balancing open retail bays, vertical stair/lift core, and rear service access.',
    svgPlanId: 'commercial-plan',
    imageAlt:
      'Conceptual architectural floor plan grid for a mixed-use commercial ground floor',
    aspect: 'landscape',
  },
];

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  deliverableFocus: string;
}

export const PROPOSED_WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    stepNumber: '01',
    title: 'Initial Consultation',
    subtitle: 'First Conversation & Project Intent',
    description:
      'Discuss your land location, intended property type, general goals, and timeline in person in Accra, by telephone, or via WhatsApp.',
    deliverableFocus: 'Clear understanding of enquiry scope',
  },
  {
    stepNumber: '02',
    title: 'Understanding Project Requirements',
    subtitle: 'Site Context, Space & Functional Needs',
    description:
      'Review room requirements, number of floors, site access, topography considerations, and whether existing drawings or surveys are available.',
    deliverableFocus: 'Structured project brief & site checklist',
  },
  {
    stepNumber: '03',
    title: 'Design & Planning Discussions',
    subtitle: 'Concept Alignment & Technical Coordination',
    description:
      'Align on architectural layout concepts, structural approach, material preferences, and statutory documentation stages prior to execution.',
    deliverableFocus: 'Confirmed design direction & technical pathway',
  },
  {
    stepNumber: '04',
    title: 'Budget & Quotation',
    subtitle: 'Scope Breakdown & Cost Transparency',
    description:
      'Prepare and review itemized cost estimates, phased work schedules, and material assumptions tailored to your confirmed scope.',
    deliverableFocus: 'Written quotation & phased schedule review',
  },
  {
    stepNumber: '05',
    title: 'Construction Agreement',
    subtitle: 'Clear Terms, Milestones & Governance',
    description:
      'Finalize the agreed scope of works, payment milestones, reporting rhythm, and site responsibilities before mobilization.',
    deliverableFocus: 'Signed project agreement & mobilization plan',
  },
  {
    stepNumber: '06',
    title: 'Construction & Supervision',
    subtitle: 'Structured Execution & Progress Updates',
    description:
      'Execute substructure, superstructure, roofing, MEP rough-ins, and finishes with regular supervision and milestone updates for local or diaspora clients.',
    deliverableFocus: 'Staged works & documented milestone updates',
  },
  {
    stepNumber: '07',
    title: 'Completion & Handover',
    subtitle: 'Final Walkthrough & Close-Out',
    description:
      'Conduct thorough snag checks, functional testing of installations, site clearance, and formal handover of the completed property.',
    deliverableFocus: 'Final inspection & property handover',
  },
];

export interface CompanyValue {
  index: string;
  title: string;
  description: string;
}

export const PROPOSED_COMPANY_VALUES: readonly CompanyValue[] = [
  {
    index: '01',
    title: 'Intelligent Design',
    description:
      'Thoughtful spatial planning suited to Ghana’s tropical climate, natural daylight, cross-ventilation, and practical everyday living.',
  },
  {
    index: '02',
    title: 'Professionalism',
    description:
      'Organized documentation, respectful site conduct, and structured project coordination from first enquiry to final handover.',
  },
  {
    index: '03',
    title: 'Attention to Detail',
    description:
      'Careful focus on structural alignment, reinforcement discipline, blockwork plumbness, waterproofing, and clean architectural finishes.',
  },
  {
    index: '04',
    title: 'Quality-Conscious Construction',
    description:
      'Prioritizing durable concrete mixes, sound material choices, and methodical workmanship over rushed shortcuts.',
  },
  {
    index: '05',
    title: 'Clear Communication',
    description:
      'Plain-language updates, transparent stage explanations, and responsive communication for clients in Ghana and abroad.',
  },
  {
    index: '06',
    title: 'Integrity',
    description:
      'Honest scoping, realistic timeline discussions, and straightforward representation of capabilities and project scope.',
  },
  {
    index: '07',
    title: 'Customer Care',
    description:
      'Guiding first-time builders, returning diaspora families, and commercial investors patiently through every decision.',
  },
];

export interface ResourceArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
  keyTakeaways: string[];
}

export const CONSTRUCTION_RESOURCES: readonly ResourceArticle[] = [
  {
    id: 'plan-building-project-ghana',
    category: 'Project Planning',
    readTime: '5 min read',
    title: 'How to Plan a Building Project in Ghana',
    summary:
      'A practical roadmap covering land verification, brief definition, drawings, budgeting, and phased execution before breaking ground.',
    sections: [
      {
        heading: '1. Confirm Land Documentation & Site Conditions',
        body: 'Before commissioning full building drawings or ordering materials, confirm land ownership records, boundary pillars, and access routes. Soil conditions—such as waterlogged clay versus firm laterite—can directly influence foundation depth and cost.',
      },
      {
        heading: '2. Define Your Functional Brief & Phasing',
        body: 'Write down how many bedrooms, living areas, auxiliary spaces, and parking bays you need now and in the future. Many property owners in Greater Accra build in planned phases—for instance, completing the structural shell before finishing.',
      },
      {
        heading: '3. Engage Qualified Technical Inputs Early',
        body: 'Coordinating architectural layouts, structural engineering, and quantity surveying before construction starts helps prevent costly mid-build alterations, mismatched beam placements, and unexpected material shortfalls.',
      },
    ],
    keyTakeaways: [
      'Verify site boundaries and soil conditions before finalizing foundation plans.',
      'Separate essential immediate spaces from optional future extensions.',
      'Align architectural, structural, and cost planning prior to mobilization.',
    ],
  },
  {
    id: 'understanding-architectural-drawings',
    category: 'Architectural Design',
    readTime: '4 min read',
    title: 'Understanding Architectural Drawings',
    summary:
      'Learn the difference between concept sketches, floor plans, elevations, sections, and working drawings used on site.',
    sections: [
      {
        heading: 'Floor Plans & Spatial Flow',
        body: 'Floor plans show a top-down slice of each level, illustrating wall positions, room dimensions, door swings, window openings, and furniture circulation. They help you test whether rooms feel natural to live or work in.',
      },
      {
        heading: 'Elevations, Sections & Details',
        body: 'Elevations display the exterior appearance from each compass side, while cross-sections cut vertically through the building to reveal ceiling heights, stair geometry, slab thickness, and roof slopes.',
      },
      {
        heading: 'Concept Visuals vs. Construction Drawings',
        body: 'A 3D concept image or inspiration layout helps visualize style and massing, whereas construction-ready drawings contain exact structural grids, dimension chains, and specifications required for permitting and site work.',
      },
    ],
    keyTakeaways: [
      'Review room dimensions alongside real furniture sizes on floor plans.',
      'Check cross-sections for ceiling heights, staircase headroom, and roof pitch.',
      'Always distinguish inspiration concepts from stamped working drawings.',
    ],
  },
  {
    id: 'factors-affecting-construction-costs',
    category: 'Cost & Budgeting',
    readTime: '5 min read',
    title: 'Factors Affecting Construction Costs in Ghana',
    summary:
      'Understand why two buildings of similar footprint can differ significantly in cost based on soil, design complexity, and finishes.',
    sections: [
      {
        heading: 'Substructure & Site Topography',
        body: 'Sloping plots, high water tables, or soft soils require deeper trenches, retaining walls, or heavier reinforcement, increasing foundation expenditure before the building even rises above ground level.',
      },
      {
        heading: 'Structural Complexity & Span Lengths',
        body: 'Large open spans, wide cantilevers, curved walls, and complex multi-level roofs require heavier steel reinforcement and more intricate formwork compared to compact, regular structural grids.',
      },
      {
        heading: 'Material Choices & Finishing Specifications',
        body: 'Roofing profiles, window glazing systems, sanitary ware, tiling, electrical fixtures, and custom carpentry account for a substantial share of total project spend and vary widely by specification tier.',
      },
    ],
    keyTakeaways: [
      'Ground conditions and plot slope strongly shape foundation cost.',
      'Simple, disciplined structural grids optimize concrete and steel efficiency.',
      'Finish selections should be matched realistically to your total budget.',
    ],
  },
  {
    id: 'choosing-right-building-design',
    category: 'Architectural Design',
    readTime: '4 min read',
    title: 'Choosing the Right Building Design for Your Plot',
    summary:
      'How plot orientation, tropical sun angles, breeze direction, setbacks, and family growth shape smart residential design.',
    sections: [
      {
        heading: 'Designing for Sun & Natural Ventilation',
        body: 'In Ghana’s warm tropical climate, orienting main living areas away from harsh western afternoon sun and aligning windows for cross-ventilation reduces indoor heat buildup and lowers cooling demand.',
      },
      {
        heading: 'Single-Storey vs. Two-Storey Massing',
        body: 'On standard urban plots, a two-storey footprint preserves garden, courtyard, and parking space, while a single-storey layout suits wider plots or households seeking step-free accessibility.',
      },
    ],
    keyTakeaways: [
      'Use roof overhangs, recessed balconies, or louvers to shade glazing.',
      'Preserve compound drainage and setback space around the perimeter.',
      'Design layouts that adapt gracefully as household needs evolve.',
    ],
  },
  {
    id: 'understanding-quantity-surveying',
    category: 'Cost & Budgeting',
    readTime: '4 min read',
    title: 'Understanding Quantity Surveying',
    summary:
      'What a Bill of Quantities does, how it supports fair contractor comparison, and why it protects against mid-project surprises.',
    sections: [
      {
        heading: 'What Is a Bill of Quantities (BoQ)?',
        body: 'A Bill of Quantities systematically measures materials, labour, and work items from technical drawings—from cubic metres of excavation and concrete to square metres of blockwork, plastering, and roofing.',
      },
      {
        heading: 'Why Measurement Matters Before Building',
        body: 'Having structured quantities lets property owners compare quotations fairly, plan staged cash flow, order materials in accurate batches, and track variations objectively if changes are requested during construction.',
      },
    ],
    keyTakeaways: [
      'A BoQ converts architectural and structural drawings into measurable quantities.',
      'Clear schedules help prevent over-ordering, wastage, and sudden budget gaps.',
      'Staged cost breakdowns support disciplined milestone payments.',
    ],
  },
  {
    id: 'planning-construction-living-abroad',
    category: 'Diaspora Guide',
    readTime: '5 min read',
    title: 'Planning Construction While Living Abroad',
    summary:
      'Practical principles for Ghanaians in the diaspora to organize communication, milestone verification, and phased funding responsibly.',
    sections: [
      {
        heading: 'Establish Clear Scope & Written Agreements',
        body: 'Remote building works best when expectations are documented clearly from the outset—defining drawings, specifications, milestone stages, and who holds decision authority locally.',
      },
      {
        heading: 'Tie Funding to Verified Physical Milestones',
        body: 'Structuring budgets around recognizable stages—such as substructure, ground-floor blockwork, first-floor slab, roofing, and finishes—makes it easier to align disbursements with visible progress.',
      },
      {
        heading: 'Prioritize Visual & Written Reporting',
        body: 'Consistent photo/video documentation, site check-ins, and written progress notes help bridge time-zone distances across the UK, US, Europe, Canada, and Ghana.',
      },
    ],
    keyTakeaways: [
      'Never rely solely on informal verbal arrangements for remote projects.',
      'Align disbursements with clearly defined physical construction stages.',
      'Agree on regular visual reporting and contact channels before starting.',
    ],
  },
  {
    id: 'main-stages-building-construction',
    category: 'Construction Stages',
    readTime: '6 min read',
    title: 'Main Stages of Building Construction',
    summary:
      'An overview of the physical sequence from site clearing and setting out through substructure, superstructure, roofing, MEP, and handover.',
    sections: [
      {
        heading: '1. Site Preparation, Setting Out & Substructure',
        body: 'Work begins with clearing, levelling, setting out building corners, trench excavation, foundation concrete and reinforcement, foundation blockwork, hardcore filling, and oversite concrete slab.',
      },
      {
        heading: '2. Superstructure, Lintels & Slabs',
        body: 'Columns, sandcrete block walls, window lintels, and suspended upper-floor slabs or ring beams form the structural skeleton of the building.',
      },
      {
        heading: '3. Roofing, First-Fix Services & Finishes',
        body: 'Once roof trusses and sheets are installed, electrical conduits and plumbing piping are chased and tested before plastering, screed flooring, ceiling installation, tiling, painting, and fixtures.',
      },
    ],
    keyTakeaways: [
      'Allow concrete elements proper curing time before loading or striking formwork.',
      'Pressure-test plumbing and verify electrical conduits prior to plastering.',
      'Keep finishes protected until final installation and inspection.',
    ],
  },
];

export interface FaqItem {
  id: string;
  category: 'Company & Enquiries' | 'Design & Drawings' | 'Costs & Quotations' | 'Diaspora Projects';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-location',
    category: 'Company & Enquiries',
    question: 'Where is Brain-bird Construction & Design Ltd. located?',
    answer:
      'Brain-bird Construction & Design Ltd. is based in Adenta, Accra, Ghana, with postal address Box AF2585, Adenta, Accra. You can reach the company by telephone or provisional WhatsApp on +233 24 985 8382.',
  },
  {
    id: 'faq-services',
    category: 'Company & Enquiries',
    question: 'What services are listed under the company profile?',
    answer:
      'According to the public business directory, Brain-bird Construction & Design Ltd. is listed under building construction, architectural services, civil engineering, and quantity surveying. Exact project scope and professional requirements are confirmed directly during consultation.',
  },
  {
    id: 'faq-illustrative-designs',
    category: 'Design & Drawings',
    question: 'Are the building designs shown in the gallery completed Brain-bird projects?',
    answer:
      'No. All architectural concepts, floor plan illustrations, and construction photographs currently shown in this demonstration are clearly labeled as illustrative inspiration and Ghanaian architectural context, not verified company projects, staff, or construction-ready drawings.',
  },
  {
    id: 'faq-no-drawings',
    category: 'Design & Drawings',
    question: 'Can I enquire if I do not have architectural drawings yet?',
    answer:
      'Yes. In the Request a Quotation form, you can indicate that you do not yet have drawings or only have rough sketches, and select Architectural design or General project consultation so your requirements can be discussed from the beginning.',
  },
  {
    id: 'faq-quotation-process',
    category: 'Costs & Quotations',
    question: 'How does the quotation enquiry process work?',
    answer:
      'Use the multi-step Request a Quotation page to share your property type, location, construction stage, drawings status, estimated budget in Ghana cedis, and timeline. The tool formats a structured summary you can review before continuing to WhatsApp.',
  },
  {
    id: 'faq-fixed-prices',
    category: 'Costs & Quotations',
    question: 'Why are fixed prices per square metre not published on the website?',
    answer:
      'Construction costs in Ghana depend heavily on plot soil conditions, foundation requirements, structural spans, material specifications, and site location. Rather than publishing misleading flat estimates, quotations are discussed based on your actual project brief and drawings.',
  },
  {
    id: 'faq-diaspora',
    category: 'Diaspora Projects',
    question: 'Can Ghanaians living abroad initiate a building enquiry?',
    answer:
      'Yes. The Diaspora Enquiries page provides a dedicated project enquiry channel for Ghanaians living overseas to outline their country of residence, Ghana plot location, target budget, and preferred start date to begin planning discussions.',
  },
  {
    id: 'faq-demo-mode',
    category: 'Company & Enquiries',
    question: 'What does demonstration mode mean on the enquiry forms?',
    answer:
      'This website is currently a personalized client demonstration developed by NexaFlow Technologies. In demonstration mode, submitting a form generates a complete preview of your formatted enquiry message without automatically transmitting personal data or contacting the company.',
  },
];
