
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ServiceHeaderProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  actionText?: string;
  actionLink?: string;
  secondaryActionText?: string;
  secondaryActionLink?: string;
  backgroundPattern?: boolean;
}

const ServiceHeader = ({ 
  title, 
  description, 
  icon, 
  actionText,
  actionLink,
  secondaryActionText,
  secondaryActionLink,
  backgroundPattern = false
}: ServiceHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`mb-10 p-8 rounded-2xl ${backgroundPattern ? 'bg-accent/20 relative overflow-hidden' : ''}`}
    >
      {backgroundPattern && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -left-24 w-64 h-64 rounded-full bg-primary/30" />
          <div className="absolute top-20 right-10 w-40 h-40 rounded-full bg-gold-light/50" />
          <div className="absolute bottom-10 left-1/2 w-32 h-32 rounded-full bg-primary/20" />
        </div>
      )}
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            {icon}
          </div>
          <h1 className="text-3xl font-serif font-bold text-gray-900">{title}</h1>
        </div>
        <p className="text-lg text-gray-600 mt-2 max-w-3xl">
          {description}
        </p>
        
        {(actionText || secondaryActionText) && (
          <div className="flex flex-wrap gap-4 mt-6">
            {actionText && actionLink && (
              <Button asChild>
                <Link to={actionLink}>{actionText}</Link>
              </Button>
            )}
            
            {secondaryActionText && secondaryActionLink && (
              <Button variant="outline" asChild>
                <Link to={secondaryActionLink}>{secondaryActionText}</Link>
              </Button>
            )}
          </div>
        )}
        
        <div className="w-20 h-1 bg-primary/20 mt-5"></div>
      </div>
    </motion.div>
  );
};

export default ServiceHeader;
