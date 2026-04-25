import { apiGateway } from '../api-gateway.service';

/**
 * Enterprise Session Service
 * Manages persistent user sessions and historical execution data.
 */
export class SessionService {
  private readonly endpoints = {
    list: '/sessions',
    byId: (id: string) => `/sessions/${id}`,
    search: '/sessions/search',
  };

  /**
   * List recent execution sessions
   */
  async listSessions(limit = 10, offset = 0): Promise<any[]> {
    try {
      const response = await apiGateway.get<any>(this.endpoints.list, {
        params: { limit, offset }
      });
      return response.data.sessions || [];
    } catch (error: any) {
      throw new Error('Could not retrieve execution history');
    }
  }

  /**
   * Retrieve a specific session by ID
   */
  async getSessionById(sessionId: string): Promise<any> {
    try {
      const response = await apiGateway.get<any>(this.endpoints.byId(sessionId));
      return response.data;
    } catch (error: any) {
      throw new Error(`Session ${sessionId} not found`);
    }
  }

  /**
   * Search for engineering tasks in history
   */
  async searchSessions(query: string): Promise<any[]> {
    try {
      const response = await apiGateway.get<any>(this.endpoints.search, {
        params: { query }
      });
      return response.data.results || [];
    } catch (error: any) {
      throw new Error('Search failed');
    }
  }
}

export const sessionService = new SessionService();
