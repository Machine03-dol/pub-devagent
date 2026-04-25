import { apiGateway } from './api-gateway.service';

/**
 * Dynamic Content Types
 */
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon_name: string; // Dynamic icon reference
  color_hex?: string;
  order: number;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  is_popular: boolean;
  cta_text: string;
  cta_link: string;
  order: number;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  icon_name: string;
  order: number;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  is_button: boolean;
  order: number;
}

export interface FooterSection {
  id: string;
  title: string;
  links: { label: string; href: string }[];
  order: number;
}

export interface SiteConfig {
  logo_text: string;
  contact_email: string;
  social_links: { provider: string; url: string }[];
  copyright_text: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  cta_text: string;
  cta_link: string;
  announcement_text?: string;
  announcement_link?: string;
}

export interface PageMetadata {
  title: string;
  description: string;
  keywords: string[];
  og_image?: string;
}

/**
 * Site Content Service
 * Decouples frontend presentation from backend data.
 * All content is managed by the Admin via API.
 */
export class ContentService {
  private readonly endpoints = {
    hero: '/public/hero',
    features: '/public/features',
    pricing: '/public/pricing',
    howItWorks: '/public/how-it-works',
    navigation: '/public/navigation',
    footer: '/public/footer',
    siteConfig: '/public/config',
    metadata: (page: string) => `/public/metadata/${page}`,
  };

  /**
   * Fetch Hero section content
   */
  async getHero(): Promise<HeroContent | null> {
    try {
      const response = await apiGateway.get<HeroContent>(this.endpoints.hero);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch hero content:', error);
      return null;
    }
  }

  /**
   * Fetch SEO Metadata for a specific page
   */
  async getMetadata(page: string): Promise<PageMetadata | null> {
    try {
      const response = await apiGateway.get<PageMetadata>(this.endpoints.metadata(page));
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch metadata for ${page}:`, error);
      return null;
    }
  }

  /**
   * Fetch Navbar items
   */
  async getNavigation(): Promise<NavItem[]> {
    try {
      const response = await apiGateway.get<NavItem[]>(this.endpoints.navigation);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch navigation:', error);
      return [];
    }
  }

  /**
   * Fetch Footer sections
   */
  async getFooter(): Promise<FooterSection[]> {
    try {
      const response = await apiGateway.get<FooterSection[]>(this.endpoints.footer);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch footer:', error);
      return [];
    }
  }

  /**
   * Fetch Global Site Config
   */
  async getSiteConfig(): Promise<SiteConfig | null> {
    try {
      const response = await apiGateway.get<SiteConfig>(this.endpoints.siteConfig);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch site config:', error);
      return null;
    }
  }

  /**
   * Fetch all features dynamically
   */
  async getFeatures(): Promise<Feature[]> {
    try {
      const response = await apiGateway.get<Feature[]>(this.endpoints.features);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch features, using fallback data:', error);
      return []; // Admin should ensure backend is healthy
    }
  }

  /**
   * Fetch pricing tiers dynamically
   */
  async getPricing(): Promise<PricingTier[]> {
    try {
      const response = await apiGateway.get<PricingTier[]>(this.endpoints.pricing);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch pricing:', error);
      return [];
    }
  }

  /**
   * Fetch "How it Works" steps dynamically
   */
  async getSteps(): Promise<Step[]> {
    try {
      const response = await apiGateway.get<Step[]>(this.endpoints.howItWorks);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch steps:', error);
      return [];
    }
  }
}

export const contentService = new ContentService();
