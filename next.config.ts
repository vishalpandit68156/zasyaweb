import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      // ── Company pages (Section 10) ──────────────────────────────────
      { source: '/our-company/career',    destination: '/careers/', permanent: true },
      { source: '/our-company/career/',   destination: '/careers/', permanent: true },
      { source: '/apply-for-job',         destination: '/careers/', permanent: true },
      { source: '/apply-for-job/',        destination: '/careers/', permanent: true },
      { source: '/our-company/our-teams', destination: '/team/',    permanent: true },
      { source: '/our-company/our-teams/',destination: '/team/',    permanent: true },
      { source: '/our-company/our-story', destination: '/about/',   permanent: true },
      { source: '/our-company/our-story/',destination: '/about/',   permanent: true },

      // ── Contact (Section 11) ────────────────────────────────────────
      { source: '/contact-us',  destination: '/contact/', permanent: true },
      { source: '/contact-us/', destination: '/contact/', permanent: true },

      // ── Estimate (Section 18) ───────────────────────────────────────
      { source: '/estimate-project',  destination: '/estimate/', permanent: true },
      { source: '/estimate-project/', destination: '/estimate/', permanent: true },

      // ── Old industry pages (Section 17) ────────────────────────────
      { source: '/industry/ecommerce/',                destination: '/industries/ecommerce/',              permanent: true },
      { source: '/industry/ecommerce',                 destination: '/industries/ecommerce/',              permanent: true },
      { source: '/industry/logistics-transportation/', destination: '/industries/logistics/',              permanent: true },
      { source: '/industry/logistics-transportation',  destination: '/industries/logistics/',              permanent: true },
      { source: '/industry/call-centre-solutions/',    destination: '/solutions/crm-lead-automation/',     permanent: true },
      { source: '/industry/call-centre-solutions',     destination: '/solutions/crm-lead-automation/',     permanent: true },
      { source: '/industry/fintech/',                  destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industry/fintech',                   destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industry/edtech/',                   destination: '/industries/startups-growing-teams/', permanent: true },
      { source: '/industry/edtech',                    destination: '/industries/startups-growing-teams/', permanent: true },

      // ── WordPress category archives (Section 14) ───────────────────
      { source: '/resources/category/blog/app-development/',            destination: '/resources/blog/',          permanent: true },
      { source: '/resources/category/blog/business/',                   destination: '/resources/blog/',          permanent: true },
      { source: '/resources/category/blog/e-commerce/',                 destination: '/industries/ecommerce/',    permanent: true },
      { source: '/resources/category/blog/seo-and-digital-marketing/',  destination: '/services/technical-seo/', permanent: true },
      { source: '/resources/category/blog/ui-ux-design/',               destination: '/services/ui-ux-design/',  permanent: true },
      { source: '/resources/category/blog/web-design/',                 destination: '/services/web-development/', permanent: true },
      { source: '/resources/category/blog/website-development/',        destination: '/services/web-development/', permanent: true },

      // ── Old digital-journey service URLs (Section 15) ──────────────
      { source: '/services/digital-journey/application-facelift/',                   destination: '/solutions/application-modernization/',  permanent: true },
      { source: '/services/digital-journey/database-facelift/',                      destination: '/services/application-modernization/',   permanent: true },
      { source: '/services/digital-journey/ui-ux-facelift/',                         destination: '/services/ui-ux-design/',                permanent: true },
      { source: '/services/digital-journey/graphic-designing/',                      destination: '/services/graphic-design/',              permanent: true },
      { source: '/services/digital-journey/devops-automation/',                      destination: '/services/devops-cloud/',                permanent: true },
      { source: '/services/digital-journey/seo-implementation-and-enhancement/',    destination: '/services/technical-seo/',               permanent: true },
      { source: '/services/digital-journey/cloud-migration/',                        destination: '/services/cloud-devops-reliability/',    permanent: true },

      // ── Old application-development service URLs (Section 15) ──────
      { source: '/services/application-development/saas-applications/',              destination: '/solutions/mvp-to-platform/',           permanent: true },
      { source: '/services/application-development/generative-ai/',                 destination: '/services/ai-automation/',              permanent: true },
      { source: '/services/application-development/voip-sip-technologies/',         destination: '/solutions/crm-lead-automation/',       permanent: true },
      { source: '/services/application-development/mobile-application-development/',destination: '/services/mobile-app-development/',     permanent: true },
      { source: '/services/application-development/custom-plugin-development/',     destination: '/services/custom-software-development/', permanent: true },
    ];
  },
};

export default nextConfig;
