
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { LogIn, User, LogOut } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";
import { useSupabaseAuth } from "@/hooks/useSupabaseAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const LoginButton = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, logout, loading, clearError } = useSupabaseAuth();

  console.log('LoginButton render - user:', user, 'loading:', loading);

  const handleLogout = async () => {
    try {
      clearError();
      await logout();
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const handleOpenModal = () => {
    console.log('Opening auth modal');
    clearError();
    setShowAuthModal(true);
  };

  if (loading) {
    return (
      <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
    );
  }

  if (user) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-primary text-white">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </motion.div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <div className="flex flex-col space-y-1 p-2">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
            {user.subscription && (
              <p className="text-xs text-primary font-medium capitalize">
                Plan {user.subscription}
              </p>
            )}
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <a href="/dashboard" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Dashboard
            </a>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <a href="/configuracion" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Perfil
            </a>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="flex items-center gap-2 text-red-600"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button 
          onClick={handleOpenModal}
          className="bg-primary text-white hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200 font-medium px-6 py-2.5 rounded-lg"
          aria-label="Iniciar sesión en la plataforma"
        >
          <LogIn className="w-4 h-4 mr-2" />
          Iniciar Sesión
        </Button>
      </motion.div>
      
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
        />
      )}
    </>
  );
};

export default LoginButton;
