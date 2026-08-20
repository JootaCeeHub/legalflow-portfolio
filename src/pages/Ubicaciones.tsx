
import { motion } from "framer-motion";
import { MapPin, Building2, Banknote, Scale, Shield, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import EnhancedMap from "@/components/maps/EnhancedMap";
import { useAppContext } from "@/contexts/AppContext";
import { analyticsService } from "@/services/analyticsService";

const Ubicaciones = () => {
  const { dispatch } = useAppContext();

  const locations = [
    {
      id: '1',
      name: "Notaría García & Asociados",
      type: "notary" as const,
      address: "Av. Principal 123",
      lat: 40.7128,
      lng: -74.0060,
    },
    {
      id: '2',
      name: "Banco Nacional Central",
      type: "bank" as const,
      address: "Plaza Financiera 456",
      lat: 40.7589,
      lng: -73.9851,
    },
    {
      id: '3',
      name: "Comisaría Central",
      type: "police" as const,
      address: "Calle Seguridad 789",
      lat: 40.7282,
      lng: -73.7949,
    },
  ];

  const handleLocationSelect = (location: any) => {
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        type: 'info',
        title: 'Ubicación seleccionada',
        message: `Ubicación seleccionada: ${location.name}`,
        priority: 'low',
        category: 'general'
      }
    });

    analyticsService.trackEvent({
      event: 'location_selected',
      category: 'Locations',
      action: 'select',
      label: location.name
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-gray-900">Ubicaciones de Servicios Legales</h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <EnhancedMap 
                  locations={locations}
                  onLocationSelect={handleLocationSelect}
                  height="600px"
                />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-semibold text-gray-900">Ubicaciones Cercanas</h2>
              <div className="space-y-3">
                {locations.map((location) => (
                  <motion.div
                    key={location.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleLocationSelect(location)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        {location.type === 'notary' && <Scale className="w-5 h-5 text-primary" />}
                        {location.type === 'bank' && <Banknote className="w-5 h-5 text-primary" />}
                        {location.type === 'police' && <Shield className="w-5 h-5 text-primary" />}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{location.name}</h3>
                        <p className="text-sm text-gray-500">{location.address}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Ubicaciones;
