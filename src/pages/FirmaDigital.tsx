
import { motion } from "framer-motion";
import { FileSignature, Shield, Clock, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import SignaturePad from "@/components/firma-digital/SignaturePad";
import DocumentUploader from "@/components/firma-digital/DocumentUploader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { digitalSignatureService } from "@/services/digitalSignatureService";
import { usePermission } from "@/hooks/useRBAC";
import { PERMISSIONS } from "@/services/rbac";
import { useState } from "react";

const FirmaDigital = () => {
  const { toast } = useToast();
  const canSign = usePermission(PERMISSIONS.DOCUMENTS_SIGN);
  const canCreate = usePermission(PERMISSIONS.DOCUMENTS_CREATE);
  const [currentSignature, setCurrentSignature] = useState<string>('');
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const [signingInProgress, setSigningInProgress] = useState(false);

  const handleSignatureChange = (signature: string) => {
    setCurrentSignature(signature);
  };

  const handleSignatureSave = async (signature: string) => {
    if (!selectedDocument) {
      toast({
        title: "Documento requerido",
        description: "Primero debes seleccionar un documento para firmar",
        variant: "destructive"
      });
      return;
    }

    setSigningInProgress(true);
    
    try {
      const result = await digitalSignatureService.createSignature({
        documentId: selectedDocument.id,
        signatureType: 'drawn',
        signatureContent: signature
      });

      if (result.success) {
        toast({
          title: "Documento firmado",
          description: "La firma digital se ha aplicado correctamente",
        });
      } else {
        throw new Error(result.error || 'Error al firmar el documento');
      }
    } catch (error) {
      toast({
        title: "Error de firma",
        description: error instanceof Error ? error.message : 'Error desconocido',
        variant: "destructive"
      });
    } finally {
      setSigningInProgress(false);
    }
  };

  const handleDocumentUploaded = (document: any) => {
    setSelectedDocument(document);
    toast({
      title: "Documento cargado",
      description: `${document.name} está listo para ser firmado`,
    });
  };

  const recentDocuments = [
    {
      id: 1,
      name: "Contrato_Servicios_2024.pdf",
      status: "signed",
      date: "2024-12-10",
      signatures: 2
    },
    {
      id: 2,
      name: "Acuerdo_Confidencialidad.docx",
      status: "pending",
      date: "2024-12-09",
      signatures: 1
    },
    {
      id: 3,
      name: "Poder_Notarial.pdf",
      status: "signed",
      date: "2024-12-08",
      signatures: 3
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
            <FileSignature className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Firma Digital</h1>
              <p className="text-gray-600">Firma documentos de forma segura y legalmente válida</p>
            </div>
          </div>

          {/* Security Features */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-900">Seguridad</h3>
                    <p className="text-sm text-green-700">Certificados digitales verificados</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-900">Timestamp</h3>
                    <p className="text-sm text-blue-700">Sellado de tiempo certificado</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-purple-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-purple-600" />
                  <div>
                    <h3 className="font-semibold text-purple-900">Validez Legal</h3>
                    <p className="text-sm text-purple-700">Cumple normativas europeas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="upload" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upload" disabled={!canCreate}>
                Subir Documento
              </TabsTrigger>
              <TabsTrigger value="sign" disabled={!canSign || !selectedDocument}>
                Firmar
              </TabsTrigger>
              <TabsTrigger value="history">
                Historial
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid gap-6 lg:grid-cols-2"
              >
                <DocumentUploader
                  onDocumentUploaded={handleDocumentUploaded}
                  maxFiles={5}
                  acceptedTypes={['.pdf', '.doc', '.docx', '.txt']}
                />

                {selectedDocument && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Documento Seleccionado</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-600" />
                            <div>
                              <p className="font-medium text-green-900">{selectedDocument.name}</p>
                              <p className="text-sm text-green-700">Listo para firmar</p>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full" 
                          onClick={() => {
                            const tabs = document.querySelector('[data-state="active"][value="sign"]') as HTMLElement;
                            tabs?.click();
                          }}
                        >
                          Proceder a Firmar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </TabsContent>

            <TabsContent value="sign" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid gap-6 lg:grid-cols-2"
              >
                <SignaturePad
                  onSignatureChange={handleSignatureChange}
                  onSave={handleSignatureSave}
                  disabled={signingInProgress}
                />

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Información de Firma</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedDocument ? (
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Documento:</label>
                          <p className="text-sm text-gray-900">{selectedDocument.name}</p>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium text-gray-700">Fecha y hora:</label>
                          <p className="text-sm text-gray-900">{new Date().toLocaleString()}</p>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium text-gray-700">Tipo de firma:</label>
                          <p className="text-sm text-gray-900">Firma manuscrita digital</p>
                        </div>

                        <div className="pt-4 border-t">
                          <p className="text-xs text-gray-500">
                            Al firmar este documento, confirmas que has leído y aceptas los términos.
                            La firma tendrá validez legal según la normativa europea de firmas electrónicas.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">
                        Selecciona un documento en la pestaña "Subir Documento" para comenzar el proceso de firma.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Documentos Firmados</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentDocuments.map((doc) => (
                      <motion.div
                        key={doc.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <FileSignature className="w-5 h-5 text-gray-500" />
                          <div>
                            <p className="font-medium text-gray-900">{doc.name}</p>
                            <p className="text-sm text-gray-500">
                              Firmado el {new Date(doc.date).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant={doc.status === 'signed' ? 'default' : 'secondary'}
                            className={doc.status === 'signed' ? 'bg-green-100 text-green-800' : ''}
                          >
                            {doc.status === 'signed' ? 'Firmado' : 'Pendiente'}
                          </Badge>
                          
                          <span className="text-sm text-gray-500">
                            {doc.signatures} firma{doc.signatures !== 1 ? 's' : ''}
                          </span>
                          
                          <Button variant="ghost" size="sm">
                            Descargar
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
};

export default FirmaDigital;
