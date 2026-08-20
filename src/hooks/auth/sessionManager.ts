
import { User } from './types';

export class SessionManager {
  saveUserSession(userData: User): void {
    try {
      localStorage.setItem('supabase_auth_user', JSON.stringify(userData));
      localStorage.setItem('supabase_auth_timestamp', Date.now().toString());
    } catch (error) {
      console.warn('Failed to save user session:', error);
    }
  }

  clearUserSession(): void {
    try {
      localStorage.removeItem('supabase_auth_user');
      localStorage.removeItem('supabase_auth_timestamp');
    } catch (error) {
      console.warn('Failed to clear user session:', error);
    }
  }

  validateSession(): User | null {
    try {
      const savedUser = localStorage.getItem('supabase_auth_user');
      const timestamp = localStorage.getItem('supabase_auth_timestamp');
      
      if (!savedUser || !timestamp) return null;
      
      // Session expires after 24 hours
      const sessionAge = Date.now() - parseInt(timestamp);
      const maxAge = 24 * 60 * 60 * 1000;
      
      if (sessionAge > maxAge) {
        this.clearUserSession();
        return null;
      }
      
      return JSON.parse(savedUser);
    } catch (error) {
      console.warn('Failed to validate session:', error);
      this.clearUserSession();
      return null;
    }
  }
}
