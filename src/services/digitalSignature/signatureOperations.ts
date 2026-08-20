
import { supabase, SUPABASE_CONFIG, withSupabase } from '@/config/supabase';
import { SignatureData, SignatureVerification } from './types';

export class SignatureOperations {
  async createSignature(signatureData: SignatureData): Promise<{ success: boolean; signatureId?: string; error?: string }> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client.functions.invoke(
            SUPABASE_CONFIG.functions.processDigitalSignature,
            {
              body: {
                document_id: signatureData.documentId,
                signature_type: signatureData.signatureType,
                signature_content: signatureData.signatureContent,
                certificate_id: signatureData.certificateId,
                client_info: {
                  user_agent: navigator.userAgent,
                  timestamp: new Date().toISOString(),
                  ip_address: await this.getClientIP()
                }
              }
            }
          );

          if (error) {
            throw new Error(error.message);
          }

          return {
            success: true,
            signatureId: data.signature_id
          };
        },
        () => this.mockCreateSignature(signatureData)
      );
    } catch (error) {
      console.error('Signature creation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Signature creation failed'
      };
    }
  }

  async verifySignature(signatureId: string): Promise<SignatureVerification | null> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client.functions.invoke('verify-signature', {
            body: { signature_id: signatureId }
          });

          if (error) {
            throw new Error(error.message);
          }

          return {
            isValid: data.is_valid,
            timestamp: data.timestamp,
            signerInfo: data.signer_info,
            documentHash: data.document_hash,
            certificateChain: data.certificate_chain
          };
        },
        async () => this.mockVerifySignature(signatureId)
      );
    } catch (error) {
      console.error('Signature verification failed:', error);
      return null;
    }
  }

  async generateSignatureCertificate(userId: string): Promise<{ success: boolean; certificateId?: string; error?: string }> {
    try {
      return await withSupabase(
        async (client) => {
          const { data, error } = await client.functions.invoke('generate-certificate', {
            body: { user_id: userId }
          });

          if (error) {
            throw new Error(error.message);
          }

          return {
            success: true,
            certificateId: data.certificate_id
          };
        },
        async () => ({
          success: true,
          certificateId: `cert_mock_${Date.now()}`
        })
      );
    } catch (error) {
      console.error('Certificate generation failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Certificate generation failed'
      };
    }
  }

  private async getClientIP(): Promise<string> {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch {
      return '127.0.0.1';
    }
  }

  private async mockCreateSignature(signatureData: SignatureData): Promise<{ success: boolean; signatureId?: string; error?: string }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      signatureId: `sig_mock_${Date.now()}`
    };
  }

  private mockVerifySignature(signatureId: string): SignatureVerification {
    return {
      isValid: true,
      timestamp: new Date().toISOString(),
      signerInfo: {
        name: 'Usuario Demo',
        email: 'usuario@ejemplo.com',
        ipAddress: '192.168.1.1'
      },
      documentHash: 'sha256:abcdef123456...',
      certificateChain: []
    };
  }
}
