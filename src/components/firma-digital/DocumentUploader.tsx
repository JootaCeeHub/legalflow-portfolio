
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, File, X, CheckCircle } from 'lucide-react';
import { digitalSignatureService } from '@/services/digitalSignatureService';
import { useToast } from '@/hooks/use-toast';
import LoadingSpinner from '@/components/ui/loading-spinner';

interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  url: string;
}

interface DocumentUploaderProps {
  onDocumentUploaded: (document: UploadedDocument) => void;
  maxFiles?: number;
  acceptedTypes?: string[];
}

const DocumentUploader: React.FC<DocumentUploaderProps> = ({
  onDocumentUploaded,
  maxFiles = 5,
  acceptedTypes = ['.pdf', '.doc', '.docx', '.txt']
}) => {
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedDocument[]>([]);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (uploadedDocuments.length + acceptedFiles.length > maxFiles) {
      toast({
        title: 'Límite excedido',
        description: `Solo puedes subir hasta ${maxFiles} documentos`,
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);

    try {
      for (const file of acceptedFiles) {
        const result = await digitalSignatureService.uploadDocument(file);
        
        if (result.success && result.documentId && result.fileUrl) {
          const newDocument: UploadedDocument = {
            id: result.documentId,
            name: file.name,
            size: file.size,
            url: result.fileUrl
          };
          
          setUploadedDocuments(prev => [...prev, newDocument]);
          onDocumentUploaded(newDocument);
          
          toast({
            title: 'Documento subido',
            description: `${file.name} se ha subido correctamente`,
          });
        } else {
          throw new Error(result.error || 'Error al subir el documento');
        }
      }
    } catch (error) {
      toast({
        title: 'Error de subida',
        description: error instanceof Error ? error.message : 'Error desconocido',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  }, [uploadedDocuments.length, maxFiles, onDocumentUploaded, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt']
    },
    maxFiles,
    disabled: uploading
  });

  const removeDocument = (documentId: string) => {
    setUploadedDocuments(prev => prev.filter(doc => doc.id !== documentId));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">Subir Documentos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
            ${isDragActive ? 'border-primary bg-primary/5' : 'border-gray-300'}
            ${uploading ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary hover:bg-primary/5'}
          `}
        >
          <input {...getInputProps()} />
          
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner size="lg" />
              <p className="text-sm text-gray-500">Subiendo documentos...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload className="w-12 h-12 text-gray-400" />
              <div>
                <p className="text-lg font-medium text-gray-900">
                  {isDragActive ? 'Suelta los archivos aquí' : 'Arrastra archivos aquí'}
                </p>
                <p className="text-sm text-gray-500">
                  o <span className="text-primary font-medium">busca en tu equipo</span>
                </p>
              </div>
              <p className="text-xs text-gray-400">
                Formatos admitidos: {acceptedTypes.join(', ')} • Máximo {maxFiles} archivos
              </p>
            </div>
          )}
        </div>

        {uploadedDocuments.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-gray-900">Documentos subidos</h4>
            {uploadedDocuments.map((document) => (
              <div
                key={document.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <File className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{document.name}</p>
                    <p className="text-xs text-gray-500">{formatFileSize(document.size)}</p>
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(document.url, '_blank')}
                  >
                    Ver
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeDocument(document.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default DocumentUploader;
