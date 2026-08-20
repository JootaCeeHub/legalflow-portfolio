
import { useToast } from '@/hooks/use-toast';
import { User } from './types';
import { AuthOperations } from './authOperations';
import { createAuthErrorMessage, formatAuthSuccessMessage, formatAuthErrorMessage } from './authUtils';

interface UseAuthActionsProps {
  user: User | null;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  authOps: AuthOperations;
}

export const useAuthActions = ({ user, setUser, setLoading, setError, authOps }: UseAuthActionsProps) => {
  const { toast } = useToast();

  const login = async (email: string, password: string): Promise<User> => {
    try {
      setLoading(true);
      setError(null);
      
      const loggedUser = await authOps.authenticateUser(email, password);
      setUser(loggedUser);
      
      const successMessage = formatAuthSuccessMessage('login');
      toast(successMessage);
      
      return loggedUser;
    } catch (error: any) {
      const errorMessage = createAuthErrorMessage(error, 'Error de autenticación');
      setError(errorMessage);
      const errorToast = formatAuthErrorMessage('login');
      toast({
        ...errorToast,
        description: errorMessage,
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string): Promise<User> => {
    try {
      setLoading(true);
      setError(null);
      
      const newUser = await authOps.registerUser(email, password, name);
      setUser(newUser);
      
      const successMessage = formatAuthSuccessMessage('register');
      toast(successMessage);
      
      return newUser;
    } catch (error: any) {
      const errorMessage = createAuthErrorMessage(error, 'Error en el registro');
      setError(errorMessage);
      const errorToast = formatAuthErrorMessage('register');
      toast({
        ...errorToast,
        description: errorMessage,
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      
      await authOps.signOutUser();
      setUser(null);
      
      const successMessage = formatAuthSuccessMessage('logout');
      toast(successMessage);
    } catch (error: any) {
      const errorMessage = createAuthErrorMessage(error, 'Error al cerrar sesión');
      setError(errorMessage);
      const errorToast = formatAuthErrorMessage('logout');
      toast({
        ...errorToast,
        description: errorMessage,
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    try {
      setError(null);
      
      await authOps.sendPasswordReset(email);
      
      toast({
        title: 'Email enviado',
        description: 'Te hemos enviado un enlace para restablecer tu contraseña',
      });
    } catch (error: any) {
      const errorMessage = createAuthErrorMessage(error, 'Error al enviar email');
      setError(errorMessage);
      const errorToast = formatAuthErrorMessage('reset');
      toast({
        ...errorToast,
        description: errorMessage,
        variant: 'destructive',
      });
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<User>): Promise<void> => {
    try {
      if (!user) throw new Error('No hay usuario autenticado');
      
      setLoading(true);
      setError(null);
      
      const updatedUser = await authOps.updateUserProfile(user, updates);
      setUser(updatedUser);
      
      const successMessage = formatAuthSuccessMessage('profile');
      toast(successMessage);
    } catch (error: any) {
      const errorMessage = createAuthErrorMessage(error, 'Error al actualizar perfil');
      setError(errorMessage);
      const errorToast = formatAuthErrorMessage('profile');
      toast({
        ...errorToast,
        description: errorMessage,
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async (): Promise<void> => {
    try {
      if (user) {
        const savedUser = authOps.getSessionManager().validateSession();
        if (savedUser) {
          setUser(savedUser);
        }
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  return {
    login,
    register,
    logout,
    resetPassword,
    updateProfile,
    refreshUser
  };
};
