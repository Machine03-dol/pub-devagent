export interface User {
  id: string;
  email: string;
  full_name?: string;
  role: string;
  created_at: string;
}

export interface LoginCredentials {
  email: string;
  password?: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

export interface RegisterData {
  email: string;
  password?: string;
  full_name?: string;
}
