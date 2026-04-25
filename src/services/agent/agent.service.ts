import { apiGateway } from '../api-gateway.service';

/**
 * Enterprise Agent Service
 * Orchestrates AI engineering tasks via the Agent Microservice.
 */
export class AgentService {
  private readonly endpoints = {
    start: '/agent/conversations/start',
    execute: '/sdk/conversation/send-while-running',
    status: (id: string) => `/agent/conversations/${id}/status`,
    listWorkspaces: '/workspaces',
  };

  /**
   * Initialize a new autonomous engineering session
   */
  async startSession(projectId?: string): Promise<{ session_id: string; workspace_id: string }> {
    try {
      const response = await apiGateway.post<{ session_id: string; workspace_id: string }>(
        this.endpoints.start,
        { project_id: projectId }
      );
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Failed to initialize agent session');
    }
  }

  /**
   * Send a natural language instruction to the agent
   */
  async executeInstruction(workspaceId: string, instruction: string): Promise<any> {
    try {
      const response = await apiGateway.post(this.endpoints.execute, {
        workspace_id: workspaceId,
        instruction
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Agent execution failed');
    }
  }

  /**
   * Get all active environments for the user
   */
  async listWorkspaces(): Promise<any[]> {
    try {
      const response = await apiGateway.get<any>(this.endpoints.listWorkspaces);
      return response.data.workspaces || [];
    } catch (error: any) {
      throw new Error('Failed to retrieve workspaces');
    }
  }
}

export const agentService = new AgentService();
