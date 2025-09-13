import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { authAPI } from '../services/api';

interface User {
  id: string;
  email: string;
  name: string;
  role: {
    id: string;
    name: string;
    alias: string;
    description?: string;
  };
  created_at: string;
  last_login?: string;
  is_active: boolean;
  email_verified: boolean;
  phone?: string;
  avatar?: string;
  bio?: string;
  email_notifications: boolean;
  push_notifications: boolean;
  user_permissions?: Array<{
    id: string;
    permission: {
      id: string;
      name: string;
      description?: string;
      resource: string;
      action: string;
    };
  }>;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; requiresOTP?: boolean; tempToken?: string }>;
  verifyOTP: (tempToken: string, otp: string) => Promise<boolean>;
  resendOTP: (tempToken: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<boolean>;
  resetPassword: (token: string, newPassword: string) => Promise<boolean>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<boolean>;
  verifyEmail: (token: string) => Promise<boolean>;
  resendVerification: (email: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on app load
    const checkStoredAuth = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('authToken');
        const storedUser = await AsyncStorage.getItem('user');
        
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        await AsyncStorage.multiRemove(['authToken', 'user']);
      } finally {
        setIsLoading(false);
      }
    };

    checkStoredAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      // Demo mode - allow login with dummy credentials
      if (email === 'demo@example.com' && password === 'demo123') {
        const mockUser: User = {
          id: '1',
          email: 'demo@example.com',
          name: 'Demo User',
          role: {
            id: '1',
            name: 'Administrator',
            alias: 'admin',
            description: 'Full system access'
          },
          created_at: new Date().toISOString(),
          last_login: new Date().toISOString(),
          is_active: true,
          email_verified: true,
          phone: '+1234567890',
          avatar: '',
          bio: 'Demo user for testing purposes',
          email_notifications: true,
          push_notifications: true,
          user_permissions: [
            {
              id: '1',
              permission: {
                id: '1',
                name: 'users.read',
                description: 'Read users',
                resource: 'users',
                action: 'read'
              }
            },
            {
              id: '2',
              permission: {
                id: '2',
                name: 'users.write',
                description: 'Write users',
                resource: 'users',
                action: 'write'
              }
            },
            {
              id: '3',
              permission: {
                id: '3',
                name: 'customers.read',
                description: 'Read customers',
                resource: 'customers',
                action: 'read'
              }
            },
            {
              id: '4',
              permission: {
                id: '4',
                name: 'customers.write',
                description: 'Write customers',
                resource: 'customers',
                action: 'write'
              }
            }
          ]
        };

        const mockToken = 'demo-token-12345';
        
        setToken(mockToken);
        setUser(mockUser);
        
        await AsyncStorage.setItem('authToken', mockToken);
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        
        Toast.show({
          type: 'success',
          text1: 'Demo Login Successful',
          text2: 'Welcome to the demo!',
        });
        return { success: true };
      }

      // Try real API if not demo credentials
      const response = await authAPI.login({ email, password });
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Login Failed',
          text2: response.error,
        });
        return { success: false };
      }
      
      if (response.requiresOTP) {
        // 2FA required - return temp token
        return { 
          success: true, 
          requiresOTP: true, 
          tempToken: response.tempToken 
        };
      }
      
      // Direct login (no 2FA)
      const { token: authToken, user: userData } = response;
      
      setToken(authToken);
      setUser(userData);
      
      await AsyncStorage.setItem('authToken', authToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      
      Toast.show({
        type: 'success',
        text1: 'Login Successful',
        text2: 'Welcome back!',
      });
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Login failed. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: errorMessage,
      });
      return { success: false };
    }
  };

  const verifyOTP = async (tempToken: string, otp: string): Promise<boolean> => {
    try {
      const response = await authAPI.verifyOTP({ tempToken, otp });
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'OTP Verification Failed',
          text2: response.error,
        });
        return false;
      }
      
      const { token: authToken, user: userData } = response;
      
      setToken(authToken);
      setUser(userData);
      
      await AsyncStorage.setItem('authToken', authToken);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      
      Toast.show({
        type: 'success',
        text1: 'OTP Verified',
        text2: 'Login successful!',
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'OTP verification failed. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'OTP Verification Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const resendOTP = async (tempToken: string): Promise<boolean> => {
    try {
      const response = await authAPI.resendOTP({ tempToken });
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Resend Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'OTP Sent',
        text2: response.message,
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to resend OTP. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Resend Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      const response = await authAPI.register({ email, password, name });
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Registration Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'Registration Successful',
        text2: 'Please check your email for verification.',
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Registration failed. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Registration Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    await AsyncStorage.multiRemove(['authToken', 'user']);
    Toast.show({
      type: 'success',
      text1: 'Logged Out',
      text2: 'You have been logged out successfully',
    });
  };

  const forgotPassword = async (email: string): Promise<boolean> => {
    try {
      const response = await authAPI.forgotPassword(email);
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Request Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'Reset Email Sent',
        text2: response.message,
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to send reset email. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Request Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const resetPassword = async (token: string, newPassword: string): Promise<boolean> => {
    try {
      const response = await authAPI.resetPassword({ token, newPassword });
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Reset Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'Password Reset',
        text2: response.message,
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to reset password. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Reset Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<boolean> => {
    try {
      const response = await authAPI.changePassword(currentPassword, newPassword);
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Change Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'Password Changed',
        text2: response.message,
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to change password. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Change Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const verifyEmail = async (token: string): Promise<boolean> => {
    try {
      const response = await authAPI.verifyEmail(token);
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Verification Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'Email Verified',
        text2: response.message,
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to verify email. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Verification Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const resendVerification = async (email: string): Promise<boolean> => {
    try {
      const response = await authAPI.resendVerification(email);
      
      if (response.error) {
        Toast.show({
          type: 'error',
          text1: 'Resend Failed',
          text2: response.error,
        });
        return false;
      }
      
      Toast.show({
        type: 'success',
        text1: 'Verification Sent',
        text2: response.message,
      });
      return true;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to resend verification. Please try again.';
      Toast.show({
        type: 'error',
        text1: 'Resend Failed',
        text2: errorMessage,
      });
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    login,
    verifyOTP,
    resendOTP,
    register,
    logout,
    forgotPassword,
    resetPassword,
    changePassword,
    verifyEmail,
    resendVerification,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
