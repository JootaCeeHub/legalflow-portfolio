
import { QueryProcessor } from './queryProcessor';
import { LegalQuery, LegalResponse } from './types';

export class QueryManager {
  private queryProcessor: QueryProcessor;

  constructor() {
    this.queryProcessor = new QueryProcessor();
  }

  async processLegalQuery(query: LegalQuery): Promise<{ success: boolean; response?: LegalResponse; error?: string }> {
    return this.queryProcessor.processLegalQuery(query);
  }

  async getQueryHistory(limit: number = 10): Promise<{ queries: LegalQuery[]; responses: LegalResponse[] }> {
    return this.queryProcessor.getQueryHistory(limit);
  }
}
