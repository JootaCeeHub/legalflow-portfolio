
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NavLogo = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Link 
        to="/" 
        className="flex items-center gap-3 group" 
        aria-label="LegalFlow página de inicio"
      >
        <motion.div 
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-white flex items-center justify-center font-serif text-xl shadow-md group-hover:shadow-lg transition-shadow duration-200" 
          aria-hidden="true"
          whileHover={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.5 }}
        >
          L
        </motion.div>
        <span className="text-2xl font-serif font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
          LegalFlow
        </span>
      </Link>
    </motion.div>
  );
};

export default NavLogo;
