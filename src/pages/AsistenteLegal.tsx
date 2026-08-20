
import { motion } from "framer-motion";
import { Brain, MessageCircle, FileText, Zap, Shield, Clock, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import QueryInterface from "@/components/asistente-legal/QueryInterface";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { legalAssistantService, LegalQuery, LegalResponse, LegalTemplate } from "@/services/legalAssistantService";
import { usePermission } from "@/hooks/useRBAC";
import { PERMISSIONS } from "@/services/rbac";
import { useState, useEffect } from "react";

const AsistenteLegal = () => {
  const { toast } = useToast();
  const canUseBasic = usePermission(PERMISSIONS.LEGAL_ASSISTANT_USE);
  const canUseAdvanced = usePermission(PERMISSIONS.LEGAL_ASSISTANT_ADVANCED);
  
  const [loading, setLoading] = useState(false);
  const [lastResponse, setLastResponse] = useState<LegalResponse>();
  const [templates, setTemplates] = useState<LegalTemplate[]>([]);
  const [queryHistory, setQueryHistory] = useState<LegalQuery[]>([]);

  useEffect(() => {
    loadTemplates();
    loadQueryHistory();
  }, []);

  const loadTemplates = async () => {
    const templatesData = await legalAssistantService.getLegalTemplates();
    setTemplates(templatesData);
  };

  const loadQueryHistory = async () => {
    const { queries } = await legalAssistantService.getQueryHistory(5);
    setQueryHistory(queries);
  };

  const handleSubmitQuery = async (query: LegalQuery) => {
    if (!canUseBasic) {
      toast({
        title: "Acceso restringido",
        description: "No tienes permisos para usar el asistente legal",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    setLastResponse(undefined);
    
    try {
      const result = await legalAssistantService.processLegalQuery(query);
      
      if (result.success && result.response) {
        setLastResponse(result.response);
        toast({
          title: "Consulta procesada",
          description: "El asistente legal ha analizado tu consulta",
        });
        // Reload history
        loadQueryHistory();
      } else {
        throw new Error(result.error || 'Error al procesar la consulta');
      }
    } catch (error) {
      toast({
        title: "Error del asistente",
        description: error instanceof Error ? error.message : 'Error desconocido',
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateDocument = async (templateId: string) => {
    if (!canUseAdvanced) {
      toast({
        title: "Función premium",
        description: "La generación de documentos requiere una suscripción premium",
        variant: "destructive"
      });
      return;
    }

    // This would open a modal with the template form
    toast({
      title: "Función en desarrollo",
      description: "La generación de documentos estará disponible próximamente",
    });
  };

  const features = [
    {
      icon: Brain,
      title: "IA Especializada",
      description: "Inteligencia artificial entrenada en derecho español y europeo"
    },
    {
      icon: Shield,
      title: "Información Confiable",
      description: "Respuestas basadas en legislación oficial y jurisprudencia actualizada"
    },
    {
      icon: Clock,
      title: "Respuestas Rápidas",
      description: "Obtén respuestas a tus consultas legales en segundos"
    },
    {
      icon: BookOpen,
      title: "Base de Conocimiento",
      description: "Acceso a miles de casos, leyes y regulaciones"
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
            <Brain className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Asistente Legal IA</h1>
              <p className="text-gray-600">Consulta legal inteligente las 24 horas del día</p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <feature.icon className="w-6 h-6 text-primary" />
                      <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Tabs defaultValue="query" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="query" disabled={!canUseBasic}>
                <MessageCircle className="w-4 h-4 mr-2" />
                Consultar
              </TabsTrigger>
              <TabsTrigger value="templates" disabled={!canUseAdvanced}>
                <FileText className="w-4 h-4 mr-2" />
                Plantillas
              </TabsTrigger>
              <TabsTrigger value="history">
                <Clock className="w-4 h-4 mr-2" />
                Historial
              </TabsTrigger>
              <TabsTrigger value="help">
                <BookOpen className="w-4 h-4 mr-2" />
                Ayuda
              </TabsTrigger>
            </TabsList>

            <TabsContent value="query" className="space-y-6">
              <QueryInterface
                onSubmitQuery={handleSubmitQuery}
                loading={loading}
                lastResponse={lastResponse}
              />
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              {!canUseAdvanced ? (
                <Card className="border-yellow-200 bg-yellow-50">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <Zap className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                        Función Premium
                      </h3>
                      <p className="text-yellow-800 mb-4">
                        Las plantillas legales están disponibles con una suscripción premium
                      </p>
                      <Button>Actualizar Plan</Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Plantillas Legales</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {templates.map((template) => (
                          <Card key={template.id} className="hover:shadow-md transition-shadow">
                            <CardContent className="p-4">
                              <div className="space-y-3">
                                <div>
                                  <h4 className="font-semibold text-gray-900">{template.title}</h4>
                                  <p className="text-sm text-gray-600">{template.description}</p>
                                </div>
                                
                                <div className="flex items-center justify-between">
                                  <Badge variant="secondary">
                                    {template.category}
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    Usado {template.usage_count} veces
                                  </span>
                                </div>
                                
                                <Button 
                                  size="sm" 
                                  className="w-full"
                                  onClick={() => handleGenerateDocument(template.id)}
                                >
                                  Usar Plantilla
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Historial de Consultas</CardTitle>
                </CardHeader>
                <CardContent>
                  {queryHistory.length > 0 ? (
                    <div className="space-y-4">
                      {queryHistory.map((query) => (
                        <div
                          key={query.id}
                          className="p-4 border rounded-lg hover:bg-gray-50"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-900 flex-1">
                              {query.question}
                            </h4>
                            <div className="flex items-center gap-2 ml-4">
                              <Badge variant="secondary">{query.category}</Badge>
                              <Badge 
                                className={
                                  query.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                                  query.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                                  query.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-green-100 text-green-800'
                                }
                              >
                                {query.priority}
                              </Badge>
                            </div>
                          </div>
                          {query.context && (
                            <p className="text-sm text-gray-600">{query.context}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No hay consultas anteriores</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="help" className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Cómo usar el Asistente Legal</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium">1. Selecciona el área del derecho</h4>
                        <p className="text-sm text-gray-600">
                          Elige la categoría que mejor se ajuste a tu consulta
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium">2. Establece la prioridad</h4>
                        <p className="text-sm text-gray-600">
                          Indica la urgencia de tu consulta
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium">3. Formula tu pregunta</h4>
                        <p className="text-sm text-gray-600">
                          Sé específico y proporciona todos los detalles relevantes
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium">4. Recibe la respuesta</h4>
                        <p className="text-sm text-gray-600">
                          Obtén una respuesta detallada con fuentes legales
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Consejos para mejores resultados</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <p className="text-sm">
                        <strong>✓ Sé específico:</strong> Incluye fechas, lugares y personas relevantes
                      </p>
                      <p className="text-sm">
                        <strong>✓ Proporciona contexto:</strong> Explica la situación completa
                      </p>
                      <p className="text-sm">
                        <strong>✓ Usa términos claros:</strong> Evita jerga innecesaria
                      </p>
                      <p className="text-sm">
                        <strong>✓ Menciona documentos:</strong> Si tienes contratos o documentos relevantes
                      </p>
                      <p className="text-sm text-gray-600 mt-4">
                        <strong>Nota:</strong> Este asistente proporciona orientación general.
                        Para casos complejos, consulta con un abogado especialista.
                      </p>
                    </div>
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

export default AsistenteLegal;
