import axios, { AxiosError, type AxiosInstance } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const AI_URL = process.env.NEXT_PUBLIC_AI_URL || 'http://localhost:8000';

// Main API client
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// AI service client
export const aiClient: AxiosInstance = axios.create({
  baseURL: AI_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 60000,
});

// Request interceptor to attach auth token
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('aether_token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('aether_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  register: (name: string, email: string, password: string) =>
    apiClient.post('/auth/register', { name, email, password }),
  me: () => apiClient.get('/auth/me'),
  refresh: () => apiClient.post('/auth/refresh'),
  logout: () => apiClient.post('/auth/logout'),
};

// Rooms API
export const roomsApi = {
  list: (page = 1, limit = 20) =>
    apiClient.get('/rooms', { params: { page, limit } }),
  getOne: (id: string) =>
    apiClient.get(`/rooms/${id}`),
  create: (data: { name: string; description?: string; style?: string }) =>
    apiClient.post('/rooms', data),
  update: (id: string, data: Partial<{ name: string; description: string; isPublic: boolean }>) =>
    apiClient.patch(`/rooms/${id}`, data),
  delete: (id: string) =>
    apiClient.delete(`/rooms/${id}`),
  saveLayout: (id: string, layout: object) =>
    apiClient.post(`/rooms/${id}/layout`, { layout }),
  exportImage: (id: string) =>
    apiClient.get(`/rooms/${id}/export`, { responseType: 'blob' }),
  duplicate: (id: string) =>
    apiClient.post(`/rooms/${id}/duplicate`),
};

// Furniture API
export const furnitureApi = {
  list: (params?: { category?: string; search?: string; page?: number }) =>
    apiClient.get('/furniture', { params }),
  getOne: (id: string) =>
    apiClient.get(`/furniture/${id}`),
  getFavorites: () =>
    apiClient.get('/furniture/favorites'),
  toggleFavorite: (id: string) =>
    apiClient.post(`/furniture/${id}/favorite`),
  getCategories: () =>
    apiClient.get('/furniture/categories'),
};

// Collaboration API
export const collaborationApi = {
  invite: (roomId: string, email: string, role: 'editor' | 'viewer') =>
    apiClient.post(`/collaboration/${roomId}/invite`, { email, role }),
  listMembers: (roomId: string) =>
    apiClient.get(`/collaboration/${roomId}/members`),
  removeMember: (roomId: string, userId: string) =>
    apiClient.delete(`/collaboration/${roomId}/members/${userId}`),
  acceptInvite: (token: string) =>
    apiClient.post(`/collaboration/accept/${token}`),
};

// AI API
export const aiApi = {
  generateLayout: (params: {
    roomType: string;
    width: number;
    height: number;
    style: string;
    preferences?: string;
  }) => aiClient.post('/ai/layout', params),

  generatePalette: (params: {
    style: string;
    mood?: string;
    baseColor?: string;
  }) => aiClient.post('/ai/palette', params),

  suggestFurniture: (params: {
    roomId: string;
    currentItems: object[];
    style: string;
  }) => aiClient.post('/ai/furniture-suggest', params),

  analyzRoom: (roomData: object) =>
    aiClient.post('/ai/analyze', { room: roomData }),

  chatAssistant: (messages: Array<{ role: string; content: string }>, context: object) =>
    aiClient.post('/ai/chat', { messages, context }),
};

// User API
export const userApi = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data: Partial<{ name: string; avatar: string }>) =>
    apiClient.patch('/users/profile', data),
  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getActivity: () => apiClient.get('/users/activity'),
  getDashboard: () => apiClient.get('/users/dashboard'),
};

// Error helper
export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    return error.response?.data?.message || error.message || 'An error occurred';
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}
