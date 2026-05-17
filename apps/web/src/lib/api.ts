import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Auth token injection ──────────────────────────────────────────
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Auto-refresh on 401 ───────────────────────────────────────────
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post(`${API_BASE}/auth/refresh`, { refreshToken });
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

// ── API helpers ───────────────────────────────────────────────────
export const authApi = {
  sendOtp: (phone: string) => api.post('/auth/send-otp', { phone }),
  verifyOtp: (phone: string, code: string) => api.post('/auth/verify-otp', { phone, code }),
  getMe: () => api.get('/auth/me'),
};

export const pickupsApi = {
  create: (data: any) => api.post('/pickups', data),
  list: (params?: any) => api.get('/pickups', { params }),
  get: (id: string) => api.get(`/pickups/${id}`),
  updateStatus: (id: string, data: any) => api.patch(`/pickups/${id}/status`, data),
};

export const rewardsApi = {
  getBalance: () => api.get('/rewards/balance'),
  getHistory: (params?: any) => api.get('/rewards/history', { params }),
  redeem: (rewardId: string) => api.post('/rewards/redeem', { rewardId }),
};

export const marketplaceApi = {
  getListings: (params?: any) => api.get('/marketplace/listings', { params }),
  getListing: (id: string) => api.get(`/marketplace/listings/${id}`),
  createOrder: (data: any) => api.post('/marketplace/orders', data),
  getOrders: () => api.get('/marketplace/orders'),
};

export const analyticsApi = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getWasteTrends: (params?: any) => api.get('/analytics/waste-trends', { params }),
  getAreaStats: () => api.get('/analytics/area-stats'),
};
