
import { User } from './types';
import { SessionManager } from './sessionManager';

export class AuthOperations {
  private sessionManager: SessionManager;

  constructor() {
    this.sessionManager = new SessionManager();
  }

  createMockUser(email: string, name?: string): User {
    return {
      id: `user_${Date.now()}`,
      email,
      name: name || email.split('@')[0],
      avatar: undefined,
      role: 'user',
      subscription: 'free',
      preferences: {
        theme: 'light',
        language: 'es',
        notifications: true,
        newsletter: true,
      },
      profile: {
        phone: '',
        company: '',
        address: '',
        taxId: '',
      },
      metadata: {
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
        emailVerified: false,
      }
    };
  }

  async authenticateUser(email: string, password: string): Promise<User> {
    // TODO: Replace with actual Supabase authentication
    // const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Demo credentials
    if (email === 'demo@legalflow.com' && password === 'demo123') {
      const loggedUser = this.createMockUser(email, 'Usuario Demo');
      this.sessionManager.saveUserSession(loggedUser);
      return loggedUser;
    } else {
      throw new Error('Credenciales inválidas');
    }
  }

  async registerUser(email: string, password: string, name: string): Promise<User> {
    // TODO: Replace with actual Supabase registration
    // const { data, error } = await supabase.auth.signUp({ email, password });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = this.createMockUser(email, name);
    this.sessionManager.saveUserSession(newUser);
    return newUser;
  }

  async signOutUser(): Promise<void> {
    // TODO: Replace with actual Supabase signout
    // await supabase.auth.signOut();
    
    await new Promise(resolve => setTimeout(resolve, 500));
    this.sessionManager.clearUserSession();
  }

  async sendPasswordReset(email: string): Promise<void> {
    // TODO: Replace with actual Supabase password reset
    // await supabase.auth.resetPasswordForEmail(email);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  async updateUserProfile(user: User, updates: Partial<User>): Promise<User> {
    // TODO: Replace with actual Supabase update
    // await supabase.auth.updateUser(updates);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedUser = { ...user, ...updates };
    this.sessionManager.saveUserSession(updatedUser);
    return updatedUser;
  }

  getSessionManager(): SessionManager {
    return this.sessionManager;
  }
}
