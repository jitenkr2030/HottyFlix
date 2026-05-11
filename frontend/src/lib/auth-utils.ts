import Cookies from 'js-cookie';

const ACCESS_TOKEN_KEY = 'hottyflix_access_token';
const REFRESH_TOKEN_KEY = 'hottyflix_refresh_token';
const TOKEN_EXPIRY_KEY = 'hottyflix_token_expiry';

export interface TokenData {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export function getAccessToken(): string | null {
  return Cookies.get(ACCESS_TOKEN_KEY) || null;
}

export function getRefreshToken(): string | null {
  return Cookies.get(REFRESH_TOKEN_KEY) || null;
}

export function getTokenExpiry(): number | null {
  const expiry = Cookies.get(TOKEN_EXPIRY_KEY);
  return expiry ? parseInt(expiry, 10) : null;
}

export function setTokens(accessToken: string, refreshToken: string, expiresIn: number): void {
  const expiryTime = Date.now() + expiresIn * 1000;
  
  Cookies.set(ACCESS_TOKEN_KEY, accessToken, {
    expires: new Date(expiryTime),
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });
  
  Cookies.set(REFRESH_TOKEN_KEY, refreshToken, {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });
  
  Cookies.set(TOKEN_EXPIRY_KEY, expiryTime.toString(), {
    expires: new Date(expiryTime),
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  });
}

export function clearTokens(): void {
  Cookies.remove(ACCESS_TOKEN_KEY);
  Cookies.remove(REFRESH_TOKEN_KEY);
  Cookies.remove(TOKEN_EXPIRY_KEY);
}

export function isTokenExpired(): boolean {
  const expiry = getTokenExpiry();
  if (!expiry) return true;
  return Date.now() >= expiry;
}

export function needsRefresh(): boolean {
  const expiry = getTokenExpiry();
  if (!expiry) return true;
  // Refresh 5 minutes before expiry
  return Date.now() >= expiry - 5 * 60 * 1000;
}

export function getStoredUser(): { id: string; email: string; name: string; avatar?: string } | null {
  const userStr = localStorage.getItem('hottyflix_user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function setStoredUser(user: { id: string; email: string; name: string; avatar?: string }): void {
  localStorage.setItem('hottyflix_user', JSON.stringify(user));
}

export function clearStoredUser(): void {
  localStorage.removeItem('hottyflix_user');
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePhone(phone: string): boolean {
  // Indian phone number format
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
}

export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function formatPhone(phone: string): string {
  // Remove all non-numeric characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Add +91 if not present
  if (cleaned.length === 10) {
    return '+91' + cleaned;
  }
  
  if (cleaned.startsWith('91') && cleaned.length === 12) {
    return '+' + cleaned;
  }
  
  return phone;
}

export function maskPhone(phone: string): string {
  if (phone.length < 10) return phone;
  
  const formatted = formatPhone(phone);
  const last4 = formatted.slice(-4);
  return '****' + last4;
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  
  const visibleChars = Math.min(3, Math.floor(local.length / 2));
  const maskedLocal = local.substring(0, visibleChars) + '***';
  
  return maskedLocal + '@' + domain;
}

export function formatOTP(otp: string): string {
  return otp.replace(/\D/g, '').substring(0, 6);
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export interface DeviceInfo {
  device_id: string;
  device_name: string;
  device_type: string;
  browser: string;
  os: string;
}

export function getDeviceInfo(): DeviceInfo {
  const ua = navigator.userAgent;
  
  let deviceType = 'web';
  let deviceName = 'Web Browser';
  let browser = 'Unknown';
  let os = 'Unknown';
  
  if (/mobile/i.test(ua)) {
    deviceType = 'mobile';
  } else if (/tablet|ipad/i.test(ua)) {
    deviceType = 'tablet';
  } else if (/tv|smarttv|chromecast/i.test(ua)) {
    deviceType = 'tv';
  }
  
  if (/chrome/i.test(ua)) browser = 'Chrome';
  else if (/firefox/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua)) browser = 'Safari';
  else if (/edge/i.test(ua)) browser = 'Edge';
  
  if (/windows/i.test(ua)) os = 'Windows';
  else if (/mac/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/ios|iphone|ipad/i.test(ua)) os = 'iOS';
  
  deviceName = `${browser} on ${os}`;
  
  return {
    device_id: generateDeviceId(),
    device_name: deviceName,
    device_type: deviceType,
    browser,
    os,
  };
}

function generateDeviceId(): string {
  const stored = localStorage.getItem('hottyflix_device_id');
  if (stored) return stored;
  
  const deviceId = 'dev_' + Math.random().toString(36).substring(2, 15) + 
                  Math.random().toString(36).substring(2, 15);
  localStorage.setItem('hottyflix_device_id', deviceId);
  return deviceId;
}

export function storeDeviceInfo(): void {
  const deviceInfo = getDeviceInfo();
  localStorage.setItem('hottyflix_device_info', JSON.stringify(deviceInfo));
}