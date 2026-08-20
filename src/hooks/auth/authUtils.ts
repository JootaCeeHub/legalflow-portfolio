
import { User } from './types';

export const createAuthErrorMessage = (error: any, defaultMessage: string): string => {
  return error.message || defaultMessage;
};

export const validateUserSession = (user: User | null): boolean => {
  return !!user;
};

export const formatAuthSuccessMessage = (action: 'login' | 'register' | 'logout' | 'profile'): { title: string; description: string } => {
  const messages = {
    login: { title: 'Bienvenido', description: 'Has iniciado sesión correctamente' },
    register: { title: 'Cuenta creada', description: 'Tu cuenta ha sido creada exitosamente' },
    logout: { title: 'Sesión cerrada', description: 'Has cerrado sesión correctamente' },
    profile: { title: 'Perfil actualizado', description: 'Tus datos han sido actualizados correctamente' }
  };
  
  return messages[action];
};

export const formatAuthErrorMessage = (action: 'login' | 'register' | 'logout' | 'profile' | 'reset'): { title: string; description: string } => {
  const messages = {
    login: { title: 'Error de autenticación', description: 'Error de autenticación' },
    register: { title: 'Error en el registro', description: 'Error en el registro' },
    logout: { title: 'Error', description: 'Error al cerrar sesión' },
    profile: { title: 'Error', description: 'Error al actualizar perfil' },
    reset: { title: 'Error', description: 'Error al enviar email' }
  };
  
  return messages[action];
};
