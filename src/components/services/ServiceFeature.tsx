
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ServiceFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
  className?: string;
  actionText?: string;
  actionLink?: string;
  highlight?: boolean;
}

const ServiceFeature = ({ 
  icon, 
  title, 
  description, 
  delay = 0, 
  className,
  actionText,
  actionLink,
  highlight = false
}: ServiceFeatureProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "p-6 bg-white border rounded-xl shadow-sm transition-all hover:shadow-md", 
        highlight ? "border-primary/30" : "border-gray-100",
        className
      )}
    >
      <div className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center mb-4",
        highlight ? "bg-primary/20" : "bg-primary/10"
      )}>
        {icon}
      </div>
      <h3 className="text-xl font-serif font-semibold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      
      {actionText && actionLink && (
        <div className="mt-2">
          <Button 
            variant={highlight ? "default" : "outline"} 
            size="sm" 
            className="mt-2"
            asChild
          >
            <Link to={actionLink}>
              {actionText}
            </Link>
          </Button>
        </div>
      )}
    </motion.div>
  );
};

export default ServiceFeature;
