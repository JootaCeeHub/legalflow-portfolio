
import { useState, useEffect } from "react";
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const ContactMap = () => {
  const [mapLoaded, setMapLoaded] = useState(false);
  
  useEffect(() => {
    // Simular la carga de un mapa (en producción usaríamos una API key real)
    // Para una implementación real, necesitaríamos una API key de Mapbox
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
      <div className="relative w-full h-[300px] bg-gray-100 flex items-center justify-center">
        {!mapLoaded ? (
          <div className="text-gray-500">Cargando mapa...</div>
        ) : (
          <>
            {/* En una implementación real, aquí renderizaríamos el mapa de Mapbox */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="absolute inset-0 opacity-30 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-3.7038,40.4168,13,0/600x400?access_token=pk.placeholder')]"></div>
            </div>
            
            {/* Pin de localización */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-6 h-6 rounded-full bg-primary border-2 border-white shadow-lg"></div>
              <div className="w-32 bg-white rounded-lg shadow-lg p-2 mt-2 text-center text-sm">
                LegalFlow Madrid
              </div>
            </div>
            
            {/* Nota sobre API key */}
            <div className="absolute bottom-2 right-2 bg-white/80 rounded px-2 py-1 text-xs">
              Vista previa del mapa
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactMap;
