import { apiGateway } from '../api-gateway.service';
import { LoginCredentials, LoginResponse, RegisterData, User } from './types';

/**
 * Enterprise Authentication Service
 * Communicates with the FastAPI Auth Microservice via the API Gateway.
 */
export class AuthService {
  private readonly endpoints = {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    me: '/auth/me',
    refresh: '/auth/refresh',
  };

  /**
   * Login user and return session data
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await apiGateway.post<LoginResponse>(
        this.endpoints.login,
        credentials
      );
      
      const { access_token, user } = response.data;
      
      // Store token securely in gateway/localStorage
      apiGateway.setToken(access_token);
      
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Authentication failed');
    }
  }

  /**
   * Register a new user
   */
  async register(data: RegisterData): Promise<User> {
    try {
      const response = await apiGateway.post<User>(
        this.endpoints.register,
        data
      );
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.detail || 'Registration failed');
    }
  }

  /**
   * Check current user status (Verify Session)
   */
  async me(): Promise<User> {
    try {
      const response = await apiGateway.get<User>(this.endpoints.me);
      return response.data;
    } catch (error: any) {
      throw new Error('Session invalid');
    }
  }

  /**
   * Terminate user session
   */
  async logout(): Promise<void> {
    try {
      await apiGateway.post(this.endpoints.logout);
    } finally {
      // Always clear local data
      apiGateway.clearAuth();
    }
  }

  /**
   * Check if user is locally authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('devagent_token');
  }
}

export const authService = new AuthService();
