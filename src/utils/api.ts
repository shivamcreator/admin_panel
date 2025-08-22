// API base URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

// API Response interface
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

// HTTP methods
export const api = {
  async get<T = any>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();
      
      if (!response.ok) {
        return { error: data.error || 'Request failed' };
      }

      return { data };
    } catch (error) {
      return { error: 'Network error occurred' };
    }
  },

  async post<T = any>(endpoint: string, body: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        body: JSON.stringify(body),
        ...options,
      });

      const data = await response.json();
      
      if (!response.ok) {
        return { error: data.error || 'Request failed' };
      }

      return { data, message: data.message };
    } catch (error) {
      return { error: 'Network error occurred' };
    }
  },

  async put<T = any>(endpoint: string, body: any, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        body: JSON.stringify(body),
        ...options,
      });

      const data = await response.json();
      
      if (!response.ok) {
        return { error: data.error || 'Request failed' };
      }

      return { data, message: data.message };
    } catch (error) {
      return { error: 'Network error occurred' };
    }
  },

  async delete<T = any>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();
      
      if (!response.ok) {
        return { error: data.error || 'Request failed' };
      }

      return { data, message: data.message };
    } catch (error) {
      return { error: 'Network error occurred' };
    }
  },
};

// Authentication helpers
export const authApi = {
  setToken: (token: string) => {
    localStorage.setItem('authToken', token);
  },

  getToken: () => {
    return typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  },

  clearToken: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
    }
  },

  getAuthHeaders: (): Record<string, string> => {
    const token = authApi.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  },
};

// Authenticated API calls
export const authApiCall = {
  async get<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return api.get(endpoint, { headers: authApi.getAuthHeaders() });
  },

  async post<T = any>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    return api.post(endpoint, body, { headers: authApi.getAuthHeaders() });
  },

  async put<T = any>(endpoint: string, body: any): Promise<ApiResponse<T>> {
    return api.put(endpoint, body, { headers: authApi.getAuthHeaders() });
  },

  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return api.delete(endpoint, { headers: authApi.getAuthHeaders() });
  },
};
