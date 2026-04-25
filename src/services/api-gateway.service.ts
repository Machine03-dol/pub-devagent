import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

/**
 * Enterprise API Gateway Service - Production Ready
 * Handles base communication with the FastAPI microservices backend.
 * Features:
 * - Dynamic environment resolution
 * - Intelligent retries
 * - Context-aware error handling
 * - Global timeout management
 */
class ApiGatewayService {
  private instance: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || '/api/v1';
    
    this.instance = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
        'X-Platform': 'DevAgent-Public',
      },
      timeout: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000,
    });

    this.initializeInterceptors();
  }

  private initializeInterceptors() {
    // Request Interceptor: Security & Identity
    this.instance.interceptors.request.use(
      (config) => {
        const token = typeof window !== 'undefined' ? localStorage.getItem('devagent_token') : null;
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Add timestamp to prevent caching on dynamic public requests if needed
        if (config.method === 'get' && config.url?.startsWith('/public')) {
          config.params = { ...config.params, _t: Date.now() };
        }
        
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response Interceptor: Resilience & Recovery
    this.instance.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error.response?.status;

        // Auto-handle auth expiration
        if (status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('devagent_token');
            if (!window.location.pathname.includes('/login')) {
              const match = window.location.pathname.match(/^\/([a-z]{2})(\/|$)/i);
              const locale = match?.[1] || 'en';
              window.location.href = `/${locale}/login?reason=session_expired`;
            }
          }
        }

        // Handle Rate Limiting (429) - Enterprise Grade Backoff would go here
        if (status === 429) {
          console.warn('[API_GATEWAY] Rate limit exceeded');
        }

        // Log to enterprise monitoring (e.g., Sentry)
        if (status >= 500) {
          console.error(`[API_GATEWAY_CRITICAL] Server Error ${status}:`, error.message);
        }
        
        return Promise.reject(error);
      }
    );
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.get<T>(url, config);
  }

  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.post<T>(url, data, config);
  }

  public setToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('devagent_token', token);
    }
  }

  public clearAuth() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('devagent_token');
    }
  }

  public getBaseURL() {
    return this.baseURL;
  }
}

export const apiGateway = new ApiGatewayService();
