
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin' | 'lawyer';
  subscription?: 'free' | 'premium' | 'enterprise';
  preferences: {
    theme: 'light' | 'dark' | 'system';
    language: 'es' | 'en';
    notifications: boolean;
    newsletter: boolean;
  };
  profile: {
    phone?: string;
    company?: string;
    address?: string;
    taxId?: string;
  };
  metadata?: {
    createdAt: string;
    lastLoginAt: string;
    emailVerified: boolean;
  };
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (email: string, password: string, name: string) => Promise<User>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  refreshUser: () => Promise<void>;
  clearError: () => void;
}
