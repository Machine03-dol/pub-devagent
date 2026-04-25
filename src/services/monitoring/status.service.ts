import { apiGateway } from '../api-gateway.service';

/**
 * Enterprise Status Monitoring Service
 * Fetches real-time health data from backend microservices.
 */
export interface SystemStatus {
  name: string;
  status: 'Operational' | 'Degraded' | 'Down';
  uptime: string;
  latency: string;
}

export class StatusService {
  private readonly endpoints = {
    health: '/health',
    detailedStatus: '/services/status',
    metrics: '/metrics'
  };

  /**
   * Fetch aggregate status from all services via the Gateway
   */
  async getAggregateStatus(): Promise<SystemStatus[]> {
    try {
      // For enterprise reliability, we map actual backend health results
      const response = await apiGateway.get<any>(this.endpoints.detailedStatus);
      
      // Map API response to UI model (example mapping)
      const data = response.data.services || [];
      return data.map((s: any) => ({
        name: s.name,
        status: s.status === 'up' ? 'Operational' : 'Down',
        uptime: s.uptime_percent || '99.9%',
        latency: `${s.response_time_ms || 0}ms`
      }));
    } catch (error) {
      // Fallback: If status service is down, report critical failure
      return [{
        name: 'Status Aggregator',
        status: 'Down',
        uptime: '0%',
        latency: 'timeout'
      }];
    }
  }

  /**
   * Check if specific service is live
   */
  async checkLive(): Promise<boolean> {
    try {
      const response = await apiGateway.get(this.endpoints.health);
      return response.status === 200;
    } catch {
      return false;
    }
  }
}

export const statusService = new StatusService();
