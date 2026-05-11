'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { getAccessToken, clearTokens, getStoredUser, setStoredUser, type TokenData } from '@/lib/auth-utils';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  loginWithOtp: (phone: string) => Promise<void>;
  verifyOtp: (phone: string, otp: string) => Promise<void>;
  register: (email: string, password: string, name: string, phone?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const router = useRouter();

  useEffect(() => {
    const initAuth = async () => {
      const token = getAccessToken();
      if (token) {
        try {
          const storedUser = getStoredUser();
          if (storedUser) {
            setState({
              user: storedUser as User,
              isAuthenticated: true,
              isLoading: false,
            });
            // Refresh user data in background
            refreshAuth();
          } else {
            await refreshAuth();
          }
        } catch (error) {
          console.error('Auth initialization failed:', error);
          clearTokens();
          setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    initAuth();
  }, []);

  const refreshAuth = async () => {
    try {
      const userData = await authApi.getMe();
      setStoredUser({
        id: userData.id,
        email: userData.email,
        name: userData.name,
        avatar: userData.avatar,
      });
      setState({
        user: userData,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      console.error('Token refresh failed:', error);
      clearTokens();
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  };

  const login = async (email: string, password: string) => {
    const response = await authApi.login(email, password);
    const { access_token, refresh_token, expires_in, user } = response;
    
    localStorage.setItem('hottyflix_access_token', access_token);
    localStorage.setItem('hottyflix_refresh_token', refresh_token);
    localStorage.setItem('hottyflix_token_expiry', (Date.now() + expires_in * 1000).toString());
    
    setStoredUser(user);
    setState({
      user,
      isAuthenticated: true,
      isLoading: false,
    });
    
    router.push('/browse');
  };

  const loginWithOtp = async (phone: string) => {
    await authApi.sendOtp(phone, 'login');
  };

  const verifyOtp = async (phone: string, otp: string) => {
    const response = await authApi.verifyOtp(phone, otp, 'login');
    const { access_token, refresh_token, expires_in, user } = response;
    
    localStorage.setItem('hottyflix_access_token', access_token);
    localStorage.setItem('hottyflix_refresh_token', refresh_token);
    localStorage.setItem('hottyflix_token_expiry', (Date.now() + expires_in * 1000).toString());
    
    setStoredUser(user);
    setState({
      user,
      isAuthenticated: true,
      isLoading: false,
    });
    
    router.push('/browse');
  };

  const register = async (email: string, password: string, name: string, phone?: string) => {
    const response = await authApi.register({ email, password, name, phone });
    const { access_token, refresh_token, expires_in, user } = response;
    
    localStorage.setItem('hottyflix_access_token', access_token);
    localStorage.setItem('hottyflix_refresh_token', refresh_token);
    localStorage.setItem('hottyflix_token_expiry', (Date.now() + expires_in * 1000).toString());
    
    setStoredUser(user);
    setState({
      user,
      isAuthenticated: true,
      isLoading: false,
    });
    
    router.push('/browse');
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearTokens();
      localStorage.removeItem('hottyflix_user');
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
      router.push('/');
    }
  };

  const updateUser = (user: User) => {
    setStoredUser({
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
    });
    setState({
      ...state,
      user,
    });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        loginWithOtp,
        verifyOtp,
        register,
        logout,
        refreshAuth,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}