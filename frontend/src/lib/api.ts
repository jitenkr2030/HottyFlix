import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from '@/lib/auth-utils';
import { ApiError } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor with token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refresh_token: refreshToken,
          });
          
          const { access_token, refresh_token, expires_in } = response.data;
          setTokens(access_token, refresh_token, expires_in);
          
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
          }
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        clearTokens();
        window.location.href = '/auth/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  getMe: async () => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },
  
  sendOtp: async (phone: string, purpose: 'login' | 'register' = 'login') => {
    const response = await apiClient.post('/auth/otp/send', { phone, purpose });
    return response.data;
  },
  
  verifyOtp: async (phone: string, otp: string, purpose?: string) => {
    const response = await apiClient.post('/auth/otp/verify', { phone, otp, purpose });
    return response.data;
  },
  
  register: async (data: { email: string; password: string; name: string; phone?: string }) => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },
  
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },
  
  refreshToken: async (refreshToken: string) => {
    const response = await apiClient.post('/auth/refresh', { refresh_token: refreshToken });
    return response.data;
  },
  
  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    return response.data;
  },
};

// User API
export const userApi = {
  getMe: async () => {
    const response = await apiClient.get('/users/me');
    return response.data;
  },
  
  updateMe: async (data: Partial<{ name: string; avatar: string; phone: string }>) => {
    const response = await apiClient.put('/users/me', data);
    return response.data;
  },
  
  getProfiles: async () => {
    const response = await apiClient.get('/profiles');
    return response.data;
  },
  
  createProfile: async (data: { name: string; avatar: string; is_kids?: boolean }) => {
    const response = await apiClient.post('/profiles', data);
    return response.data;
  },
  
  updateProfile: async (id: string, data: Partial<{ name: string; avatar: string; is_kids: boolean }>) => {
    const response = await apiClient.put(`/profiles/${id}`, data);
    return response.data;
  },
  
  deleteProfile: async (id: string) => {
    const response = await apiClient.delete(`/profiles/${id}`);
    return response.data;
  },
  
  getDevices: async () => {
    const response = await apiClient.get('/devices');
    return response.data;
  },
  
  removeDevice: async (id: string) => {
    const response = await apiClient.delete(`/devices/${id}`);
    return response.data;
  },
};

// Content API
export const contentApi = {
  getList: async (params?: {
    type?: string;
    genre?: string;
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_order?: string;
  }) => {
    const response = await apiClient.get('/content', { params });
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await apiClient.get(`/content/${id}`);
    return response.data;
  },
  
  getSeries: async (id: string) => {
    const response = await apiClient.get(`/series/${id}`);
    return response.data;
  },
  
  getEpisodes: async (seriesId: string, seasonNumber?: number) => {
    const response = await apiClient.get(`/series/${seriesId}/episodes`, {
      params: { season: seasonNumber },
    });
    return response.data;
  },
  
  getEpisode: async (id: string) => {
    const response = await apiClient.get(`/episodes/${id}`);
    return response.data;
  },
  
  search: async (query: string, type?: string) => {
    const response = await apiClient.get('/search', {
      params: { q: query, type },
    });
    return response.data;
  },
  
  getRecommendations: async (contentId?: string) => {
    const response = await apiClient.get('/recommendations', {
      params: { content_id: contentId },
    });
    return response.data;
  },
  
  getTrending: async (limit = 10) => {
    const response = await apiClient.get('/content/trending', {
      params: { limit },
    });
    return response.data;
  },
  
  getNewReleases: async (limit = 10) => {
    const response = await apiClient.get('/content/new-releases', {
      params: { limit },
    });
    return response.data;
  },
  
  getContinueWatching: async (limit = 10) => {
    const response = await apiClient.get('/content/continue-watching', {
      params: { limit },
    });
    return response.data;
  },
  
  getBanners: async () => {
    const response = await apiClient.get('/banners');
    return response.data;
  },
};

// Streaming API
export const streamingApi = {
  getStreamUrl: async (contentId: string, quality?: string) => {
    const response = await apiClient.get(`/stream/${contentId}`, {
      params: { quality },
    });
    return response.data;
  },
  
  getSubtitles: async (contentId: string) => {
    const response = await apiClient.get(`/stream/${contentId}/subtitles`);
    return response.data;
  },
  
  reportProgress: async (contentId: string, position: number, duration: number) => {
    const response = await apiClient.post(`/stream/${contentId}/progress`, {
      position,
      duration,
    });
    return response.data;
  },
};

// Subscription API
export const subscriptionApi = {
  getPlans: async () => {
    const response = await apiClient.get('/subscription/plans');
    return response.data;
  },
  
  getStatus: async () => {
    const response = await apiClient.get('/subscription/status');
    return response.data;
  },
  
  subscribe: async (planId: string, paymentMethod: string) => {
    const response = await apiClient.post('/subscription/subscribe', {
      plan_id: planId,
      payment_method: paymentMethod,
    });
    return response.data;
  },
  
  cancel: async (reason?: string) => {
    const response = await apiClient.post('/subscription/cancel', { reason });
    return response.data;
  },
  
  applyCoupon: async (code: string) => {
    const response = await apiClient.post('/subscription/apply-coupon', { code });
    return response.data;
  },
  
  createRazorpayOrder: async (planId: string) => {
    const response = await apiClient.post('/subscription/create-order', {
      plan_id: planId,
    });
    return response.data;
  },
  
  verifyPayment: async (razorpayPaymentId: string, razorpayOrderId: string, razorpaySignature: string) => {
    const response = await apiClient.post('/subscription/verify-payment', {
      razorpay_payment_id: razorpayPaymentId,
      razorpay_order_id: razorpayOrderId,
      razorpay_signature: razorpaySignature,
    });
    return response.data;
  },
};

// Watchlist API
export const watchlistApi = {
  get: async () => {
    const response = await apiClient.get('/watchlist');
    return response.data;
  },
  
  add: async (contentId: string) => {
    const response = await apiClient.post('/watchlist', { content_id: contentId });
    return response.data;
  },
  
  remove: async (contentId: string) => {
    const response = await apiClient.delete(`/watchlist/${contentId}`);
    return response.data;
  },
  
  getHistory: async () => {
    const response = await apiClient.get('/history');
    return response.data;
  },
  
  updateHistory: async (contentId: string, position: number, duration: number) => {
    const response = await apiClient.post('/history', {
      content_id: contentId,
      position,
      duration,
    });
    return response.data;
  },
  
  clearHistory: async () => {
    const response = await apiClient.delete('/history');
    return response.data;
  },
};

// Favorites API
export const favoritesApi = {
  get: async () => {
    const response = await apiClient.get('/favorites');
    return response.data;
  },
  
  add: async (contentId: string) => {
    const response = await apiClient.post('/favorites', { content_id: contentId });
    return response.data;
  },
  
  remove: async (contentId: string) => {
    const response = await apiClient.delete(`/favorites/${contentId}`);
    return response.data;
  },
  
  check: async (contentId: string) => {
    const response = await apiClient.get(`/favorites/check/${contentId}`);
    return response.data;
  },
};

// Rating API
export const ratingApi = {
  rate: async (contentId: string, rating: number) => {
    const response = await apiClient.post('/ratings', {
      content_id: contentId,
      rating,
    });
    return response.data;
  },
  
  getForContent: async (contentId: string) => {
    const response = await apiClient.get(`/ratings/${contentId}`);
    return response.data;
  },
  
  update: async (contentId: string, rating: number) => {
    const response = await apiClient.put(`/ratings/${contentId}`, { rating });
    return response.data;
  },
  
  delete: async (contentId: string) => {
    const response = await apiClient.delete(`/ratings/${contentId}`);
    return response.data;
  },
};

// Genre API
export const genreApi = {
  getAll: async () => {
    const response = await apiClient.get('/genres');
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await apiClient.get(`/genres/${id}`);
    return response.data;
  },
  
  getContent: async (genreId: string, params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get(`/genres/${genreId}/content`, { params });
    return response.data;
  },
};

// Actor API
export const actorApi = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const response = await apiClient.get('/actors', { params });
    return response.data;
  },
  
  getById: async (id: string) => {
    const response = await apiClient.get(`/actors/${id}`);
    return response.data;
  },
  
  getFilmography: async (id: string) => {
    const response = await apiClient.get(`/actors/${id}/filmography`);
    return response.data;
  },
};

// Notification API
export const notificationApi = {
  getAll: async (params?: { page?: number; limit?: number; unread_only?: boolean }) => {
    const response = await apiClient.get('/notifications', { params });
    return response.data;
  },
  
  markAsRead: async (id: string) => {
    const response = await apiClient.put(`/notifications/${id}/read`);
    return response.data;
  },
  
  markAllAsRead: async () => {
    const response = await apiClient.put('/notifications/read-all');
    return response.data;
  },
  
  delete: async (id: string) => {
    const response = await apiClient.delete(`/notifications/${id}`);
    return response.data;
  },
  
  getUnreadCount: async () => {
    const response = await apiClient.get('/notifications/unread-count');
    return response.data;
  },
};

// Downloads API
export const downloadApi = {
  getAvailable: async (contentId: string) => {
    const response = await apiClient.get(`/downloads/${contentId}/available`);
    return response.data;
  },
  
  initiate: async (contentId: string, quality: string) => {
    const response = await apiClient.post('/downloads', {
      content_id: contentId,
      quality,
    });
    return response.data;
  },
  
  getStatus: async (downloadId: string) => {
    const response = await apiClient.get(`/downloads/${downloadId}`);
    return response.data;
  },
  
  cancel: async (downloadId: string) => {
    const response = await apiClient.delete(`/downloads/${downloadId}`);
    return response.data;
  },
  
  getAll: async () => {
    const response = await apiClient.get('/downloads');
    return response.data;
  },
};

export default apiClient;