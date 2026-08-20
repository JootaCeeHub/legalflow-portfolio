
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/ui/loading-spinner";

interface ContactFormSubmitButtonProps {
  isSubmitting: boolean;
}

const ContactFormSubmitButton = ({ isSubmitting }: ContactFormSubmitButtonProps) => {
  return (
    <div className="flex items-center justify-between pt-4">
      <p className="text-sm text-gray-500">
        Todos los campos marcados son obligatorios
      </p>
      <Button 
        type="submit" 
        disabled={isSubmitting}
        className="bg-primary text-white hover:bg-primary/90 px-6"
      >
        {isSubmitting ? (
          <div className="flex items-center gap-2">
            <LoadingSpinner size="sm" color="text-white" />
            Enviando...
          </div>
        ) : (
          <>
            Enviar mensaje
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>
    </div>
  );
};

export default ContactFormSubmitButton;
