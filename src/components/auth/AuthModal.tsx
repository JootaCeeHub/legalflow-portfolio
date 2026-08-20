
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useAdvancedForm } from '@/hooks/useAdvancedForm';
import { loginSchema, registerSchema, LoginFormData, RegisterFormData } from '@/utils/validationSchemas';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';
import { z } from 'zod';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'register';
}

// Create a separate schema for forgot password
const forgotPasswordSchema = z.object({
  email: z.string().email('Email inválido').min(1, 'Email es requerido'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultMode = 'login'
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(defaultMode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { login, register, resetPassword } = useSupabaseAuth();

  const loginForm = useAdvancedForm<LoginFormData>({
    schema: loginSchema,
    onSubmit: async (data) => {
      await login(data.email, data.password);
      onClose();
    },
  });

  const registerForm = useAdvancedForm<RegisterFormData>({
    schema: registerSchema,
    onSubmit: async (data) => {
      await register(data.email, data.password, data.name);
      onClose();
    },
  });

  const forgotForm = useAdvancedForm<ForgotPasswordFormData>({
    schema: forgotPasswordSchema,
    onSubmit: async (data) => {
      await resetPassword(data.email);
      setMode('login');
    },
  });

  const handleSocialLogin = (provider: 'google' | 'microsoft') => {
    // Aquí se integraría con Supabase para login social
    console.log(`Social login with ${provider}`);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {mode === 'login' && 'Iniciar Sesión'}
                {mode === 'register' && 'Crear Cuenta'}
                {mode === 'forgot' && 'Recuperar Contraseña'}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {mode === 'login' && 'Accede a tu cuenta de LegalFlow'}
                {mode === 'register' && 'Únete a la plataforma legal más completa'}
                {mode === 'forgot' && 'Te enviaremos un enlace de recuperación'}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'login' && (
              <motion.form
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={loginForm.handleSubmit}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={loginForm.data.email || ''}
                    onChange={(e) => loginForm.setValue('email', e.target.value)}
                    onBlur={() => loginForm.setTouchedField('email')}
                  />
                  {loginForm.errors.email && (
                    <p className="text-sm text-red-600 mt-1">{loginForm.errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Tu contraseña"
                      value={loginForm.data.password || ''}
                      onChange={(e) => loginForm.setValue('password', e.target.value)}
                      onBlur={() => loginForm.setTouchedField('password')}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                  {loginForm.errors.password && (
                    <p className="text-sm text-red-600 mt-1">{loginForm.errors.password}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember" />
                    <Label htmlFor="remember" className="text-sm">
                      Recordarme
                    </Label>
                  </div>
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    onClick={() => setMode('forgot')}
                    className="p-0 h-auto"
                  >
                    ¿Olvidaste tu contraseña?
                  </Button>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loginForm.isSubmitting}
                >
                  {loginForm.isSubmitting ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                </Button>

                <div className="relative">
                  <Separator />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-sm text-gray-500">
                    o continúa con
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleSocialLogin('google')}
                  >
                    Google
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleSocialLogin('microsoft')}
                  >
                    Microsoft
                  </Button>
                </div>

                <p className="text-center text-sm text-gray-600">
                  ¿No tienes cuenta?{' '}
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setMode('register')}
                    className="p-0 h-auto font-medium text-primary"
                  >
                    Regístrate gratis
                  </Button>
                </p>
              </motion.form>
            )}

            {mode === 'register' && (
              <motion.form
                key="register"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={registerForm.handleSubmit}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Nombre completo
                  </Label>
                  <Input
                    id="name"
                    placeholder="Tu nombre completo"
                    value={registerForm.data.name || ''}
                    onChange={(e) => registerForm.setValue('name', e.target.value)}
                    onBlur={() => registerForm.setTouchedField('name')}
                  />
                  {registerForm.errors.name && (
                    <p className="text-sm text-red-600 mt-1">{registerForm.errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={registerForm.data.email || ''}
                    onChange={(e) => registerForm.setValue('email', e.target.value)}
                    onBlur={() => registerForm.setTouchedField('email')}
                  />
                  {registerForm.errors.email && (
                    <p className="text-sm text-red-600 mt-1">{registerForm.errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="password" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Mínimo 8 caracteres"
                      value={registerForm.data.password || ''}
                      onChange={(e) => registerForm.setValue('password', e.target.value)}
                      onBlur={() => registerForm.setTouchedField('password')}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                  {registerForm.errors.password && (
                    <p className="text-sm text-red-600 mt-1">{registerForm.errors.password}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="flex items-center gap-2">
                    <Lock className="w-4 h-4" />
                    Confirmar contraseña
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Repite tu contraseña"
                      value={registerForm.data.confirmPassword || ''}
                      onChange={(e) => registerForm.setValue('confirmPassword', e.target.value)}
                      onBlur={() => registerForm.setTouchedField('confirmPassword')}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                  {registerForm.errors.confirmPassword && (
                    <p className="text-sm text-red-600 mt-1">{registerForm.errors.confirmPassword}</p>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="acceptTerms"
                    checked={registerForm.data.acceptTerms || false}
                    onCheckedChange={(checked) => registerForm.setValue('acceptTerms', checked)}
                  />
                  <Label htmlFor="acceptTerms" className="text-sm">
                    Acepto los{' '}
                    <a href="/terminos" className="text-primary hover:underline">
                      términos y condiciones
                    </a>{' '}
                    y la{' '}
                    <a href="/privacidad" className="text-primary hover:underline">
                      política de privacidad
                    </a>
                  </Label>
                </div>
                {registerForm.errors.acceptTerms && (
                  <p className="text-sm text-red-600">{registerForm.errors.acceptTerms}</p>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={registerForm.isSubmitting}
                >
                  {registerForm.isSubmitting ? 'Creando cuenta...' : 'Crear Cuenta'}
                </Button>

                <p className="text-center text-sm text-gray-600">
                  ¿Ya tienes cuenta?{' '}
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setMode('login')}
                    className="p-0 h-auto font-medium text-primary"
                  >
                    Inicia sesión
                  </Button>
                </p>
              </motion.form>
            )}

            {mode === 'forgot' && (
              <motion.form
                key="forgot"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={forgotForm.handleSubmit}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={forgotForm.data.email || ''}
                    onChange={(e) => forgotForm.setValue('email', e.target.value)}
                    onBlur={() => forgotForm.setTouchedField('email')}
                  />
                  {forgotForm.errors.email && (
                    <p className="text-sm text-red-600 mt-1">{forgotForm.errors.email}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={forgotForm.isSubmitting}
                >
                  {forgotForm.isSubmitting ? 'Enviando...' : 'Enviar Enlace'}
                </Button>

                <p className="text-center text-sm text-gray-600">
                  ¿Recordaste tu contraseña?{' '}
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setMode('login')}
                    className="p-0 h-auto font-medium text-primary"
                  >
                    Volver al inicio de sesión
                  </Button>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthModal;
