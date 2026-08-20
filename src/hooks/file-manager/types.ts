
export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  thumbnailUrl?: string;
  folder?: string;
  uploadedAt: Date;
  metadata?: Record<string, any>;
}
