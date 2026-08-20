
export interface SignatureData {
  documentId: string;
  signatureType: 'drawn' | 'typed' | 'uploaded' | 'certificate';
  signatureContent: string;
  certificateId?: string;
}

export interface DigitalSignature {
  id: string;
  documentId: string;
  userId: string;
  signatureData: string;
  signatureType: 'drawn' | 'typed' | 'uploaded' | 'certificate';
  timestamp: string;
  status: 'pending' | 'completed' | 'verified' | 'invalid';
  certificateInfo?: {
    issuer: string;
    validFrom: string;
    validTo: string;
    fingerprint: string;
  };
}

export interface SignatureVerification {
  isValid: boolean;
  timestamp: string;
  signerInfo: {
    name: string;
    email: string;
    ipAddress: string;
  };
  documentHash: string;
  certificateChain?: any[];
}
