
import { TemplateManager } from './templateManager';
import { LegalTemplate } from './types';

export class TemplateService {
  private templateManager: TemplateManager;

  constructor() {
    this.templateManager = new TemplateManager();
  }

  async generateLegalDocument(templateId: string, variables: Record<string, any>): Promise<{ success: boolean; documentContent?: string; error?: string }> {
    return this.templateManager.generateLegalDocument(templateId, variables);
  }

  async getLegalTemplates(category?: string): Promise<LegalTemplate[]> {
    return this.templateManager.getLegalTemplates(category);
  }
}
