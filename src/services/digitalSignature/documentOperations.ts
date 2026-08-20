
import { supabase, SUPABASE_CONFIG, withSupabase } from '@/config/supabase';
import { DigitalSignature } from './types';

export class DocumentOperations {
  async getDocumentSignatures(documentId: string): Promise<DigitalSignature[]> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client
            .from(SUPABASE_CONFIG.tables.digital_signatures)
            .select('*')
            .eq('document_id', documentId)
            .order('created_at', { ascending: false });

          if (error) {
            throw new Error(error.message);
          }

          return data.map(signature => ({
            id: signature.id,
            documentId: signature.document_id,
            userId: signature.user_id,
            signatureData: signature.signature_data,
            signatureType: signature.signature_type,
            timestamp: signature.timestamp,
            status: signature.status,
            certificateInfo: signature.certificate_id ? {
              issuer: 'Demo CA',
              validFrom: '2024-01-01',
              validTo: '2025-12-31',
              fingerprint: 'SHA256:ABC123...'
            } : undefined
          }));
        },
        async () => this.mockGetDocumentSignatures(documentId)
      );
    } catch (error) {
      console.error('Failed to get document signatures:', error);
      return [];
    }
  }

  async uploadDocument(file: File): Promise<{ success: boolean; documentId?: string; fileUrl?: string; error?: string }> {
    try {
      return await withSupabase(
        async (client) => {
          const fileExt = file.name.split('.').pop();
          const fileName = `${Date.now()}.${fileExt}`;
          const filePath = `documents/${fileName}`;

          const { error: uploadError } = await client.storage
            .from(SUPABASE_CONFIG.buckets.documents)
            .upload(filePath, file);

          if (uploadError) {
            throw new Error(uploadError.message);
          }

          const { data: urlData } = client.storage
            .from(SUPABASE_CONFIG.buckets.documents)
            .getPublicUrl(filePath);

          // Create document record
          const { data: docData, error: docError } = await client
            .from(SUPABASE_CONFIG.tables.documents)
            .insert({
              title: file.name,
              type: this.getDocumentType(file.type),
              file_url: urlData.publicUrl,
              file_size: file.size,
              mime_type: file.type,
              status: 'draft',
              metadata: {
                original_name: file.name,
                uploaded_at: new Date().toISOString()
              }
            })
            .select()
            .single();

          if (docError) {
            throw new Error(docError.message);
          }

          return {
            success: true,
            documentId: docData.id,
            fileUrl: urlData.publicUrl
          };
        },
        () => this.mockUploadDocument(file)
      );
    } catch (error) {
      console.error('Document upload failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Document upload failed'
      };
    }
  }

  private getDocumentType(mimeType: string): 'contract' | 'legal_doc' | 'form' | 'certificate' | 'other' {
    if (mimeType.includes('pdf')) return 'legal_doc';
    if (mimeType.includes('word')) return 'contract';
    if (mimeType.includes('text')) return 'form';
    return 'other';
  }

  private mockGetDocumentSignatures(documentId: string): DigitalSignature[] {
    return [
      {
        id: '1',
        documentId,
        userId: 'user1',
        signatureData: 'mock_signature_data',
        signatureType: 'drawn',
        timestamp: new Date().toISOString(),
        status: 'completed'
      }
    ];
  }

  private async mockUploadDocument(file: File): Promise<{ success: boolean; documentId?: string; fileUrl?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      success: true,
      documentId: `doc_mock_${Date.now()}`,
      fileUrl: `https://example.com/documents/${file.name}`
    };
  }
}
