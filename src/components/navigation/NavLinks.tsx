
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const NavLinks = () => {
  const location = useLocation();
  
  const linkVariants = {
    hover: { y: -2, transition: { duration: 0.2 } },
    tap: { y: 0 }
  };
  
  return (
    <div className="flex items-center space-x-8">
      <motion.div variants={linkVariants} whileHover="hover" whileTap="tap">
        <Link
          to="/nosotros"
          className={`font-medium transition-all duration-200 hover:text-primary relative group ${
            location.pathname === "/nosotros" ? "text-primary" : "text-gray-700"
          }`}
        >
          Nosotros
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </motion.div>

      <motion.div variants={linkVariants} whileHover="hover" whileTap="tap">
        <Link
          to="/contacto"
          className={`font-medium transition-all duration-200 hover:text-primary relative group ${
            location.pathname === "/contacto" ? "text-primary" : "text-gray-700"
          }`}
        >
          Contacto
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </Link>
      </motion.div>
    </div>
  );
};

export default NavLinks;
