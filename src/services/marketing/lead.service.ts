import { apiGateway } from '../api-gateway.service';

/**
 * Enterprise Lead Capture Service
 * Manages marketing inquiries, enterprise sales requests, and growth analytics.
 */
export interface LeadRequest {
  email: string;
  fullName: string;
  companyName?: string;
  teamSize?: string;
  useCase?: string;
  source?: string;
}

export class LeadCaptureService {
  private readonly endpoints = {
    capture: '/marketing/leads',
    demo: '/marketing/demo-request',
    newsletter: '/marketing/newsletter'
  };

  /**
   * Submit an enterprise sales request or demo inquiry
   */
  async submitEnterpriseInquiry(data: LeadRequest): Promise<boolean> {
    try {
      // In production, this would send to a CRM like HubSpot or Salesforce via our API
      const response = await apiGateway.post(this.endpoints.demo, data);
      return response.status === 200 || response.status === 201;
    } catch (error) {
      console.error('[LEAD_CAPTURE_ERROR]: Failed to submit enterprise inquiry', error);
      // We still want to return false so the UI can handle the error gracefully
      return false;
    }
  }

  /**
   * Subscribe user to the engineering newsletter
   */
  async subscribeNewsletter(email: string): Promise<boolean> {
    try {
      const response = await apiGateway.post(this.endpoints.newsletter, { email });
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }

  /**
   * Analytics: Track specific growth events
   */
  trackConversion(_eventName: string, _properties?: unknown) {
    // In production, integrate with PostHog or GA4
  }
}

export const leadCaptureService = new LeadCaptureService();
