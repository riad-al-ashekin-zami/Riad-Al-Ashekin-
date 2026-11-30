import { PageData } from '../types';
import { rankingsPages } from './rankingsPages';
import { guidesAndBlogPages } from './guidesAndBlogPages';
import { normalizePath } from './pagesRegistry';

/**
 * Featured custom cover images mapped to specific canonical slugs
 */
export const BLOG_FEATURED_IMAGES: Record<string, string> = {
  '/best-erp-software-in-bangladesh/': '/images/featured-erp-software-bangladesh.svg',
  '/10-best-erp-software-in-bangladesh/': '/images/featured-erp-software-bangladesh.svg',
  '/best-pos-software-in-bangladesh/': '/images/featured-pos-software-bangladesh.svg',
  '/10-best-pos-software-in-bangladesh/': '/images/featured-pos-software-bangladesh.svg',
  '/best-hr-software-in-bangladesh/': '/images/featured-hr-software-bangladesh.svg',
  '/10-best-hr-software-in-bangladesh/': '/images/featured-hr-software-bangladesh.svg',
  '/best-pharmacy-management-software-in-bangladesh/': '/images/featured-pharmacy-management-software-bangladesh.svg',
  '/10-best-pharmacy-management-software-in-bangladesh/': '/images/featured-pharmacy-management-software-bangladesh.svg',
  '/best-hospital-management-software-in-bangladesh/': '/images/featured-hospital-management-software-bangladesh.svg',
  '/10-best-hospital-management-software-in-bangladesh/': '/images/featured-hospital-management-software-bangladesh.svg',
  '/best-school-management-software-in-bangladesh/': '/images/featured-school-management-software-bangladesh.svg',
  '/10-best-school-management-software-in-bangladesh/': '/images/featured-school-management-software-bangladesh.svg',
  '/best-inventory-management-software-in-bangladesh/': '/images/featured-inventory-management-software-bangladesh.svg',
  '/10-best-inventory-management-software-in-bangladesh/': '/images/featured-inventory-management-software-bangladesh.svg',
  '/best-hotel-management-software-in-bangladesh/': '/images/featured-hotel-management-software-bangladesh.svg',
  '/10-best-hotel-management-software-in-bangladesh/': '/images/featured-hotel-management-software-bangladesh.svg',
  '/best-digital-marketing-agencies-in-bangladesh/': '/images/featured-digital-marketing-agencies-bangladesh.svg',
  '/best-advertising-agencies-in-bangladesh/': '/images/featured-advertising-agencies-bangladesh.svg',
  '/multinational-companies-in-bangladesh/': '/images/featured-multinational-companies-bangladesh.svg',
  '/best-website-design-companies-in-bangladesh/': '/images/featured-web-design-companies-bangladesh.svg',
  '/best-software-companies-in-bangladesh/': '/images/featured-software-companies-bangladesh.svg',
  '/tarique-rahman/': '/images/featured-tarique-rahman.svg',
  '/seo-for-static-websites/': '/images/featured-static-website-seo.svg',
  '/seo-for-single-page-applications/': '/images/featured-spa-seo-guide.svg',
  '/what-is-a-single-page-application/': '/images/featured-single-page-application-guide.svg',
  '/what-is-a-single-page-application-spa/': '/images/featured-single-page-application-guide.svg',
  '/single-page-application/': '/images/featured-single-page-application-guide.svg',
  '/best-8-seo-experts-in-sylhet/': '/images/featured-sylhet-seo-experts.svg',
  '/top-10-seo-agencies-in-bangladesh/': '/images/featured-top-10-seo-agencies-bangladesh.svg',
  '/20-best-seo-experts-in-bangladesh/': '/images/featured-20-best-seo-experts-bangladesh.svg',
  '/how-to-create-perfect-meta-titles-a-step-by-step-guide-for-seo/': '/images/featured-meta-titles-guide.svg',
  '/top-10-saas-development-companies-usa/': '/images/saas-architecture-cover.svg',
  '/best-web-hosting-in-bangladesh/': '/images/featured-web-hosting-bangladesh.svg',
  '/best-ecommerce-websites-in-bangladesh/': '/images/featured-ecommerce-websites-bangladesh.svg',
  '/best-isp-in-bangladesh/': '/images/featured-isp-bangladesh.svg',
  '/best-business-ideas-in-bangladesh/': '/images/featured-business-ideas-bangladesh.svg',
  '/best-digital-marketing-courses-in-bangladesh/': '/images/featured-digital-marketing-courses-bangladesh.svg',
  '/best-accounting-software-in-bangladesh/': '/images/featured-accounting-software-bangladesh.svg',
  '/company-registration-in-bangladesh/': '/images/featured-company-registration-bangladesh.svg',
  '/fmcg-companies-in-bangladesh/': '/images/featured-fmcg-companies-bangladesh.svg',
  '/highest-paying-companies-in-bangladesh/': '/images/featured-highest-paying-companies-bangladesh.svg',
  '/bizcope-seo-company-in-bangladesh/': '/images/featured-bizcope-seo-company-bangladesh.svg',
  '/local-seo-company-in-bangladesh/': '/images/featured-local-seo-company-bangladesh.svg',
  '/event-management-companies-in-bangladesh/': '/images/featured-event-management-companies-bangladesh.svg',
  '/freight-forwarding-and-shipping-companies-bangladesh/': '/images/featured-freight-forwarding-shipping-bangladesh.svg',
  '/best-travel-agencies-in-bangladesh/': '/images/featured-best-travel-agencies-bangladesh.svg',
  '/hajj-agencies-in-bangladesh/': '/images/featured-hajj-agencies-bangladesh.svg',
  '/pharmaceutical-companies-in-bangladesh/': '/images/featured-pharmaceutical-companies-bangladesh.svg',
  '/fda-approved-pharmaceutical-companies-in-bangladesh/': '/images/featured-fda-approved-pharmaceutical-companies-bangladesh.svg',
  '/best-interior-design-companies-in-bangladesh/': '/images/featured-best-interior-design-companies-bangladesh.svg',
  '/real-estate-companies-in-bangladesh/': '/images/featured-real-estate-companies-bangladesh.svg',
  '/top-recruitment-agencies-in-bangladesh/': '/images/featured-top-recruitment-agencies-bangladesh.svg',
  '/largest-companies-in-bangladesh/': '/images/featured-largest-companies-bangladesh.svg',
  '/garments-and-textile-companies-in-bangladesh/': '/images/featured-garments-textile-companies-bangladesh.svg',
  '/garments-buying-houses-in-bangladesh/': '/images/featured-garments-buying-houses-bangladesh.svg',
  '/oil-gas-and-petroleum-companies-in-bangladesh/': '/images/featured-oil-gas-petroleum-companies-bangladesh.svg',
  '/energy-and-power-companies-in-bangladesh/': '/images/featured-energy-power-companies-bangladesh.svg',
  '/jamuna-fertilizer-company-limited/': '/images/featured-jamuna-fertilizer-company-limited.svg',
  '/construction-and-engineering-companies-in-bangladesh/': '/images/featured-construction-engineering-companies-bangladesh.svg',
  '/cement-steel-and-paint-companies-in-bangladesh/': '/images/featured-cement-steel-paint-companies-bangladesh.svg',
  '/telecom-and-internet-infrastructure-companies-in-bangladesh/': '/images/featured-telecom-internet-infrastructure-bangladesh.svg',
  '/electronics-and-home-appliance-companies-in-bangladesh/': '/images/featured-electronics-home-appliance-companies-bangladesh.svg',
  '/call-center-and-bpo-companies-in-bangladesh/': '/images/featured-call-center-bpo-companies-bangladesh.svg',
  '/food-beverage-biscuit-and-ice-cream-companies-in-bangladesh/': '/images/featured-food-beverage-biscuit-ice-cream-bangladesh.svg',
  '/plastic-packaging-and-chemical-companies-in-bangladesh/': '/images/featured-plastic-packaging-chemical-bangladesh.svg',
  '/medical-device-and-hospital-equipment-companies-in-bangladesh/': '/images/featured-medical-device-hospital-equipment-bangladesh.svg',
  '/ceramic-and-tiles-companies-in-bangladesh/': '/images/featured-ceramic-tiles-companies-bangladesh.svg',
  '/furniture-companies-in-bangladesh/': '/images/featured-furniture-companies-bangladesh.svg',
  '/courier-and-parcel-delivery-companies-in-bangladesh/': '/images/featured-courier-parcel-delivery-bangladesh.svg',
  '/automobile-motorcycle-and-ev-assembly-companies-in-bangladesh/': '/images/featured-automobile-motorcycle-ev-bangladesh.svg',
  '/shipbreaking-and-shipbuilding-companies-in-bangladesh/': '/images/featured-shipbreaking-shipbuilding-bangladesh.svg',
  '/leather-footwear-and-tannery-companies-in-bangladesh/': '/images/featured-leather-footwear-tannery-bangladesh.svg',
  '/paper-tissue-and-pulp-companies-in-bangladesh/': '/images/featured-paper-tissue-pulp-bangladesh.svg',
  '/ai-and-data-companies-in-bangladesh/': '/images/featured-ai-data-companies-bangladesh.svg',
  '/mobile-app-development-companies-in-bangladesh/': '/images/featured-mobile-app-development-bangladesh.svg',
  '/graphic-design-and-creative-production-companies-in-bangladesh/': '/images/featured-graphic-design-creative-bangladesh.svg',
  '/security-guard-and-facility-management-companies-in-bangladesh/': '/images/featured-security-guard-facility-bangladesh.svg',
  '/cctv-camera-and-surveillance-companies-in-bangladesh/': '/images/featured-cctv-camera-surveillance-bangladesh.svg',
  '/student-visa-and-education-consultancy-agencies-in-bangladesh/': '/images/featured-student-visa-consultancy-bangladesh.svg',
  '/intercity-bus-and-transport-companies-in-bangladesh/': '/images/featured-intercity-bus-transport-bangladesh.svg',
  '/cybersecurity-cloud-and-data-center-companies-in-bangladesh/': '/images/featured-cybersecurity-cloud-datacenter-bangladesh.svg',
  '/audit-accounting-and-chartered-advisory-firms-in-bangladesh/': '/images/featured-audit-accounting-chartered-bangladesh.svg',
  '/cold-chain-logistics-and-warehouse-companies-in-bangladesh/': '/images/featured-cold-chain-logistics-warehouse-bangladesh.svg'
};

/**
 * Initial core flagship slugs
 */
export const OFFICIAL_BLOG_SLUGS = [
  '/best-erp-software-in-bangladesh/',
  '/best-pos-software-in-bangladesh/',
  '/best-hr-software-in-bangladesh/',
  '/best-pharmacy-management-software-in-bangladesh/',
  '/best-hospital-management-software-in-bangladesh/',
  '/best-school-management-software-in-bangladesh/',
  '/best-inventory-management-software-in-bangladesh/',
  '/best-hotel-management-software-in-bangladesh/',
  '/best-digital-marketing-agencies-in-bangladesh/',
  '/best-advertising-agencies-in-bangladesh/',
  '/multinational-companies-in-bangladesh/',
  '/best-website-design-companies-in-bangladesh/',
  '/best-software-companies-in-bangladesh/',
  '/tarique-rahman/',
  '/seo-for-static-websites/',
  '/seo-for-single-page-applications/',
  '/what-is-a-single-page-application/',
  '/best-8-seo-experts-in-sylhet/',
  '/top-10-seo-agencies-in-bangladesh/',
  '/20-best-seo-experts-in-bangladesh/',
  '/how-to-create-perfect-meta-titles-a-step-by-step-guide-for-seo/',
  '/top-10-saas-development-companies-usa/',
  '/ultimate-guide-robots-txt/',
  '/an-in-depth-analysis-of-search-engine-optimization/',
  '/roi-of-seo-how-to-measure-calculate-maximize-seo-roi/',
  '/seo-checklist/',
  '/best-seo-experts-in-sri-lanka/'
] as const;

export type OfficialBlogSlug = typeof OFFICIAL_BLOG_SLUGS[number] | string;

/**
 * Returns ALL blog posts, editorial essays, and in-depth rankings dynamically.
 * Automatically picks up this article, all existing articles, and any future articles added to the system.
 */
export function getAllBlogPosts(): PageData[] {
  const allCandidates = [...rankingsPages, ...guidesAndBlogPages];
  const seenSlugs = new Set<string>();
  const posts: PageData[] = [];

  for (const page of allCandidates) {
    const norm = normalizePath(page.slug);
    const withSlash = norm.endsWith('/') ? norm : `${norm}/`;

    // Skip the /blog/ index itself
    if (withSlash === '/blog/') continue;

    if (seenSlugs.has(withSlash)) continue;
    seenSlugs.add(withSlash);

    const featuredImage = BLOG_FEATURED_IMAGES[withSlash] || page.featuredImage;

    posts.push({
      ...page,
      featuredImage: featuredImage || page.featuredImage,
      category: page.category || 'guides'
    });
  }

  return posts;
}

/**
 * Alias for backward compatibility with existing components
 */
export function getOfficialBlogPosts(): PageData[] {
  return getAllBlogPosts();
}

/**
 * Checks if a given slug is a blog post / editorial guide.
 * Automatically returns true for any article in guidesAndBlogPages or rankingsPages,
 * or any page with markdown content, ensuring dynamic routing to BlogPostLayout.
 */
export function isBlogPost(slug: string): boolean {
  if (!slug) return false;
  const norm = normalizePath(slug);
  const withSlash = norm.endsWith('/') ? norm : `${norm}/`;

  // /blog/ is the directory hub itself, not an article
  if (withSlash === '/blog/') return false;

  const allPosts = getAllBlogPosts();
  return allPosts.some(p => {
    const pNorm = normalizePath(p.slug);
    const pWithSlash = pNorm.endsWith('/') ? pNorm : `${pNorm}/`;
    return pWithSlash === withSlash;
  });
}

/**
 * Helper to get related blog posts excluding the currently viewed slug
 */
export function getRelatedBlogPosts(currentSlug: string): PageData[] {
  const normCurrent = normalizePath(currentSlug);
  const withSlash = normCurrent.endsWith('/') ? normCurrent : `${normCurrent}/`;
  const allPosts = getAllBlogPosts();
  return allPosts.filter(p => {
    const pNorm = normalizePath(p.slug);
    const pWithSlash = pNorm.endsWith('/') ? pNorm : `${pNorm}/`;
    return pWithSlash !== withSlash;
  });
}
