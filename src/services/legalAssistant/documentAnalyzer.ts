
import { supabase, SUPABASE_CONFIG, withSupabase } from '@/config/supabase';
import { LegalAdvice } from './types';

export class DocumentAnalyzer {
  async analyzeLegalDocument(documentContent: string): Promise<{ success: boolean; analysis?: LegalAdvice; error?: string }> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client.functions.invoke(
            SUPABASE_CONFIG.functions.legalAssistant,
            {
              body: {
                action: 'analyze_document',
                document_content: documentContent
              }
            }
          );

          if (error) {
            throw new Error(error.message);
          }

          return {
            success: true,
            analysis: {
              summary: data.summary,
              detailed_analysis: data.detailed_analysis,
              action_items: data.action_items,
              risks: data.risks,
              estimated_timeline: data.estimated_timeline,
              estimated_cost: data.estimated_cost,
              next_steps: data.next_steps
            }
          };
        },
        () => this.mockAnalyzeLegalDocument(documentContent)
      );
    } catch (error) {
      console.error('Document analysis failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Document analysis failed'
      };
    }
  }

  private async mockAnalyzeLegalDocument(documentContent: string): Promise<{ success: boolean; analysis?: LegalAdvice; error?: string }> {
    const analysis: LegalAdvice = {
      summary: "El documento presenta una estructura contractual estándar con cláusulas básicas de prestación de servicios.",
      detailed_analysis: "Se observa que el contrato incluye las cláusulas esenciales para este tipo de acuerdos: objeto, precio, duración y condiciones generales. Sin embargo, se recomienda incluir cláusulas adicionales de protección.",
      action_items: [
        "Incluir cláusula de resolución de conflictos",
        "Especificar la legislación aplicable",
        "Definir mejor las obligaciones de cada parte",
        "Incluir cláusula de protección de datos"
      ],
      risks: [
        "Ausencia de cláusula de resolución de conflictos",
        "Términos ambiguos en la descripción del objeto",
        "Falta de especificación sobre propiedad intelectual"
      ],
      estimated_timeline: "2-3 semanas para revisión completa",
      estimated_cost: 250,
      next_steps: [
        "Revisar con abogado especialista",
        "Incorporar las mejoras sugeridas",
        "Validar con la contraparte",
        "Proceder a la firma"
      ]
    };

    return { success: true, analysis };
  }
}
