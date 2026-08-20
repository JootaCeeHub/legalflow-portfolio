
import { supabase, SUPABASE_CONFIG, withSupabase } from '@/config/supabase';
import { LegalTemplate } from './types';

export class TemplateManager {
  async getLegalTemplates(category?: string): Promise<LegalTemplate[]> {
    try {
      return await withSupabase(
        async (client) => {
          let query = client
            .from('legal_templates')
            .select('*')
            .order('usage_count', { ascending: false });

          if (category) {
            query = query.eq('category', category);
          }

          const { data, error } = await query;

          if (error) {
            throw new Error(error.message);
          }

          return data || [];
        },
        async () => this.mockGetLegalTemplates(category)
      );
    } catch (error) {
      console.error('Templates fetch failed:', error);
      return [];
    }
  }

  async generateLegalDocument(templateId: string, variables: Record<string, any>): Promise<{ success: boolean; documentContent?: string; error?: string }> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client.functions.invoke(
            SUPABASE_CONFIG.functions.legalAssistant,
            {
              body: {
                action: 'generate_document',
                template_id: templateId,
                variables
              }
            }
          );

          if (error) {
            throw new Error(error.message);
          }

          return {
            success: true,
            documentContent: data.document_content
          };
        },
        () => this.mockGenerateLegalDocument(templateId, variables)
      );
    } catch (error) {
      console.error('Document generation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Document generation failed'
      };
    }
  }

  private mockGetLegalTemplates(category?: string): LegalTemplate[] {
    const allTemplates: LegalTemplate[] = [
      {
        id: "1",
        title: "Contrato de Prestación de Servicios",
        category: "corporate",
        description: "Plantilla estándar para contratos de servicios profesionales",
        template_content: "",
        variables: [
          { name: "parte1", type: "text", required: true, description: "Nombre del prestador de servicios" },
          { name: "parte2", type: "text", required: true, description: "Nombre del cliente" },
          { name: "objeto", type: "text", required: true, description: "Descripción de los servicios" },
          { name: "precio", type: "number", required: true, description: "Precio de los servicios" },
          { name: "duracion", type: "text", required: true, description: "Duración del contrato" }
        ],
        usage_count: 156
      },
      {
        id: "2",
        title: "Acuerdo de Confidencialidad (NDA)",
        category: "corporate",
        description: "Acuerdo de no divulgación de información confidencial",
        template_content: "",
        variables: [
          { name: "empresa1", type: "text", required: true, description: "Primera empresa" },
          { name: "empresa2", type: "text", required: true, description: "Segunda empresa" },
          { name: "duracion_confidencialidad", type: "text", required: true, description: "Duración de la confidencialidad" }
        ],
        usage_count: 89
      },
      {
        id: "3",
        title: "Poder Notarial Simple",
        category: "civil",
        description: "Poder para representación en gestiones administrativas",
        template_content: "",
        variables: [
          { name: "poderdante", type: "text", required: true, description: "Persona que otorga el poder" },
          { name: "apoderado", type: "text", required: true, description: "Persona que recibe el poder" },
          { name: "facultades", type: "text", required: true, description: "Facultades otorgadas" }
        ],
        usage_count: 234
      }
    ];

    return category ? allTemplates.filter(t => t.category === category) : allTemplates;
  }

  private async mockGenerateLegalDocument(templateId: string, variables: Record<string, any>): Promise<{ success: boolean; documentContent?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const documentContent = `
CONTRATO DE ${variables.tipo_contrato?.toUpperCase() || 'SERVICIOS'}

Entre ${variables.parte1 || '[PARTE 1]'} y ${variables.parte2 || '[PARTE 2]'}

En ${variables.lugar || '[LUGAR]'}, a ${variables.fecha || new Date().toLocaleDateString()}

EXPONEN:

Que las partes tienen interés en formalizar un acuerdo de ${variables.tipo_contrato || 'servicios'} bajo las siguientes condiciones:

CLÁUSULAS:

Primera.- Objeto del contrato: ${variables.objeto || '[OBJETO DEL CONTRATO]'}

Segunda.- Duración: ${variables.duracion || '[DURACIÓN]'}

Tercera.- Contraprestación: ${variables.precio || '[PRECIO]'}

[... continúa el documento generado automáticamente ...]

Firmado digitalmente por el sistema LegalFlow
Documento generado el ${new Date().toLocaleString()}
    `;

    return {
      success: true,
      documentContent
    };
  }
}
