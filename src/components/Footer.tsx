
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-md bg-primary text-white flex items-center justify-center font-serif text-xl">L</div>
              <span className="text-xl font-serif font-semibold text-primary">LegalFlow</span>
            </Link>
            <p className="text-gray-600 mb-6">
              Soluciones jurídicas digitales inteligentes para particulares y empresas.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-gray-700">+34 900 123 456</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-gray-700">info@legalflow.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-gray-700">
                  Calle Principal 123<br />
                  28001, Madrid
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-gray-900 font-medium mb-4">Servicios</h3>
            <ul className="space-y-2">
              <li><Link to="/firma-digital" className="text-gray-600 hover:text-primary">Firma Digital</Link></li>
              <li><Link to="/asistente" className="text-gray-600 hover:text-primary">Asistente Legal IA</Link></li>
              <li><Link to="/directorio" className="text-gray-600 hover:text-primary">Directorio Legal</Link></li>
              <li><Link to="/consultoria" className="text-gray-600 hover:text-primary">Consultoría</Link></li>
              <li><Link to="/pagos" className="text-gray-600 hover:text-primary">Pagos Seguros</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-gray-900 font-medium mb-4">Soluciones</h3>
            <ul className="space-y-2">
              <li><Link to="/empresas" className="text-gray-600 hover:text-primary">Para Empresas</Link></li>
              <li><Link to="/profesionales" className="text-gray-600 hover:text-primary">Para Profesionales</Link></li>
              <li><Link to="/particulares" className="text-gray-600 hover:text-primary">Para Particulares</Link></li>
              <li><Link to="/sectores" className="text-gray-600 hover:text-primary">Sectores Específicos</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-gray-900 font-medium mb-4">Empresa</h3>
            <ul className="space-y-2">
              <li><Link to="/nosotros" className="text-gray-600 hover:text-primary">Sobre Nosotros</Link></li>
              <li><Link to="/contacto" className="text-gray-600 hover:text-primary">Contacto</Link></li>
              <li><Link to="/blog" className="text-gray-600 hover:text-primary">Blog</Link></li>
              <li><Link to="/prensa" className="text-gray-600 hover:text-primary">Sala de Prensa</Link></li>
              <li><Link to="/trabaja" className="text-gray-600 hover:text-primary">Trabaja con Nosotros</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 mt-8 flex flex-col md:flex-row justify-between">
          <p className="text-gray-500 text-sm">
            © {currentYear} LegalFlow. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacidad" className="text-gray-500 hover:text-primary text-sm">Política de Privacidad</Link>
            <Link to="/terminos" className="text-gray-500 hover:text-primary text-sm">Términos de Servicio</Link>
            <Link to="/cookies" className="text-gray-500 hover:text-primary text-sm">Política de Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
