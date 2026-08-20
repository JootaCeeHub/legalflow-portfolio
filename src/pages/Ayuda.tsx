
import { motion } from "framer-motion";
import { 
  Book, 
  GraduationCap, 
  VideoIcon, 
  MessageCircle, 
  FileText, 
  PenTool, 
  ClipboardCheck,
  Shield,
  Rocket,
  PlayCircle,
  ArrowRight,
  CheckCircle2,
  Star
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Ayuda = () => {
  const features = [
    {
      icon: FileText,
      title: "Gestión Documental",
      description: "Organiza y gestiona todos tus documentos legales en un solo lugar. Mantén un registro digital seguro y accesible.",
      benefits: [
        "Almacenamiento seguro en la nube",
        "Organización por categorías y etiquetas",
        "Búsqueda avanzada de documentos",
        "Control de versiones"
      ]
    },
    {
      icon: PenTool,
      title: "Firma Digital",
      description: "Firma documentos legalmente válidos desde cualquier dispositivo. Ahorra tiempo y papel.",
      benefits: [
        "Firma electrónica avanzada",
        "Validez legal garantizada",
        "Múltiples firmantes",
        "Seguimiento en tiempo real"
      ]
    },
    {
      icon: ClipboardCheck,
      title: "Gestión de Trámites",
      description: "Automatiza y hace seguimiento a tus procesos legales. Nunca pierdas un plazo importante.",
      benefits: [
        "Recordatorios automáticos",
        "Flujos de trabajo personalizados",
        "Dashboard de seguimiento",
        "Notificaciones importantes"
      ]
    },
    {
      icon: Shield,
      title: "Cumplimiento Legal",
      description: "Mantén tu empresa al día con las regulaciones y requerimientos legales.",
      benefits: [
        "Actualizaciones regulatorias",
        "Checklist de cumplimiento",
        "Auditoría de documentos",
        "Reportes de compliance"
      ]
    }
  ];

  const tutorials = [
    {
      title: "Primeros pasos",
      videos: [
        "Configuración inicial de tu cuenta",
        "Tour por la plataforma",
        "Subir tu primer documento",
        "Realizar tu primera firma digital"
      ]
    },
    {
      title: "Gestión documental avanzada",
      videos: [
        "Organización efectiva de documentos",
        "Usar plantillas y automatización",
        "Compartir y colaborar en documentos",
        "Control de acceso y permisos"
      ]
    },
    {
      title: "Firma digital profesional",
      videos: [
        "Tipos de firmas digitales",
        "Proceso de firma múltiple",
        "Verificación y validación",
        "Mejores prácticas de seguridad"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">
              Centro de Ayuda LegalFlow
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubre cómo LegalFlow puede transformar tu gestión legal digital
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Button size="lg" className="gap-2">
                <GraduationCap className="w-5 h-5" />
                Comenzar Tutorial
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <MessageCircle className="w-5 h-5" />
                Contactar Soporte
              </Button>
            </div>
          </div>

          {/* Main Tabs */}
          <Tabs defaultValue="features" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="features">Características</TabsTrigger>
              <TabsTrigger value="tutorials">Tutoriales</TabsTrigger>
              <TabsTrigger value="guides">Guías</TabsTrigger>
              <TabsTrigger value="support">Soporte</TabsTrigger>
            </TabsList>

            {/* Features Content */}
            <TabsContent value="features">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <feature.icon className="w-5 h-5 text-primary" />
                          {feature.title}
                        </CardTitle>
                        <CardDescription>{feature.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {feature.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                        <Button variant="link" className="mt-4 gap-2">
                          Aprender más <ArrowRight className="w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            {/* Tutorials Content */}
            <TabsContent value="tutorials">
              <div className="space-y-6">
                {tutorials.map((section, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle>{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {section.videos.map((video, i) => (
                          <Button
                            key={i}
                            variant="outline"
                            className="justify-start gap-3 h-auto py-4"
                          >
                            <PlayCircle className="w-5 h-5 text-primary" />
                            <div className="text-left">
                              <p className="font-medium">{video}</p>
                              <p className="text-sm text-gray-500">5 min</p>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Guides Content */}
            <TabsContent value="guides">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Rocket className="w-5 h-5" />
                      Guía de Inicio Rápido
                    </CardTitle>
                    <CardDescription>
                      Comienza a usar LegalFlow en minutos
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium">
                            {i + 1}
                          </div>
                          <span className="text-sm text-gray-600">
                            Paso {i + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full">Comenzar</Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Book className="w-5 h-5" />
                      Documentación
                    </CardTitle>
                    <CardDescription>
                      Recursos técnicos y guías detalladas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible>
                      <AccordionItem value="1">
                        <AccordionTrigger>Configuración</AccordionTrigger>
                        <AccordionContent>
                          Guías paso a paso para configurar tu cuenta y preferencias.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="2">
                        <AccordionTrigger>Gestión Documental</AccordionTrigger>
                        <AccordionContent>
                          Aprende a organizar y gestionar tus documentos eficientemente.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="3">
                        <AccordionTrigger>Firma Digital</AccordionTrigger>
                        <AccordionContent>
                          Todo sobre el proceso de firma electrónica y su validez legal.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="w-5 h-5" />
                      Mejores Prácticas
                    </CardTitle>
                    <CardDescription>
                      Optimiza tu uso de LegalFlow
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-primary/5">
                        <h4 className="font-medium text-primary">Organización</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Tips para mantener tus documentos organizados
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/5">
                        <h4 className="font-medium text-primary">Seguridad</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Recomendaciones de seguridad y privacidad
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/5">
                        <h4 className="font-medium text-primary">Colaboración</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Cómo trabajar en equipo efectivamente
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Support Content */}
            <TabsContent value="support">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Contacto Directo</CardTitle>
                    <CardDescription>
                      Ponte en contacto con nuestro equipo de soporte
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full gap-2">
                      <MessageCircle className="w-4 h-4" />
                      Chat en Vivo
                    </Button>
                    <Button variant="outline" className="w-full gap-2">
                      <VideoIcon className="w-4 h-4" />
                      Videollamada
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recursos Adicionales</CardTitle>
                    <CardDescription>
                      Encuentra respuestas rápidas a tus preguntas
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full justify-between">
                      Preguntas Frecuentes
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" className="w-full justify-between">
                      Base de Conocimientos
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" className="w-full justify-between">
                      Comunidad
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
};

export default Ayuda;
