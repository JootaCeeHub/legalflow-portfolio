
export interface Document {
  id: string;
  title: string;
  type: 'contract' | 'invoice' | 'legal' | 'certificate' | 'other';
  category: string;
  status: 'draft' | 'review' | 'approved' | 'rejected' | 'archived';
  tags: string[];
  description?: string;
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  version: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  permissions: DocumentPermission[];
  metadata: Record<string, any>;
  workflow?: WorkflowStep[];
}

export interface DocumentPermission {
  userId: string;
  permission: 'read' | 'write' | 'admin';
  grantedAt: Date;
  grantedBy: string;
}

export interface WorkflowStep {
  id: string;
  name: string;
  status: 'pending' | 'completed' | 'skipped';
  assignedTo?: string;
  completedAt?: Date;
  notes?: string;
}

export interface DocumentFilter {
  type?: string[];
  status?: string[];
  tags?: string[];
  dateRange?: { start: Date; end: Date };
  search?: string;
  createdBy?: string[];
}

export interface DocumentSort {
  field: 'title' | 'createdAt' | 'updatedAt' | 'type' | 'status';
  direction: 'asc' | 'desc';
}

export interface DocumentStats {
  total: number;
  byType: Record<string, number>;
  byStatus: Record<string, number>;
  recentlyCreated: number;
  pendingReview: number;
}
