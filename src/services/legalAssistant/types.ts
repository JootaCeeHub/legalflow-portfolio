
export interface LegalQuery {
  id?: string;
  question: string;
  category: 'civil' | 'corporate' | 'intellectual_property' | 'family' | 'criminal' | 'tax' | 'labor' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  context?: string;
  attachments?: string[];
}

export interface LegalResponse {
  id: string;
  query_id: string;
  answer: string;
  confidence_score: number;
  sources: LegalSource[];
  recommendations: string[];
  related_queries: string[];
  timestamp: string;
  response_type: 'automated' | 'human_assisted' | 'expert_review';
}

export interface LegalSource {
  title: string;
  type: 'law' | 'regulation' | 'case_law' | 'doctrine' | 'procedure';
  reference: string;
  url?: string;
  relevance_score: number;
}

export interface LegalTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  template_content: string;
  variables: TemplateVariable[];
  usage_count: number;
}

export interface TemplateVariable {
  name: string;
  type: 'text' | 'date' | 'number' | 'select' | 'boolean';
  required: boolean;
  options?: string[];
  description: string;
}

export interface LegalAdvice {
  summary: string;
  detailed_analysis: string;
  action_items: string[];
  risks: string[];
  estimated_timeline: string;
  estimated_cost?: number;
  next_steps: string[];
}
