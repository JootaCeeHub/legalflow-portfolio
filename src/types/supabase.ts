
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          email: string;
          full_name: string;
          avatar_url?: string;
          role: 'user' | 'lawyer' | 'admin' | 'premium';
          subscription_tier?: 'free' | 'premium' | 'enterprise';
          subscription_status: 'active' | 'inactive' | 'cancelled' | 'past_due';
          stripe_customer_id?: string;
          created_at: string;
          updated_at: string;
          preferences: {
            theme: 'light' | 'dark' | 'system';
            language: 'es' | 'en';
            notifications: boolean;
            newsletter: boolean;
          };
          permissions: string[];
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      documents: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          type: 'contract' | 'legal_doc' | 'form' | 'certificate' | 'other';
          content?: string;
          file_url?: string;
          file_size?: number;
          mime_type?: string;
          status: 'draft' | 'pending' | 'signed' | 'completed' | 'archived';
          digital_signature_id?: string;
          created_at: string;
          updated_at: string;
          metadata: Record<string, any>;
        };
        Insert: Omit<Database['public']['Tables']['documents']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['documents']['Insert']>;
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          stripe_payment_id: string;
          stripe_session_id?: string;
          amount: number;
          currency: string;
          status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'cancelled';
          description: string;
          invoice_url?: string;
          created_at: string;
          updated_at: string;
          metadata: Record<string, any>;
        };
        Insert: Omit<Database['public']['Tables']['payments']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['payments']['Insert']>;
      };
      subscriptions: {
        Row: {
          id: string;
          user_id: string;
          stripe_subscription_id: string;
          stripe_customer_id: string;
          status: 'active' | 'past_due' | 'cancelled' | 'unpaid' | 'incomplete';
          tier: 'free' | 'premium' | 'enterprise';
          current_period_start: string;
          current_period_end: string;
          cancel_at_period_end: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['subscriptions']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['subscriptions']['Insert']>;
      };
      digital_signatures: {
        Row: {
          id: string;
          document_id: string;
          user_id: string;
          signature_data: string;
          signature_type: 'drawn' | 'typed' | 'uploaded' | 'certificate';
          certificate_id?: string;
          timestamp: string;
          ip_address: string;
          user_agent: string;
          status: 'pending' | 'completed' | 'verified' | 'invalid';
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['digital_signatures']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['digital_signatures']['Insert']>;
      };
      legal_consultations: {
        Row: {
          id: string;
          user_id: string;
          lawyer_id?: string;
          title: string;
          description: string;
          category: 'civil' | 'corporate' | 'intellectual_property' | 'family' | 'criminal' | 'other';
          status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
          priority: 'low' | 'medium' | 'high' | 'urgent';
          estimated_cost?: number;
          actual_cost?: number;
          created_at: string;
          updated_at: string;
          metadata: Record<string, any>;
        };
        Insert: Omit<Database['public']['Tables']['legal_consultations']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['legal_consultations']['Insert']>;
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: 'info' | 'success' | 'warning' | 'error';
          category: 'payment' | 'document' | 'consultation' | 'system' | 'marketing';
          priority: 'low' | 'medium' | 'high';
          read: boolean;
          action_url?: string;
          created_at: string;
          read_at?: string;
        };
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>;
      };
      audit_logs: {
        Row: {
          id: string;
          user_id: string;
          action: string;
          entity_type: string;
          entity_id: string;
          old_values?: Record<string, any>;
          new_values?: Record<string, any>;
          ip_address: string;
          user_agent: string;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['audit_logs']['Row'], 'id' | 'created_at'>;
        Update: never;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_payment: {
        Args: {
          amount: number;
          currency: string;
          description: string;
        };
        Returns: {
          session_url: string;
          payment_id: string;
        };
      };
      check_subscription: {
        Args: Record<PropertyKey, never>;
        Returns: {
          subscribed: boolean;
          tier: string;
          expires_at: string;
        };
      };
      customer_portal: {
        Args: Record<PropertyKey, never>;
        Returns: {
          portal_url: string;
        };
      };
    };
    Enums: {
      user_role: 'user' | 'lawyer' | 'admin' | 'premium';
      subscription_tier: 'free' | 'premium' | 'enterprise';
      document_status: 'draft' | 'pending' | 'signed' | 'completed' | 'archived';
      payment_status: 'pending' | 'processing' | 'succeeded' | 'failed' | 'cancelled';
    };
  };
}
