
import { useState, useEffect } from 'react';
import { User } from './types';
import { AuthOperations } from './authOperations';

export const useAuthState = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const authOps = new AuthOperations();

  const clearError = () => setError(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const savedUser = authOps.getSessionManager().validateSession();
        if (savedUser) {
          setUser(savedUser);
        }
      } catch (error) {
        console.error('Session check failed:', error);
        setError('Failed to verify session');
        authOps.getSessionManager().clearUserSession();
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  return {
    user,
    setUser,
    loading,
    setLoading,
    error,
    setError,
    clearError,
    authOps
  };
};
