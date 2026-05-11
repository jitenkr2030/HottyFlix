'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { getDemoData } from '@/lib/demo-data';
import type { User, ContentBase, Subscription, Notification } from '@/types';

// Extend the types to be more flexible for mock data
type NotificationType = 'new_content' | 'subscription' | 'recommendation' | 'system';

interface MockUser extends Omit<User, 'avatar'> {
  avatar?: string | null;
}

interface MockNotification {
  id: string;
  userId?: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

interface MockSubscription {
  id: string;
  userId?: string;
  plan: {
    id: string;
    name: string;
    description: string;
    price: number;
    currency: string;
    durationDays: number;
    features: string[];
    isActive: boolean;
    createdAt?: string;
  };
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  nextBillingDate?: string;
}

interface MockApiContextType {
  isLoading: boolean;
  user: MockUser | null;
  setMockUser: (user: MockUser | null) => void;
  banners: any[];
  trending: any[];
  continueWatching: any[];
  newReleases: any[];
  watchlist: any[];
  watchHistory: any[];
  notifications: MockNotification[];
  plans: any[];
  subscription: MockSubscription | null;
  getContent: (id: string) => Promise<any>;
  search: (query: string) => Promise<any[]>;
  addToWatchlist: (contentId: string) => Promise<void>;
  removeFromWatchlist: (contentId: string) => Promise<void>;
  updateHistory: (contentId: string, position: number, duration: number) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const MockApiContext = createContext<MockApiContextType | undefined>(undefined);

export function MockApiProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<MockUser | null>(null);
  const [banners, setBanners] = useState<any[]>([]);
  const [trending, setTrending] = useState<any[]>([]);
  const [continueWatching, setContinueWatching] = useState<any[]>([]);
  const [newReleases, setNewReleases] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [watchHistory, setWatchHistory] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<MockNotification[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [subscription, setSubscription] = useState<MockSubscription | null>(null);

  useEffect(() => {
    // Simulate API loading delay
    const loadDemoData = async () => {
      setIsLoading(true);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const data = getDemoData();
      
      setBanners(data.banners);
      setTrending(data.trending);
      setContinueWatching(data.continueWatching);
      setNewReleases(data.newReleases);
      setWatchlist(data.watchlist);
      setWatchHistory(data.watchHistory);
      setNotifications(data.notifications as MockNotification[]);
      setPlans(data.plans);
      setSubscription(data.subscription as MockSubscription);
      
      setIsLoading(false);
    };
    
    loadDemoData();
  }, []);

  const getContent = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const allContent = [...trending, ...newReleases];
    const content = allContent.find(c => c.id === id);
    
    if (!content) {
      throw new Error('Content not found');
    }
    
    return content;
  };

  const search = async (query: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const searchResults = getDemoData().searchResults.filter(
      r => r.title.toLowerCase().includes(query.toLowerCase())
    );
    
    return searchResults;
  };

  const addToWatchlist = async (contentId: string) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const content = trending.find(c => c.id === contentId) || newReleases.find(c => c.id === contentId);
    if (content) {
      setWatchlist(prev => [...prev, {
        id: `wl-${Date.now()}`,
        contentId: content.id,
        title: content.title,
        type: content.type,
        addedAt: new Date().toISOString(),
      }]);
    }
  };

  const removeFromWatchlist = async (contentId: string) => {
    await new Promise(resolve => setTimeout(resolve, 200));
    setWatchlist(prev => prev.filter(item => item.contentId !== contentId));
  };

  const updateHistory = async (contentId: string, position: number, duration: number) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const existing = watchHistory.find(h => h.contentId === contentId);
    
    if (existing) {
      setWatchHistory(prev => prev.map(h => 
        h.contentId === contentId 
          ? { ...h, progress: (position / duration) * 100, lastWatchedAt: new Date().toISOString() }
          : h
      ));
    } else {
      const content = trending.find(c => c.id === contentId);
      if (content) {
        setWatchHistory(prev => [...prev, {
          id: `wh-${Date.now()}`,
          contentId: content.id,
          title: content.title,
          type: content.type,
          progress: (position / duration) * 100,
          duration,
          completed: false,
          lastWatchedAt: new Date().toISOString(),
        }]);
      }
    }
  };

  const markNotificationRead = async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const login = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const demoUser = getDemoData().user;
    setUser({
      id: demoUser.id,
      email: demoUser.email,
      name: demoUser.name,
      phone: demoUser.phone,
      avatar: demoUser.avatar,
      isVerified: demoUser.isVerified,
      createdAt: demoUser.createdAt,
      updatedAt: demoUser.updatedAt,
    } as MockUser);
  };

  const logout = async () => {
    await new Promise(resolve => setTimeout(resolve, 200));
    setUser(null);
  };

  return (
    <MockApiContext.Provider
      value={{
        isLoading,
        user,
        setMockUser: setUser,
        banners,
        trending,
        continueWatching,
        newReleases,
        watchlist,
        watchHistory,
        notifications,
        plans,
        subscription,
        getContent,
        search,
        addToWatchlist,
        removeFromWatchlist,
        updateHistory,
        markNotificationRead,
        login,
        logout,
      }}
    >
      {children}
    </MockApiContext.Provider>
  );
}

export function useMockApi() {
  const context = useContext(MockApiContext);
  if (context === undefined) {
    throw new Error('useMockApi must be used within a MockApiProvider');
  }
  return context;
}