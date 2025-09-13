import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Create axios instance
const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting auth token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      try {
        await AsyncStorage.multiRemove(['authToken', 'user']);
        // Navigate to login screen - this will be handled by the auth context
      } catch (storageError) {
        console.error('Error clearing storage:', storageError);
      }
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  verifyOTP: async (data: { tempToken: string; otp: string }) => {
    const response = await api.post('/auth/verify-otp', data);
    return response.data;
  },

  resendOTP: async (data: { tempToken: string }) => {
    const response = await api.post('/auth/resend-otp', data);
    return response.data;
  },

  register: async (userData: { name: string; email: string; password: string }) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  resetPassword: async (data: { token: string; newPassword: string }) => {
    const response = await api.post('/auth/reset-password', data);
    return response.data;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const response = await api.post('/auth/change-password', { currentPassword, newPassword });
    return response.data;
  },

  verifyEmail: async (token: string) => {
    const response = await api.get(`/auth/verify-email/${token}`);
    return response.data;
  },

  resendVerification: async (email: string) => {
    const response = await api.post('/auth/resend-verification', { email });
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    return response.data;
  },
};

// User API endpoints
export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  updateProfile: async (profileData: { name: string; email: string }) => {
    const response = await api.put('/users/profile', profileData);
    return response.data;
  },

  getAllUsers: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
    isActive?: boolean;
  }) => {
    const response = await api.get('/users/users', { params });
    return response.data;
  },

  getUserById: async (id: string) => {
    const response = await api.get(`/users/users/${id}`);
    return response.data;
  },

  updateUserStatus: async (id: string, isActive: boolean) => {
    const response = await api.patch(`/users/users/${id}/status`, { isActive });
    return response.data;
  },

  updateUserProfile: async (id: string, profileData: any) => {
    const response = await api.put(`/users/users/${id}/profile`, profileData);
    return response.data;
  },

  getUserPermissions: async (id: string) => {
    const response = await api.get(`/users/users/${id}/permissions`);
    return response.data;
  },

  updateUserPermissions: async (id: string, permissions: string[]) => {
    const response = await api.put(`/users/users/${id}/permissions`, { permissions });
    return response.data;
  },

  // Server-side filtering with RBAC
  getUsersWithFilters: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    role?: string;
    isActive?: boolean;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    permissions?: string[];
  }) => {
    const response = await api.get('/users/users/filtered', { params });
    return response.data;
  },

  getAllPermissions: async () => {
    const response = await api.get('/users/permissions');
    return response.data;
  },

  getAllRoles: async () => {
    const response = await api.get('/users/roles');
    return response.data;
  },
};

// Permission API endpoints
export const permissionAPI = {
  getUserPermissions: async () => {
    const response = await api.get('/permissions/my-permissions');
    return response.data;
  },

  getUserPermissionsByResource: async () => {
    const response = await api.get('/permissions/my-permissions/by-resource');
    return response.data;
  },

  checkPermission: async (resource: string, action: string) => {
    const response = await api.get(`/permissions/check/${resource}/${action}`);
    return response.data;
  },

  getAllPermissions: async () => {
    const response = await api.get('/permissions/all');
    return response.data;
  },

  createPermission: async (permissionData: any) => {
    const response = await api.post('/permissions', permissionData);
    return response.data;
  },

  updatePermission: async (id: string, permissionData: any) => {
    const response = await api.put(`/permissions/${id}`, permissionData);
    return response.data;
  },

  deletePermission: async (id: string) => {
    const response = await api.delete(`/permissions/${id}`);
    return response.data;
  },
};

// Role Permission API endpoints
export const rolePermissionAPI = {
  getRolePermissions: async (roleId: string) => {
    const response = await api.get(`/rbac/roles/${roleId}/permissions`);
    return response.data;
  },

  assignPermissionsToRole: async (roleId: string, permissionIds: string[]) => {
    const response = await api.post(`/rbac/roles/${roleId}/permissions`, { permissionIds });
    return response.data;
  },

  getAllRolePermissions: async () => {
    const response = await api.get('/rbac/role-permissions');
    return response.data;
  },
};

// Customer API endpoints
export const customerAPI = {
  getAllCustomers: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) => {
    const response = await api.get('/customers', { params });
    return response.data;
  },

  getCustomerById: async (id: string) => {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  createCustomer: async (customerData: any) => {
    const response = await api.post('/customers', customerData);
    return response.data;
  },

  updateCustomer: async (id: string, customerData: any) => {
    const response = await api.put(`/customers/${id}`, customerData);
    return response.data;
  },

  deleteCustomer: async (id: string) => {
    const response = await api.delete(`/customers/${id}`);
    return response.data;
  },

  getCustomerApplications: async (customerId: string, params?: any) => {
    const response = await api.get(`/customers/${customerId}/applications`, { params });
    return response.data;
  },

  getCustomerActivityLogs: async (customerId: string, params?: any) => {
    const response = await api.get(`/customers/${customerId}/activity-logs`, { params });
    return response.data;
  },
};

// Activity Log API endpoints
export const activityLogAPI = {
  getActivityLogs: async (applicationId: string, applicationType: string, params?: any) => {
    const response = await api.get(`/activity-logs/${applicationId}/${applicationType}`, { params });
    return response.data;
  },

  getCustomerActivityLogs: async (customerId: string, params?: any) => {
    const response = await api.get(`/activity-logs/customer/${customerId}`, { params });
    return response.data;
  },

  getActivityLogsByType: async (applicationType: string, params?: any) => {
    const response = await api.get(`/activity-logs/type/${applicationType}`, { params });
    return response.data;
  },
};

export default api;
