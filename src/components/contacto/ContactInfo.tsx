
import { Mail, Phone, MapPin, Clock, Users } from "lucide-react";

const ContactInfo = () => {
  return (
    <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl p-6 md:p-8 border border-gray-100 shadow-sm">
      <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
        Información de contacto
      </h2>
      
      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Phone className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Teléfono</h3>
            <p className="text-gray-600">+34 900 123 456</p>
            <p className="text-gray-600">+34 910 789 012</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Email</h3>
            <p className="text-gray-600">info@legalflow.com</p>
            <p className="text-gray-600">soporte@legalflow.com</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Dirección</h3>
            <p className="text-gray-600">
              Calle Principal 123<br />
              28001, Madrid<br />
              España
            </p>
          </div>
        </div>
        
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Horario de atención</h3>
            <p className="text-gray-600">
              Lunes a Viernes: 9:00 - 20:00<br />
              Sábados: 10:00 - 14:00
            </p>
          </div>
        </div>
        
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Atención al cliente</h3>
            <p className="text-gray-600">
              Nuestro equipo está disponible para responder a sus consultas y brindarle asesoramiento personalizado.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
