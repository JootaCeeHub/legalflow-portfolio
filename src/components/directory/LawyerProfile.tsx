
import React from 'react';
import { motion } from "framer-motion";
import { Star, MapPin, Award, Clock, FileText, Phone, Mail, Globe, Calendar, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface LawyerProfileProps {
  id: number;
  name: string;
  specialty: string;
  image?: string;
  location: string;
  rating: number;
  reviews: number;
  education?: string[];
  languages?: string[];
  experience?: number;
  description?: string;
  cases?: number;
  fees?: string;
  availability?: string;
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };
  expertise?: string[];
}

const LawyerProfile: React.FC<LawyerProfileProps> = ({
  name,
  specialty,
  image,
  location,
  rating,
  reviews,
  education,
  languages,
  experience,
  description,
  cases,
  fees,
  availability,
  contact,
  expertise
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <div className="md:flex">
        <div className="md:w-1/3">
          <div className="aspect-[3/4] relative">
            <img 
              src={image || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80"} 
              alt={`Fotografía de ${name}`} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="p-6 md:w-2/3">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h2 className="text-2xl font-serif font-bold text-gray-900">{name}</h2>
              <p className="text-primary font-semibold">{specialty}</p>
            </div>
            <div className="flex items-center mt-2 md:mt-0">
              <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-medium">{rating}</span>
                <span className="text-sm text-gray-500">({reviews} reseñas)</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4 text-gray-500">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>

          {description && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Sobre mí</h3>
              <p className="text-gray-700">{description}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {experience && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Experiencia</p>
                  <p className="font-medium">{experience} años</p>
                </div>
              </div>
            )}

            {cases && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Casos</p>
                  <p className="font-medium">+{cases} resueltos</p>
                </div>
              </div>
            )}

            {fees && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Honorarios</p>
                  <p className="font-medium">{fees}</p>
                </div>
              </div>
            )}

            {availability && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Disponibilidad</p>
                  <p className="font-medium">{availability}</p>
                </div>
              </div>
            )}
          </div>

          {(expertise && expertise.length > 0) && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Especialidades</h3>
              <div className="flex flex-wrap gap-2">
                {expertise.map((skill, index) => (
                  <Badge key={index} variant="outline" className="bg-accent/50">{skill}</Badge>
                ))}
              </div>
            </div>
          )}

          {(education && education.length > 0) && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Formación</h3>
              <ul className="space-y-1">
                {education.map((edu, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(languages && languages.length > 0) && (
            <div className="mb-6">
              <h3 className="text-lg font-medium mb-2">Idiomas</h3>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 rounded-full text-sm">{lang}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4 mt-6">
            <Button className="flex-1">Contactar</Button>
            <Button variant="outline" className="flex-1">Agendar cita</Button>
          </div>

          {contact && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-medium mb-3">Información de contacto</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {contact.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <span>{contact.phone}</span>
                  </div>
                )}
                {contact.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <span>{contact.email}</span>
                  </div>
                )}
                {contact.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-primary" />
                    <span>{contact.website}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LawyerProfile;
