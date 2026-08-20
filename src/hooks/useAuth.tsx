
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

interface User {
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
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (email: string, password: string, name: string) => Promise<User>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Simulación de usuario para desarrollo
  const mockUser: User = {
    id: '1',
    email: 'usuario@ejemplo.com',
    name: 'Usuario Demo',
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
      phone: '+34 600 000 000',
      company: 'Mi Empresa SL',
      address: 'Calle Ejemplo 123, Madrid',
      taxId: 'B12345678',
    }
  };

  useEffect(() => {
    // Simular verificación de sesión
    const checkSession = async () => {
      try {
        // Aquí se integraría con Supabase
        // const { data: { session } } = await supabase.auth.getSession();
        
        // Por ahora, simulamos que hay un usuario logueado
        const savedUser = localStorage.getItem('auth_user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    try {
      setLoading(true);
      
      // Simulación de login
      // En producción: await supabase.auth.signInWithPassword({ email, password });
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === 'demo@legalflow.com' && password === 'demo123') {
        const loggedUser = { ...mockUser, email };
        setUser(loggedUser);
        localStorage.setItem('auth_user', JSON.stringify(loggedUser));
        
        toast({
          title: 'Bienvenido',
          description: 'Has iniciado sesión correctamente',
        });
        
        return loggedUser;
      } else {
        throw new Error('Credenciales inválidas');
      }
    } catch (error: any) {
      toast({
        title: 'Error de autenticación',
        description: error.message || 'No se pudo iniciar sesión',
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
      
      // Simulación de registro
      // En producción: await supabase.auth.signUp({ email, password });
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser = { 
        ...mockUser, 
        email, 
        name,
        id: Date.now().toString() 
      };
      
      setUser(newUser);
      localStorage.setItem('auth_user', JSON.stringify(newUser));
      
      toast({
        title: 'Cuenta creada',
        description: 'Tu cuenta ha sido creada exitosamente',
      });
      
      return newUser;
    } catch (error: any) {
      toast({
        title: 'Error en el registro',
        description: error.message || 'No se pudo crear la cuenta',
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
      
      // En producción: await supabase.auth.signOut();
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUser(null);
      localStorage.removeItem('auth_user');
      
      toast({
        title: 'Sesión cerrada',
        description: 'Has cerrado sesión correctamente',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo cerrar la sesión',
        variant: 'destructive',
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string): Promise<void> => {
    try {
      // En producción: await supabase.auth.resetPasswordForEmail(email);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: 'Email enviado',
        description: 'Te hemos enviado un enlace para restablecer tu contraseña',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo enviar el email',
        variant: 'destructive',
      });
      throw error;
    }
  };

  const updateProfile = async (updates: Partial<User>): Promise<void> => {
    try {
      if (!user) throw new Error('No hay usuario autenticado');
      
      setLoading(true);
      
      // En producción: await supabase.auth.updateUser(updates);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('auth_user', JSON.stringify(updatedUser));
      
      toast({
        title: 'Perfil actualizado',
        description: 'Tus datos han sido actualizados correctamente',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'No se pudo actualizar el perfil',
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
        // En producción: refrescar datos del usuario desde Supabase
        const savedUser = localStorage.getItem('auth_user');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      }
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    resetPassword,
    updateProfile,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
