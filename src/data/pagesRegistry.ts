import { PageData } from '../types';
import { rankingsPages } from './rankingsPages';
import { toolsPages } from './toolsPages';
import { servicesPages } from './servicesPages';
import { guidesAndBlogPages } from './guidesAndBlogPages';
import { companyAndCategoriesPages } from './companyAndCategoriesPages';
import { legalPages } from './legalPages';
import { ALL_TOOL_DETAILS, getToolByPath, getToolBySlug, ToolRegistryItem } from './toolDetails';

export function convertToolToPageData(tool: ToolRegistryItem): PageData {
  return {
    slug: tool.path,
    canonicalUrl: tool.canonicalUrl,
    title: tool.seoTitle,
    metaDescription: tool.metaDescription,
    badge: tool.badge || 'SEO Utility',
    category: 'tools',
    headline: tool.h1,
    subtitle: tool.intro,
    intro: tool.intro,
    sections: tool.technicalExplanation ? [
      {
        title: tool.technicalExplanation.heading,
        content: tool.technicalExplanation.body,
        bullets: tool.technicalExplanation.points
      }
    ] : [],
    faqs: tool.faqs,
    toolDetailId: tool.id
  };
}

// Convert all tool detail items into page data entries for the master catalog
const generatedToolPages: PageData[] = ALL_TOOL_DETAILS.map(convertToolToPageData);

export const allPages: PageData[] = [
  ...rankingsPages,
  ...toolsPages,
  ...generatedToolPages,
  ...servicesPages,
  ...guidesAndBlogPages,
  ...companyAndCategoriesPages,
  ...legalPages,
];

import { normalizePath } from '../utils/pathUtils';
export { normalizePath };

// Dedicated featured image lookup for the 4 official blog posts
const BLOG_FEATURED_IMAGE_MAP: Record<string, { image: string; alt: string }> = {
  '/best-erp-software-in-bangladesh/': {
    image: '/images/featured-erp-software-bangladesh.svg',
    alt: '10 Best ERP Software in Bangladesh (2026)'
  },
  '/10-best-erp-software-in-bangladesh/': {
    image: '/images/featured-erp-software-bangladesh.svg',
    alt: '10 Best ERP Software in Bangladesh (2026)'
  },
  '/best-pos-software-in-bangladesh/': {
    image: '/images/featured-pos-software-bangladesh.svg',
    alt: '10 Best POS Software in Bangladesh (2026)'
  },
  '/10-best-pos-software-in-bangladesh/': {
    image: '/images/featured-pos-software-bangladesh.svg',
    alt: '10 Best POS Software in Bangladesh (2026)'
  },
  '/best-hr-software-in-bangladesh/': {
    image: '/images/featured-hr-software-bangladesh.svg',
    alt: '10 Best HR Software in Bangladesh (2026)'
  },
  '/10-best-hr-software-in-bangladesh/': {
    image: '/images/featured-hr-software-bangladesh.svg',
    alt: '10 Best HR Software in Bangladesh (2026)'
  },
  '/best-pharmacy-management-software-in-bangladesh/': {
    image: '/images/featured-pharmacy-management-software-bangladesh.svg',
    alt: '10 Best Pharmacy Management Software in Bangladesh (2026)'
  },
  '/10-best-pharmacy-management-software-in-bangladesh/': {
    image: '/images/featured-pharmacy-management-software-bangladesh.svg',
    alt: '10 Best Pharmacy Management Software in Bangladesh (2026)'
  },
  '/best-hospital-management-software-in-bangladesh/': {
    image: '/images/featured-hospital-management-software-bangladesh.svg',
    alt: '10 Best Hospital Management Software in Bangladesh (2026)'
  },
  '/10-best-hospital-management-software-in-bangladesh/': {
    image: '/images/featured-hospital-management-software-bangladesh.svg',
    alt: '10 Best Hospital Management Software in Bangladesh (2026)'
  },
  '/best-school-management-software-in-bangladesh/': {
    image: '/images/featured-school-management-software-bangladesh.svg',
    alt: '10 Best School Management Software in Bangladesh (2026)'
  },
  '/10-best-school-management-software-in-bangladesh/': {
    image: '/images/featured-school-management-software-bangladesh.svg',
    alt: '10 Best School Management Software in Bangladesh (2026)'
  },
  '/best-inventory-management-software-in-bangladesh/': {
    image: '/images/featured-inventory-management-software-bangladesh.svg',
    alt: '10 Best Inventory Management Software in Bangladesh (2026)'
  },
  '/10-best-inventory-management-software-in-bangladesh/': {
    image: '/images/featured-inventory-management-software-bangladesh.svg',
    alt: '10 Best Inventory Management Software in Bangladesh (2026)'
  },
  '/best-hotel-management-software-in-bangladesh/': {
    image: '/images/featured-hotel-management-software-bangladesh.svg',
    alt: '10 Best Hotel Management Software in Bangladesh (2026)'
  },
  '/10-best-hotel-management-software-in-bangladesh/': {
    image: '/images/featured-hotel-management-software-bangladesh.svg',
    alt: '10 Best Hotel Management Software in Bangladesh (2026)'
  },
  '/best-digital-marketing-agencies-in-bangladesh/': {
    image: '/images/featured-digital-marketing-agencies-bangladesh.svg',
    alt: 'Best Digital Marketing Agencies in Bangladesh: How to Choose the Right Agency'
  },
  '/best-advertising-agencies-in-bangladesh/': {
    image: '/images/featured-advertising-agencies-bangladesh.svg',
    alt: 'Best Advertising Agencies in Bangladesh: How to Choose the Right Advertising Partner'
  },
  '/multinational-companies-in-bangladesh/': {
    image: '/images/featured-multinational-companies-bangladesh.svg',
    alt: 'Multinational Companies in Bangladesh: Top MNCs, Industries, Jobs and Career Guide'
  },
  '/best-website-design-companies-in-bangladesh/': {
    image: '/images/featured-web-design-companies-bangladesh.svg',
    alt: 'Best Website Design Companies in Bangladesh: How to Choose the Right Web Design & Development Partner'
  },
  '/best-software-companies-in-bangladesh/': {
    image: '/images/featured-software-companies-bangladesh.svg',
    alt: 'Best Software Companies in Bangladesh: Top Software Development Companies to Know in 2026'
  },
  '/tarique-rahman/': {
    image: '/images/featured-tarique-rahman.svg',
    alt: 'Tarique Rahman Prime Minister of Bangladesh and BNP Chairman'
  },
  '/seo-for-static-websites/': {
    image: '/images/featured-static-website-seo.svg',
    alt: 'SEO for Static Websites: How to Optimize a Static Site for Search'
  },
  '/seo-for-single-page-applications/': {
    image: '/images/featured-spa-seo-guide.svg',
    alt: 'SEO for Single Page Applications: How to Optimize SPAs for Google'
  },
  '/what-is-a-single-page-application/': {
    image: '/images/featured-single-page-application-guide.svg',
    alt: 'What Is a Single Page Application (SPA)? Complete Guide to SPA Apps, JavaScript, Architecture, SEO & Examples'
  },
  '/what-is-a-single-page-application-spa/': {
    image: '/images/featured-single-page-application-guide.svg',
    alt: 'What Is a Single Page Application (SPA)? Complete Guide to SPA Apps, JavaScript, Architecture, SEO & Examples'
  },
  '/best-8-seo-experts-in-sylhet/': {
    image: '/images/featured-sylhet-seo-experts.svg',
    alt: 'Best 8 SEO Experts in Sylhet, Bangladesh - Local Search & Technical Authority'
  },
  '/top-10-seo-agencies-in-bangladesh/': {
    image: '/images/featured-top-10-seo-agencies-bangladesh.svg',
    alt: 'Top 10 SEO Agencies in Bangladesh - Enterprise Growth & Technical Scale'
  },
  '/20-best-seo-experts-in-bangladesh/': {
    image: '/images/featured-20-best-seo-experts-bangladesh.svg',
    alt: '20 Best SEO Experts in Bangladesh - Practitioner Profiles & Audit Depth'
  },
  '/how-to-create-perfect-meta-titles-a-step-by-step-guide-for-seo/': {
    image: '/images/featured-meta-titles-guide.svg',
    alt: 'How to Create Perfect Meta Titles for SEO - SERP Width & CTR Blueprint'
  },
  '/best-web-hosting-in-bangladesh/': {
    image: '/images/featured-web-hosting-bangladesh.svg',
    alt: 'Best Web Hosting in Bangladesh (November 2026 Comparison) - BDIX, NVMe, and Cloud Providers'
  },
  '/best-ecommerce-websites-in-bangladesh/': {
    image: '/images/featured-ecommerce-websites-bangladesh.svg',
    alt: 'Best Ecommerce Websites in Bangladesh - Marketplaces, Groceries, Tech, Books & Brand Stores'
  },
  '/best-isp-in-bangladesh/': {
    image: '/images/featured-isp-bangladesh.svg',
    alt: 'Best ISP in Bangladesh - Fiber Broadband Plans, BDIX Routing & Coverage Comparison'
  },
  '/best-business-ideas-in-bangladesh/': {
    image: '/images/featured-business-ideas-bangladesh.svg',
    alt: 'Best Business Ideas in Bangladesh - 18 Practical Models, Capital Tiers & Registration Basics'
  },
  '/best-digital-marketing-courses-in-bangladesh/': {
    image: '/images/featured-digital-marketing-courses-bangladesh.svg',
    alt: 'Best Digital Marketing Courses in Bangladesh - Classroom, Live Bangla Cohorts & Free Certifications'
  },
  '/best-accounting-software-in-bangladesh/': {
    image: '/images/featured-accounting-software-bangladesh.svg',
    alt: 'Best Accounting Software in Bangladesh - Mobile Khata Apps, Desktop Ledgers & Cloud Suites'
  },
  '/company-registration-in-bangladesh/': {
    image: '/images/featured-company-registration-bangladesh.svg',
    alt: 'Company Registration in Bangladesh - RJSC Name Search, Formation Steps & Corporate Law Guide'
  },
  '/fmcg-companies-in-bangladesh/': {
    image: '/images/featured-fmcg-companies-bangladesh.svg',
    alt: 'FMCG Companies in Bangladesh - Domestic Conglomerates & Multinational Consumer Brands'
  },
  '/highest-paying-companies-in-bangladesh/': {
    image: '/images/featured-highest-paying-companies-bangladesh.svg',
    alt: 'Highest Paying Companies in Bangladesh - Compensation Tiers & Top Employer Sectors'
  },
  '/bizcope-seo-company-in-bangladesh/': {
    image: '/images/featured-bizcope-seo-company-bangladesh.svg',
    alt: 'Bizcope SEO Company in Bangladesh - Verified Background & Agency Evaluation'
  },
  '/local-seo-company-in-bangladesh/': {
    image: '/images/featured-local-seo-company-bangladesh.svg',
    alt: 'Local SEO Company in Bangladesh - Google Maps 3-Pack, GBP Verification & Agency Guide'
  },
  '/event-management-companies-in-bangladesh/': {
    image: '/images/featured-event-management-companies-bangladesh.svg',
    alt: 'Event Management Companies in Bangladesh - Corporate Conferences, Exhibitions & BTL Activations'
  },
  '/freight-forwarding-and-shipping-companies-bangladesh/': {
    image: '/images/featured-freight-forwarding-shipping-bangladesh.svg',
    alt: 'Freight Forwarding and Shipping Companies in Bangladesh - Chattogram Port & Dhaka Air Cargo'
  },
  '/best-travel-agencies-in-bangladesh/': {
    image: '/images/featured-best-travel-agencies-bangladesh.svg',
    alt: 'Best Travel Agencies in Bangladesh - OTAs, Air Ticketing & ATAB TOAB Verification'
  },
  '/hajj-agencies-in-bangladesh/': {
    image: '/images/featured-hajj-agencies-bangladesh.svg',
    alt: 'Hajj Agencies in Bangladesh - Official MORA hajj.gov.bd & HAAB HL Number Verification'
  },
  '/pharmaceutical-companies-in-bangladesh/': {
    image: '/images/featured-pharmaceutical-companies-bangladesh.svg',
    alt: 'Pharmaceutical Companies in Bangladesh - Top 10 IQVIA Leaders & DGDA BAPI Sector Overview'
  },
  '/fda-approved-pharmaceutical-companies-in-bangladesh/': {
    image: '/images/featured-fda-approved-pharmaceutical-companies-bangladesh.svg',
    alt: 'FDA-Approved Pharmaceutical Companies in Bangladesh - EIR Inspection & ANDA Verification'
  },
  '/best-interior-design-companies-in-bangladesh/': {
    image: '/images/featured-best-interior-design-companies-bangladesh.svg',
    alt: 'Best Interior Design Companies in Bangladesh - Corporate Office & Residential Turnkey Guide'
  },
  '/real-estate-companies-in-bangladesh/': {
    image: '/images/featured-real-estate-companies-bangladesh.svg',
    alt: 'Real Estate Companies in Bangladesh - REHAB Developers & RAJUK ECPS DAP Compliance Guide'
  },
  '/top-recruitment-agencies-in-bangladesh/': {
    image: '/images/featured-top-recruitment-agencies-bangladesh.svg',
    alt: 'Top Recruitment Agencies in Bangladesh - Corporate Search vs BMET BAIRA Manpower Guide'
  },
  '/largest-companies-in-bangladesh/': {
    image: '/images/featured-largest-companies-bangladesh.svg',
    alt: 'Largest Companies in Bangladesh - DSE Market Cap Leaders vs Private Industrial Conglomerates'
  },
  '/garments-and-textile-companies-in-bangladesh/': {
    image: '/images/featured-garments-textile-companies-bangladesh.svg',
    alt: 'Garments, RMG and Textile Companies in Bangladesh - BGMEA Exporters, BTMA Mills & RSC Compliance'
  },
  '/garments-buying-houses-in-bangladesh/': {
    image: '/images/featured-garments-buying-houses-bangladesh.svg',
    alt: 'Garments Buying Houses in Bangladesh - BGBA & Department of Textiles Compliance Guide'
  },
  '/oil-gas-and-petroleum-companies-in-bangladesh/': {
    image: '/images/featured-oil-gas-petroleum-companies-bangladesh.svg',
    alt: 'Oil, Gas and Petroleum Companies in Bangladesh - Petrobangla, BPC & LPG Operators'
  },
  '/energy-and-power-companies-in-bangladesh/': {
    image: '/images/featured-energy-power-companies-bangladesh.svg',
    alt: 'Energy and Power Companies in Bangladesh - BPDB Grid, IPPs & SREDA Solar Directory'
  },
  '/jamuna-fertilizer-company-limited/': {
    image: '/images/featured-jamuna-fertilizer-company-limited.svg',
    alt: 'Jamuna Fertilizer Company Limited (JFCL) - Tarakandi Plant & BCIC Peer Directory'
  },
  '/construction-and-engineering-companies-in-bangladesh/': {
    image: '/images/featured-construction-engineering-companies-bangladesh.svg',
    alt: 'Construction and Engineering Companies in Bangladesh - Heavy Civil EPC & Piling Leaders'
  },
  '/cement-steel-and-paint-companies-in-bangladesh/': {
    image: '/images/featured-cement-steel-paint-companies-bangladesh.svg',
    alt: 'Cement, Steel and Paint Companies in Bangladesh - Industrial Material Leaders & QA Specs'
  },
  '/telecom-and-internet-infrastructure-companies-in-bangladesh/': {
    image: '/images/featured-telecom-internet-infrastructure-bangladesh.svg',
    alt: 'Telecom and Internet Infrastructure Companies in Bangladesh - MNOs, BSCPLC, NTTNs & Towercos'
  },
  '/electronics-and-home-appliance-companies-in-bangladesh/': {
    image: '/images/featured-electronics-home-appliance-companies-bangladesh.svg',
    alt: 'Electronics and Home Appliance Companies in Bangladesh - Walton Prices, Batteries, Cables & Lifts'
  },
  '/call-center-and-bpo-companies-in-bangladesh/': {
    image: '/images/featured-call-center-bpo-companies-bangladesh.svg',
    alt: 'Call Center and BPO Companies in Bangladesh - BACCO Voice CX, HIPAA & Image Outsourcing'
  },
  '/food-beverage-biscuit-and-ice-cream-companies-in-bangladesh/': {
    image: '/images/featured-food-beverage-biscuit-ice-cream-bangladesh.svg',
    alt: 'Food, Beverage, Biscuit and Ice Cream Companies in Bangladesh - Manufacturers vs Consumer Brands'
  },
  '/plastic-packaging-and-chemical-companies-in-bangladesh/': {
    image: '/images/featured-plastic-packaging-chemical-bangladesh.svg',
    alt: 'Plastic, Packaging and Chemical Companies in Bangladesh - RFL, Bengal, GHCL & Industrial Converters'
  },
  '/medical-device-and-hospital-equipment-companies-in-bangladesh/': {
    image: '/images/featured-medical-device-hospital-equipment-bangladesh.svg',
    alt: 'Medical Device and Hospital Equipment Companies in Bangladesh - DGDA Class A-D & OEM Importers'
  },
  '/ceramic-and-tiles-companies-in-bangladesh/': {
    image: '/images/featured-ceramic-tiles-companies-bangladesh.svg',
    alt: 'Ceramic and Tiles Companies in Bangladesh - RAK, Akij, DBL & Architectural Tile Specs'
  },
  '/furniture-companies-in-bangladesh/': {
    image: '/images/featured-furniture-companies-bangladesh.svg',
    alt: 'Furniture Companies in Bangladesh - Hatil, Otobi, Akhtar & Corporate Fit-Out Guide'
  },
  '/courier-and-parcel-delivery-companies-in-bangladesh/': {
    image: '/images/featured-courier-parcel-delivery-bangladesh.svg',
    alt: 'Courier and Parcel Delivery Companies in Bangladesh - Steadfast, Pathao, RedX & Sundarban Rates'
  },
  '/automobile-motorcycle-and-ev-assembly-companies-in-bangladesh/': {
    image: '/images/featured-automobile-motorcycle-ev-bangladesh.svg',
    alt: 'Automobile, Motorcycle and EV Assembly Companies in Bangladesh - CKD Plants & EV Roadmap'
  },
  '/shipbreaking-and-shipbuilding-companies-in-bangladesh/': {
    image: '/images/featured-shipbreaking-shipbuilding-bangladesh.svg',
    alt: 'Shipbreaking and Shipbuilding Companies in Bangladesh - Export Yards & IMO HKC Green Compliance'
  },
  '/leather-footwear-and-tannery-companies-in-bangladesh/': {
    image: '/images/featured-leather-footwear-tannery-bangladesh.svg',
    alt: 'Leather, Footwear and Tannery Companies in Bangladesh - Apex, Bata, LFMEAB & Savar CETP'
  },
  '/paper-tissue-and-pulp-companies-in-bangladesh/': {
    image: '/images/featured-paper-tissue-pulp-bangladesh.svg',
    alt: 'Paper, Tissue and Pulp Companies in Bangladesh - Bashundhara Paper, Meghna, Sonali & Hakkani'
  },
  '/ai-and-data-companies-in-bangladesh/': {
    image: '/images/featured-ai-data-companies-bangladesh.svg',
    alt: 'AI and Data Companies in Bangladesh - Bangla NLP, Computer Vision & Data Engineering'
  },
  '/mobile-app-development-companies-in-bangladesh/': {
    image: '/images/featured-mobile-app-development-bangladesh.svg',
    alt: 'Mobile App Development Companies in Bangladesh - iOS, Android, Flutter & React Native'
  },
  '/graphic-design-and-creative-production-companies-in-bangladesh/': {
    image: '/images/featured-graphic-design-creative-bangladesh.svg',
    alt: 'Graphic Design and Creative Production Companies in Bangladesh - Branding, CGI & Pre-Press'
  },
  '/security-guard-and-facility-management-companies-in-bangladesh/': {
    image: '/images/featured-security-guard-facility-bangladesh.svg',
    alt: 'Security Guard and Facility Management Companies in Bangladesh - BPSSPA & IFM Guide'
  },
  '/cctv-camera-and-surveillance-companies-in-bangladesh/': {
    image: '/images/featured-cctv-camera-surveillance-bangladesh.svg',
    alt: 'CCTV Camera and Surveillance Companies in Bangladesh - Authorized Distributors & IP Integrators'
  },
  '/student-visa-and-education-consultancy-agencies-in-bangladesh/': {
    image: '/images/featured-student-visa-consultancy-bangladesh.svg',
    alt: 'Student Visa and Education Consultancy Agencies in Bangladesh - British Council, IDP & VFS Global'
  },
  '/intercity-bus-and-transport-companies-in-bangladesh/': {
    image: '/images/featured-intercity-bus-transport-bangladesh.svg',
    alt: 'Intercity Bus and Transport Companies in Bangladesh - Fleet Operators & Ticketing Platforms'
  },
  '/cybersecurity-cloud-and-data-center-companies-in-bangladesh/': {
    image: '/images/featured-cybersecurity-cloud-datacenter-bangladesh.svg',
    alt: 'Cybersecurity, Cloud and Data Center Companies in Bangladesh - BDCCL, Felicity IDC & VAPT'
  },
  '/audit-accounting-and-chartered-advisory-firms-in-bangladesh/': {
    image: '/images/featured-audit-accounting-chartered-bangladesh.svg',
    alt: 'Audit, Accounting and Chartered Advisory Firms in Bangladesh - ICAB, FRC & DVC Guide'
  },
  '/cold-chain-logistics-and-warehouse-companies-in-bangladesh/': {
    image: '/images/featured-cold-chain-logistics-warehouse-bangladesh.svg',
    alt: 'Cold-Chain, Logistics and Warehouse Companies in Bangladesh - BICDA ICDs & Reefer 3PL'
  }
};

function enrichPageData(page: PageData): PageData {
  const norm = normalizePath(page.slug);
  const withSlash = norm.endsWith('/') ? norm : `${norm}/`;
  const blogMeta = BLOG_FEATURED_IMAGE_MAP[withSlash];

  if (blogMeta) {
    return {
      ...page,
      featuredImage: blogMeta.image,
      featuredImageAlt: blogMeta.alt,
    };
  }
  return page;
}

// Find a page by exact slug or normalized slug
export function getPageBySlug(slug: string): PageData | undefined {
  if (!slug) return undefined;
  
  // Clean query params or hash fragments if passed
  const cleanSlug = slug.split('?')[0].split('#')[0].trim();
  const norm = normalizePath(cleanSlug);
  const withSlash = norm.endsWith('/') ? norm : `${norm}/`;
  const withoutSlash = norm.endsWith('/') ? norm.slice(0, -1) : norm;

  // Variants to check
  const variants = [
    slug,
    cleanSlug,
    norm,
    withSlash,
    withoutSlash
  ];

  // If path starts with /tools/, also check the root-level version
  if (norm.startsWith('/tools/')) {
    const stripped = norm.replace(/^\/tools\//, '/');
    variants.push(stripped);
    variants.push(stripped.endsWith('/') ? stripped : `${stripped}/`);
    variants.push(stripped.endsWith('/') ? stripped.slice(0, -1) : stripped);
  } else {
    // If path is root-level, also check /tools/ version as alias
    const withTools = `/tools${norm.startsWith('/') ? norm : '/' + norm}`;
    variants.push(withTools);
    variants.push(withTools.endsWith('/') ? withTools : `${withTools}/`);
  }

  // Check known aliases
  if (
    withoutSlash === '/what-is-a-single-page-application-spa' ||
    withoutSlash === '/single-page-application' ||
    withoutSlash === '/spa'
  ) {
    variants.push('/what-is-a-single-page-application/');
    variants.push('/what-is-a-single-page-application');
  }

  if (
    withoutSlash === '/10-best-erp-software-in-bangladesh' ||
    withoutSlash === '/erp-software-in-bangladesh'
  ) {
    variants.push('/best-erp-software-in-bangladesh/');
    variants.push('/best-erp-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-pos-software-in-bangladesh' ||
    withoutSlash === '/pos-software-in-bangladesh'
  ) {
    variants.push('/best-pos-software-in-bangladesh/');
    variants.push('/best-pos-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-hr-software-in-bangladesh' ||
    withoutSlash === '/hr-software-in-bangladesh'
  ) {
    variants.push('/best-hr-software-in-bangladesh/');
    variants.push('/best-hr-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-pharmacy-management-software-in-bangladesh' ||
    withoutSlash === '/pharmacy-management-software-in-bangladesh'
  ) {
    variants.push('/best-pharmacy-management-software-in-bangladesh/');
    variants.push('/best-pharmacy-management-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-hospital-management-software-in-bangladesh' ||
    withoutSlash === '/hospital-management-software-in-bangladesh'
  ) {
    variants.push('/best-hospital-management-software-in-bangladesh/');
    variants.push('/best-hospital-management-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-hotel-management-software-in-bangladesh' ||
    withoutSlash === '/hotel-management-software-in-bangladesh'
  ) {
    variants.push('/best-hotel-management-software-in-bangladesh/');
    variants.push('/best-hotel-management-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-school-management-software-in-bangladesh' ||
    withoutSlash === '/school-management-software-in-bangladesh'
  ) {
    variants.push('/best-school-management-software-in-bangladesh/');
    variants.push('/best-school-management-software-in-bangladesh');
  }

  if (
    withoutSlash === '/10-best-inventory-management-software-in-bangladesh' ||
    withoutSlash === '/inventory-management-software-in-bangladesh'
  ) {
    variants.push('/best-inventory-management-software-in-bangladesh/');
    variants.push('/best-inventory-management-software-in-bangladesh');
  }

  // 1. Direct match across all registered pages
  const foundPage = allPages.find(p => variants.includes(p.slug));
  if (foundPage) {
    return enrichPageData(foundPage);
  }

  // 2. Check dedicated Tool Details registry
  for (const v of variants) {
    const tool = getToolByPath(v) || getToolBySlug(v);
    if (tool) {
      return convertToolToPageData(tool);
    }
  }

  return undefined;
}

// Get pages by category
export function getPagesByCategory(category: PageData['category']): PageData[] {
  return allPages.filter(p => p.category === category);
}

// Category display labels
export const categoryMeta: Record<PageData['category'], { label: string; count: number; description: string }> = {
  tools: {
    label: 'SEO Tools & Utilities',
    count: toolsPages.length,
    description: 'Free browser-based tools for snippet optimization, robots.txt, schema, and ROI forecasting.'
  },
  services: {
    label: 'SEO Services & Solutions',
    count: servicesPages.length,
    description: 'Technical audits, SaaS search acquisition, platform SEO, and local map dominance.'
  },
  rankings: {
    label: 'Industry Rankings & Lists',
    count: rankingsPages.length,
    description: 'Verified rankings of top SEO experts, consultants, and agencies.'
  },
  guides: {
    label: 'In-Depth Guides & Blog',
    count: guidesAndBlogPages.length,
    description: 'Tactical playbooks, algorithmic analyses, checklist audits, and strategic articles.'
  },
  'about-contact': {
    label: 'About & Inquiries',
    count: companyAndCategoriesPages.filter(p => p.category === 'about-contact').length,
    description: 'Direct contact channels, portfolio case studies, and consultation booking.'
  },
  categories: {
    label: 'Taxonomy Archives',
    count: companyAndCategoriesPages.filter(p => p.category === 'categories').length,
    description: 'Curated knowledge archives for learning SEO, agency trends, and practitioner profiles.'
  },
  legal: {
    label: 'Policies & Legal',
    count: legalPages.length,
    description: 'Privacy disclosures, terms of service, cookie handling, and tool data protections.'
  },
  downloads: {
    label: 'Downloads & Assets',
    count: companyAndCategoriesPages.filter(p => p.category === 'downloads').length,
    description: 'Verified enterprise performance case studies and PDF telemetry documents.'
  }
};
