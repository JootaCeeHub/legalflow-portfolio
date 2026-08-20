
import { supabase, SUPABASE_CONFIG, withSupabase } from '@/config/supabase';
import { LegalQuery, LegalResponse } from './types';

export class QueryProcessor {
  async processLegalQuery(query: LegalQuery): Promise<{ success: boolean; response?: LegalResponse; error?: string }> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client.functions.invoke(
            SUPABASE_CONFIG.functions.legalAssistant,
            {
              body: {
                action: 'process_query',
                query: {
                  question: query.question,
                  category: query.category,
                  priority: query.priority,
                  context: query.context,
                  attachments: query.attachments || []
                }
              }
            }
          );

          if (error) {
            throw new Error(error.message);
          }

          return {
            success: true,
            response: {
              id: data.response_id,
              query_id: data.query_id,
              answer: data.answer,
              confidence_score: data.confidence_score,
              sources: data.sources,
              recommendations: data.recommendations,
              related_queries: data.related_queries,
              timestamp: data.timestamp,
              response_type: data.response_type
            }
          };
        },
        () => this.mockProcessLegalQuery(query)
      );
    } catch (error) {
      console.error('Legal query processing failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Query processing failed'
      };
    }
  }

  async getQueryHistory(limit: number = 10): Promise<{ queries: LegalQuery[]; responses: LegalResponse[] }> {
    try {
      return await withSupabase(
        async (client) => {
          const { data: queryData, error: queryError } = await client
            .from(SUPABASE_CONFIG.tables.legal_consultations)
            .select('*')
            .order('created_at', { ascending: false })
            .limit(limit);

          if (queryError) {
            throw new Error(queryError.message);
          }

          return {
            queries: queryData?.map(q => ({
              id: q.id,
              question: q.description,
              category: q.category,
              priority: q.priority,
              context: q.metadata?.context
            })) || [],
            responses: []
          };
        },
        async () => this.mockGetQueryHistory(limit)
      );
    } catch (error) {
      console.error('Query history fetch failed:', error);
      return { queries: [], responses: [] };
    }
  }

  private async mockProcessLegalQuery(query: LegalQuery): Promise<{ success: boolean; response?: LegalResponse; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 2000));

    const mockResponse: LegalResponse = {
      id: `resp_${Date.now()}`,
      query_id: `query_${Date.now()}`,
      answer: this.generateMockAnswer(query),
      confidence_score: 0.85,
      sources: [
        {
          title: "Código Civil Español - Artículo 1254",
          type: "law",
          reference: "Art. 1254 CC",
          url: "https://noticias.juridicas.com/base_datos/Privado/cc.html",
          relevance_score: 0.9
        },
        {
          title: "Ley de Enjuiciamiento Civil",
          type: "regulation",
          reference: "LEC 1/2000",
          relevance_score: 0.7
        }
      ],
      recommendations: [
        "Revisar la documentación contractual",
        "Considerar mediación antes de litigio",
        "Documentar todas las comunicaciones"
      ],
      related_queries: [
        "¿Cómo resolver conflictos contractuales?",
        "¿Qué es la mediación civil?",
        "Plazos para reclamaciones contractuales"
      ],
      timestamp: new Date().toISOString(),
      response_type: "automated"
    };

    return { success: true, response: mockResponse };
  }

  private generateMockAnswer(query: LegalQuery): string {
    const answers = {
      civil: "En materia civil, su consulta se relaciona con aspectos fundamentales del derecho de obligaciones y contratos. Según el Código Civil español, es importante considerar los principios de buena fe y autonomía de la voluntad.",
      corporate: "En el ámbito del derecho mercantil, su consulta involucra aspectos relacionados con la organización empresarial y las obligaciones societarias establecidas en la Ley de Sociedades de Capital.",
      intellectual_property: "Su consulta sobre propiedad intelectual debe analizarse bajo la Ley de Propiedad Intelectual, considerando los derechos de autor, marcas y patentes aplicables.",
      family: "En derecho de familia, su situación debe evaluarse conforme al Código Civil y la legislación autonómica correspondiente, priorizando siempre el interés superior del menor cuando corresponda.",
      criminal: "En materia penal, es fundamental considerar el Código Penal vigente y los principios constitucionales del proceso penal, incluyendo las garantías procesales del investigado.",
      other: "Su consulta requiere un análisis detallado de la normativa aplicable. Le recomiendo que proporcione más información específica para poder ofrecerle un asesoramiento más preciso."
    };

    return answers[query.category] || answers.other;
  }

  private mockGetQueryHistory(limit: number): { queries: LegalQuery[]; responses: LegalResponse[] } {
    const queries: LegalQuery[] = [
      {
        id: "1",
        question: "¿Cómo resolver un conflicto contractual con un proveedor?",
        category: "civil",
        priority: "medium"
      },
      {
        id: "2",
        question: "Procedimiento para constituir una sociedad limitada",
        category: "corporate",
        priority: "high"
      }
    ];

    return { queries: queries.slice(0, limit), responses: [] };
  }
}
