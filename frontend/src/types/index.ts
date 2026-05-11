// User and Authentication Types
export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  isKids: boolean;
  isActive: boolean;
  pinEnabled: boolean;
  pin?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface OtpRequest {
  phone: string;
  purpose?: 'login' | 'register' | 'reset_password';
}

export interface OtpVerify {
  phone: string;
  otp: string;
  purpose?: string;
}

// Content Types
export interface ContentBase {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  poster?: string;
  trailerUrl?: string;
  duration?: number;
  releaseDate: string;
  maturityRating: 'U' | 'UA' | 'A' | '18+';
  isPremium: boolean;
  isFree: boolean;
  viewCount: number;
  rating: number;
  genres: Genre[];
  createdAt: string;
}

export interface Movie extends ContentBase {
  type: 'movie';
  director?: string;
  actors: Actor[];
}

export interface Series extends ContentBase {
  type: 'series';
  totalEpisodes: number;
  seasons: Season[];
}

export interface Episode {
  id: string;
  seriesId: string;
  seasonNumber: number;
  episodeNumber: number;
  title: string;
  description: string;
  thumbnail: string;
  duration: number;
  streamUrl: string;
  subtitleTracks?: SubtitleTrack[];
  audioTracks?: AudioTrack[];
  isPremium: boolean;
  releaseDate: string;
}

export interface Season {
  id: string;
  seriesId: string;
  seasonNumber: number;
  title: string;
  description: string;
  episodeCount: number;
  episodes?: Episode[];
}

export interface Genre {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface Actor {
  id: string;
  name: string;
  bio?: string;
  avatar: string;
  birth_date?: string;
  filmography?: string[];
}

export interface Studio {
  id: string;
  name: string;
  logo?: string;
  description?: string;
}

export interface Creator {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
  socialLinks?: SocialLinks;
  contentCount: number;
  subscriberCount: number;
}

export interface SocialLinks {
  instagram?: string;
  twitter?: string;
  youtube?: string;
  website?: string;
}

// Streaming Types
export interface StreamInfo {
  url: string;
  quality: '360p' | '480p' | '720p' | '1080p' | 'auto';
  bitrate: number;
  resolution: string;
}

export interface SubtitleTrack {
  id: string;
  language: string;
  label: string;
  url: string;
  default?: boolean;
}

export interface AudioTrack {
  id: string;
  language: string;
  label: string;
  url: string;
  default?: boolean;
}

export interface PlaybackProgress {
  contentId: string;
  position: number;
  duration: number;
  completed: boolean;
  updatedAt: string;
}

// Subscription Types
export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  durationDays: number;
  features: string[];
  isActive: boolean;
  createdAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  paymentMethod?: string;
  nextBillingDate?: string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: 'upi' | 'card' | 'wallet' | 'netbanking';
  transactionId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  invoiceUrl?: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minAmount?: number;
  maxUses?: number;
  validFrom: string;
  validUntil: string;
}

// Watchlist and History Types
export interface WatchlistItem {
  id: string;
  userId: string;
  content: ContentBase;
  addedAt: string;
}

export interface WatchHistoryItem {
  id: string;
  userId: string;
  content: ContentBase;
  episode?: Episode;
  progress: number;
  duration: number;
  completed: boolean;
  lastWatchedAt: string;
}

// Device Types
export interface Device {
  id: string;
  name: string;
  type: 'mobile' | 'tablet' | 'tv' | 'web';
  manufacturer?: string;
  model?: string;
  lastActive: string;
  isCurrent: boolean;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'new_content' | 'subscription' | 'recommendation' | 'system';
  title: string;
  message: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  createdAt: string;
}

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}

// Filter and Search Types
export interface ContentFilters {
  type?: 'movie' | 'series' | 'all';
  genre?: string[];
  year?: number;
  language?: string[];
  maturity_rating?: string[];
  is_premium?: boolean;
  sort_by?: 'release_date' | 'rating' | 'view_count' | 'title';
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface SearchResult {
  id: string;
  type: 'movie' | 'series' | 'actor' | 'creator';
  title: string;
  subtitle?: string;
  thumbnail: string;
  score?: number;
}

// Analytics Types
export interface ContentAnalytics {
  contentId: string;
  views: number;
  uniqueViewers: number;
  watchTime: number;
  completionRate: number;
  avgRating: number;
  favoritesCount: number;
  sharesCount: number;
}

export interface CreatorAnalytics {
  creatorId: string;
  totalViews: number;
  totalWatchTime: number;
  subscriberCount: number;
  revenue: number;
  topContent: ContentBase[];
  dailyStats: DailyStat[];
}

export interface DailyStat {
  date: string;
  views: number;
  watchTime: number;
  subscribersGained: number;
  subscribersLost: number;
}

// Upload Types
export interface UploadRequest {
  title: string;
  description: string;
  type: 'movie' | 'series' | 'episode';
  genres: string[];
  maturity_rating: string;
  thumbnail_url?: string;
  trailer_url?: string;
}

export interface UploadProgress {
  uploadId: string;
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'failed';
  progress: number;
  message?: string;
}