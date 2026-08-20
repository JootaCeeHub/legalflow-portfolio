
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Search, MapPin, Star, Filter, UserRound } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import LawyerProfile from "@/components/directory/LawyerProfile";
import { Badge } from "@/components/ui/badge";

const Directorio = () => {
  const [selectedLawyer, setSelectedLawyer] = useState<number | null>(null);
  
  const lawyers = [
    {
      id: 1,
      name: "Ana Martínez",
      specialty: "Derecho Mercantil",
      location: "Madrid, Centro",
      rating: 4.8,
      reviews: 124,
      experience: 12,
      cases: 345,
      fees: "Desde 120€/hora",
      availability: "Lun-Vie, 9-18h",
      expertise: ["Fusiones y Adquisiciones", "Contratos Comerciales", "Startups", "Propiedad Industrial"],
      education: ["Licenciatura en Derecho, Universidad Complutense", "Máster en Derecho de los Negocios, IE Law School"],
      languages: ["Español", "Inglés", "Francés"],
      description: "Especializada en asesoramiento a empresas tecnológicas y startups con más de 12 años de experiencia en el sector. He gestionado más de 300 casos relacionados con fusiones, adquisiciones y derecho mercantil internacional.",
      contact: {
        phone: "+34 612 345 678",
        email: "amartinez@legalflow.com",
        website: "ana-martinez.legalflow.com"
      }
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      specialty: "Derecho Civil",
      location: "Barcelona, Eixample",
      rating: 4.9,
      reviews: 89,
      experience: 15,
      cases: 410,
      fees: "Desde 100€/hora",
      availability: "Lun-Vie, 10-19h",
      expertise: ["Derecho de Familia", "Herencias", "Contratos", "Mediación"],
      education: ["Licenciatura en Derecho, Universidad de Barcelona", "Doctorado en Derecho Civil"],
      languages: ["Español", "Catalán", "Inglés"],
      description: "Abogado con amplia experiencia en derecho de familia y sucesiones. Especializado en mediación familiar y resolución alternativa de conflictos. Profesor asociado en la Universidad de Barcelona.",
      contact: {
        phone: "+34 623 456 789",
        email: "crodriguez@legalflow.com"
      }
    },
    {
      id: 3,
      name: "Laura Sánchez",
      specialty: "Propiedad Intelectual",
      location: "Valencia, Centro",
      rating: 4.7,
      reviews: 156,
      experience: 8,
      cases: 230,
      fees: "Desde 110€/hora",
      availability: "Lun-Jue, 9-17h",
      expertise: ["Derechos de Autor", "Patentes", "Marcas", "Entretenimiento Digital"],
      education: ["Grado en Derecho, Universidad de Valencia", "Máster en Propiedad Intelectual, ESADE"],
      languages: ["Español", "Inglés", "Italiano"],
      description: "Especialista en protección de derechos de autor y propiedad intelectual en entornos digitales. He representado a artistas, desarrolladores de software y empresas tecnológicas en más de 200 casos de éxito.",
      contact: {
        phone: "+34 634 567 890",
        email: "lsanchez@legalflow.com",
        website: "laura-sanchez.legalflow.com"
      }
    }
  ];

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
            <Users className="w-8 h-8 text-primary" aria-hidden="true" />
            <h1 className="text-2xl font-bold text-gray-900">Directorio Legal</h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" aria-hidden="true" />
              <Input
                placeholder="Buscar abogados por nombre o especialidad..."
                className="pl-10"
                aria-label="Buscar abogados"
              />
            </div>
            <Button variant="outline" className="gap-2 w-full sm:w-auto">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Filtrar por ubicación</span>
            </Button>
            <Button variant="outline" className="gap-2 w-full sm:w-auto">
              <Filter className="w-4 h-4" aria-hidden="true" />
              <span>Más filtros</span>
            </Button>
          </div>

          {selectedLawyer !== null ? (
            <div className="mb-6">
              <Button 
                variant="ghost" 
                className="mb-4" 
                onClick={() => setSelectedLawyer(null)}
                aria-label="Volver al listado de abogados"
              >
                ← Volver al listado
              </Button>
              <LawyerProfile {...lawyers.find(l => l.id === selectedLawyer)!} />
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {lawyers.map((lawyer) => (
                <motion.div
                  key={lawyer.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-all"
                  tabIndex={0}
                  role="button"
                  aria-label={`Ver perfil de ${lawyer.name}`}
                  onClick={() => setSelectedLawyer(lawyer.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setSelectedLawyer(lawyer.id);
                    }
                  }}
                >
                  <div className="flex items-start">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-xl font-medium text-primary mr-4">
                      <UserRound className="w-8 h-8" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-gray-900">{lawyer.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" aria-hidden="true" />
                          <span className="text-sm font-medium" aria-label={`Calificación ${lawyer.rating} de 5`}>{lawyer.rating}</span>
                        </div>
                      </div>
                      <p className="text-primary font-medium mb-2">{lawyer.specialty}</p>
                      <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                        <MapPin className="w-4 h-4" aria-hidden="true" />
                        <span>{lawyer.location}</span>
                      </div>
                      <p className="text-sm text-gray-500" aria-label={`${lawyer.reviews} reseñas de clientes`}>{lawyer.reviews} reseñas</p>

                      {lawyer.expertise && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {lawyer.expertise.slice(0, 2).map((exp, idx) => (
                            <Badge key={idx} variant="outline" className="bg-accent/50 text-xs">{exp}</Badge>
                          ))}
                          {lawyer.expertise.length > 2 && (
                            <Badge variant="outline" className="bg-gray-100 text-xs">+{lawyer.expertise.length - 2}</Badge>
                          )}
                        </div>
                      )}
                      
                      <Button className="w-full mt-4">
                        Ver perfil completo
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Directorio;
