
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Send, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { LegalQuery, LegalResponse } from '@/services/legalAssistantService';
import LoadingSpinner from '@/components/ui/loading-spinner';

interface QueryInterfaceProps {
  onSubmitQuery: (query: LegalQuery) => Promise<void>;
  loading: boolean;
  lastResponse?: LegalResponse;
}

const QueryInterface: React.FC<QueryInterfaceProps> = ({
  onSubmitQuery,
  loading,
  lastResponse
}) => {
  const [question, setQuestion] = useState('');
  const [category, setCategory] = useState<LegalQuery['category']>('other');
  const [priority, setPriority] = useState<LegalQuery['priority']>('medium');
  const [context, setContext] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!question.trim()) return;

    const query: LegalQuery = {
      question: question.trim(),
      category,
      priority,
      context: context.trim() || undefined
    };

    await onSubmitQuery(query);
  };

  const getCategoryLabel = (cat: string) => {
    const labels = {
      civil: 'Civil',
      corporate: 'Mercantil',
      intellectual_property: 'Propiedad Intelectual',
      family: 'Familia',
      criminal: 'Penal',
      tax: 'Fiscal',
      labor: 'Laboral',
      other: 'Otros'
    };
    return labels[cat as keyof typeof labels] || cat;
  };

  const getPriorityColor = (prio: string) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      urgent: 'bg-red-100 text-red-800'
    };
    return colors[prio as keyof typeof colors] || colors.medium;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Nueva Consulta Legal</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Área del Derecho</label>
                <Select value={category} onValueChange={(value) => setCategory(value as LegalQuery['category'])}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un área" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="civil">Civil</SelectItem>
                    <SelectItem value="corporate">Mercantil</SelectItem>
                    <SelectItem value="intellectual_property">Propiedad Intelectual</SelectItem>
                    <SelectItem value="family">Familia</SelectItem>
                    <SelectItem value="criminal">Penal</SelectItem>
                    <SelectItem value="tax">Fiscal</SelectItem>
                    <SelectItem value="labor">Laboral</SelectItem>
                    <SelectItem value="other">Otros</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Prioridad</label>
                <Select value={priority} onValueChange={(value) => setPriority(value as LegalQuery['priority'])}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona la prioridad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Baja</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="urgent">Urgente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Pregunta Legal</label>
              <Textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Describe tu consulta legal de manera detallada..."
                className="min-h-[100px]"
                disabled={loading}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Contexto Adicional (Opcional)</label>
              <Textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Proporciona cualquier información adicional relevante..."
                className="min-h-[80px]"
                disabled={loading}
              />
            </div>

            <div className="flex items-center gap-3">
              <Button type="submit" disabled={loading || !question.trim()}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Enviar Consulta
                  </>
                )}
              </Button>

              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  {getCategoryLabel(category)}
                </Badge>
                <Badge className={getPriorityColor(priority)}>
                  {priority}
                </Badge>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <LoadingSpinner size="md" />
              <div>
                <p className="font-medium text-blue-900">Procesando consulta...</p>
                <p className="text-sm text-blue-700">
                  Analizando su pregunta y buscando en la base de datos legal
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {lastResponse && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <CheckCircle className="w-5 h-5" />
              Respuesta del Asistente Legal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose prose-sm max-w-none text-green-900">
              <p>{lastResponse.answer}</p>
            </div>

            <div className="flex items-center gap-2 text-sm text-green-700">
              <AlertCircle className="w-4 h-4" />
              Confianza: {Math.round(lastResponse.confidence_score * 100)}%
              <Badge variant="outline" className="ml-2">
                {lastResponse.response_type === 'automated' ? 'Respuesta Automática' : 'Revisión Humana'}
              </Badge>
            </div>

            {lastResponse.recommendations.length > 0 && (
              <div>
                <h4 className="font-medium text-green-900 mb-2">Recomendaciones:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-green-800">
                  {lastResponse.recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}

            {lastResponse.sources.length > 0 && (
              <div>
                <h4 className="font-medium text-green-900 mb-2">Fuentes Legales:</h4>
                <div className="space-y-2">
                  {lastResponse.sources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-green-800">{source.title}</span>
                      <Badge variant="outline" className="text-xs">
                        {source.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QueryInterface;
