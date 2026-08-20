
import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface MenuItem {
  name: string;
  path: string;
  description: string;
  icon?: LucideIcon;
}

interface NavDropdownMenuProps {
  title: string;
  items: MenuItem[];
  hasIcons?: boolean;
  columns?: number;
  width?: string;
}

const NavDropdownMenu = ({ 
  title, 
  items, 
  hasIcons = false, 
  columns = 1,
  width = "400px"
}: NavDropdownMenuProps) => {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="font-medium text-gray-700 hover:text-primary transition-colors duration-200">
        {title}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white shadow-xl border border-gray-100 rounded-xl p-6"
          style={{ width }}
        >
          <div className={`grid ${columns === 2 ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
            {items.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <Link
                  to={item.path}
                  className={`flex ${hasIcons ? "items-center gap-3" : "flex-col gap-2"} p-4 hover:bg-gray-50 rounded-lg transition-all duration-200 group hover:shadow-sm border border-transparent hover:border-gray-100`}
                >
                  {hasIcons && item.icon && (
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                  )}
                  <div className={hasIcons ? "flex flex-col" : ""}>
                    <span className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">
                      {item.name}
                    </span>
                    <span className="text-xs text-gray-600 leading-relaxed mt-1">
                      {item.description}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
};

export default NavDropdownMenu;
