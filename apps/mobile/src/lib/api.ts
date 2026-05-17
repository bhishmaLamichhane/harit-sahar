import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

const API_BASE = Constants.expoConfig?.extra?.apiUrl ?? 'http://localhost:4000/api/v1';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  async (error) => {
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true;
      try {
        const refreshToken = await SecureStore.getItemAsync('refreshToken');
        const { data } = await axios.post(`${API_BASE}/auth/refresh`, { refreshToken });
        await SecureStore.setItemAsync('accessToken', data.accessToken);
        await SecureStore.setItemAsync('refreshToken', data.refreshToken);
        error.config.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(error.config);
      } catch {
        await SecureStore.deleteItemAsync('accessToken');
        await SecureStore.deleteItemAsync('refreshToken');
      }
    }
    return Promise.reject(error);
  },
);

export const authApi = {
  sendOtp: (phone: string) => api.post('/auth/send-otp', { phone }),
  verifyOtp: (phone: string, code: string) => api.post('/auth/verify-otp', { phone, code }),
  getMe: () => api.get('/auth/me'),
};

export const pickupsApi = {
  create: (data: any) => api.post('/pickups', data),
  list: (params?: any) => api.get('/pickups', { params }),
  updateStatus: (id: string, data: any) => api.patch(`/pickups/${id}/status`, data),
};

export const rewardsApi = {
  getBalance: () => api.get('/rewards/balance'),
  redeem: (rewardId: string) => api.post('/rewards/redeem', { rewardId }),
};

export const collectorsApi = {
  updateLocation: (lat: number, lng: number) =>
    api.patch('/collectors/location', { latitude: lat, longitude: lng }),
  setAvailability: (isAvailable: boolean, isOnline: boolean) =>
    api.patch('/collectors/availability', { isAvailable, isOnline }),
  getEarnings: () => api.get('/collectors/earnings'),
};
