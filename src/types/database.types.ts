export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_id: string | null
          changes: Json
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          workspace_id: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          changes?: Json
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          workspace_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          changes?: Json
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      attachments: {
        Row: {
          bucket: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          entity_id: string
          entity_type: string
          file_name: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
          workspace_id: string
        }
        Insert: {
          bucket?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          entity_id: string
          entity_type: string
          file_name: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
          workspace_id: string
        }
        Update: {
          bucket?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          entity_id?: string
          entity_type?: string
          file_name?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attachments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attachments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      bot_api_keys: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          key_prefix: string
          last_used_at: string | null
          name: string
          profile_id: string
          revoked_at: string | null
          scopes: string[]
          secret_hash: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          profile_id: string
          revoked_at?: string | null
          scopes: string[]
          secret_hash: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          profile_id?: string
          revoked_at?: string | null
          scopes?: string[]
          secret_hash?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bot_api_keys_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bot_api_keys_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bot_api_keys_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          address: string | null
          bank_details: string | null
          color: string
          created_at: string
          email: string | null
          id: string
          invoice_counter: number
          invoice_prefix: string | null
          is_active: boolean
          legal_name: string | null
          logo_path: string | null
          name: string
          phone: string | null
          position: number
          proposal_counter: number
          tax_id: string | null
          updated_at: string
          website: string | null
          workspace_id: string
        }
        Insert: {
          address?: string | null
          bank_details?: string | null
          color?: string
          created_at?: string
          email?: string | null
          id?: string
          invoice_counter?: number
          invoice_prefix?: string | null
          is_active?: boolean
          legal_name?: string | null
          logo_path?: string | null
          name: string
          phone?: string | null
          position?: number
          proposal_counter?: number
          tax_id?: string | null
          updated_at?: string
          website?: string | null
          workspace_id: string
        }
        Update: {
          address?: string | null
          bank_details?: string | null
          color?: string
          created_at?: string
          email?: string | null
          id?: string
          invoice_counter?: number
          invoice_prefix?: string | null
          is_active?: boolean
          legal_name?: string | null
          logo_path?: string | null
          name?: string
          phone?: string | null
          position?: number
          proposal_counter?: number
          tax_id?: string | null
          updated_at?: string
          website?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brands_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          address: Json
          brand_id: string | null
          company_name: string | null
          created_at: string
          created_by: string | null
          custom_fields: Json
          deleted_at: string | null
          email: string | null
          first_name: string | null
          id: string
          job_title: string | null
          last_name: string | null
          notes: string | null
          owner_id: string | null
          parent_contact_id: string | null
          phone: string | null
          search_vector: unknown
          source: string | null
          status: string
          tags: string[]
          type: Database["public"]["Enums"]["contact_type"]
          updated_at: string
          website: string | null
          whatsapp: string | null
          workspace_id: string
        }
        Insert: {
          address?: Json
          brand_id?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: Json
          deleted_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          job_title?: string | null
          last_name?: string | null
          notes?: string | null
          owner_id?: string | null
          parent_contact_id?: string | null
          phone?: string | null
          search_vector?: unknown
          source?: string | null
          status?: string
          tags?: string[]
          type?: Database["public"]["Enums"]["contact_type"]
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
          workspace_id: string
        }
        Update: {
          address?: Json
          brand_id?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: Json
          deleted_at?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          job_title?: string | null
          last_name?: string | null
          notes?: string | null
          owner_id?: string | null
          parent_contact_id?: string | null
          phone?: string | null
          search_vector?: unknown
          source?: string | null
          status?: string
          tags?: string[]
          type?: Database["public"]["Enums"]["contact_type"]
          updated_at?: string
          website?: string | null
          whatsapp?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contacts_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_parent_contact_id_fkey"
            columns: ["parent_contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contacts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      credential_access_log: {
        Row: {
          action: string
          created_at: string
          credential_id: string
          id: string
          ip: unknown
          user_id: string
          workspace_id: string
        }
        Insert: {
          action: string
          created_at?: string
          credential_id: string
          id?: string
          ip?: unknown
          user_id: string
          workspace_id: string
        }
        Update: {
          action?: string
          created_at?: string
          credential_id?: string
          id?: string
          ip?: unknown
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credential_access_log_credential_id_fkey"
            columns: ["credential_id"]
            isOneToOne: false
            referencedRelation: "credentials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credential_access_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credential_access_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      credentials: {
        Row: {
          category: Database["public"]["Enums"]["credential_category"]
          contact_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          id: string
          kind: Database["public"]["Enums"]["credential_kind"]
          label: string
          notes_encrypted: string | null
          project_id: string | null
          secret_encrypted: string
          updated_at: string
          url: string | null
          username: string | null
          workspace_id: string
        }
        Insert: {
          category?: Database["public"]["Enums"]["credential_category"]
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["credential_kind"]
          label: string
          notes_encrypted?: string | null
          project_id?: string | null
          secret_encrypted: string
          updated_at?: string
          url?: string | null
          username?: string | null
          workspace_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["credential_category"]
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["credential_kind"]
          label?: string
          notes_encrypted?: string | null
          project_id?: string | null
          secret_encrypted?: string
          updated_at?: string
          url?: string | null
          username?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "credentials_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credentials_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credentials_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credentials_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credentials_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      deal_stage_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          deal_id: string
          from_stage_id: string | null
          id: string
          to_stage_id: string
          workspace_id: string
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          deal_id: string
          from_stage_id?: string | null
          id?: string
          to_stage_id: string
          workspace_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          deal_id?: string
          from_stage_id?: string | null
          id?: string
          to_stage_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deal_stage_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_stage_history_deal_id_fkey"
            columns: ["deal_id"]
            isOneToOne: false
            referencedRelation: "deals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_stage_history_from_stage_id_fkey"
            columns: ["from_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_stage_history_from_stage_id_fkey"
            columns: ["from_stage_id"]
            isOneToOne: false
            referencedRelation: "v_deals_by_stage"
            referencedColumns: ["stage_id"]
          },
          {
            foreignKeyName: "deal_stage_history_to_stage_id_fkey"
            columns: ["to_stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_stage_history_to_stage_id_fkey"
            columns: ["to_stage_id"]
            isOneToOne: false
            referencedRelation: "v_deals_by_stage"
            referencedColumns: ["stage_id"]
          },
          {
            foreignKeyName: "deal_stage_history_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      deals: {
        Row: {
          amount: number | null
          brand_id: string | null
          closed_at: string | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          custom_fields: Json
          deleted_at: string | null
          description: string | null
          expected_close_date: string | null
          id: string
          owner_id: string | null
          pipeline_id: string
          position: number
          stage_id: string
          status: Database["public"]["Enums"]["deal_status"]
          title: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          amount?: number | null
          brand_id?: string | null
          closed_at?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          custom_fields?: Json
          deleted_at?: string | null
          description?: string | null
          expected_close_date?: string | null
          id?: string
          owner_id?: string | null
          pipeline_id: string
          position?: number
          stage_id: string
          status?: Database["public"]["Enums"]["deal_status"]
          title: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount?: number | null
          brand_id?: string | null
          closed_at?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          custom_fields?: Json
          deleted_at?: string | null
          description?: string | null
          expected_close_date?: string | null
          id?: string
          owner_id?: string | null
          pipeline_id?: string
          position?: number
          stage_id?: string
          status?: Database["public"]["Enums"]["deal_status"]
          title?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "pipeline_stages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deals_stage_id_fkey"
            columns: ["stage_id"]
            isOneToOne: false
            referencedRelation: "v_deals_by_stage"
            referencedColumns: ["stage_id"]
          },
          {
            foreignKeyName: "deals_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          amount_minor: number | null
          created_at: string
          description: string
          id: string
          invoice_id: string
          position: number
          quantity: number
          unit_amount_minor: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          amount_minor?: number | null
          created_at?: string
          description: string
          id?: string
          invoice_id: string
          position?: number
          quantity?: number
          unit_amount_minor?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount_minor?: number | null
          created_at?: string
          description?: string
          id?: string
          invoice_id?: string
          position?: number
          quantity?: number
          unit_amount_minor?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          brand_id: string
          client_snapshot: Json | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          currency: Database["public"]["Enums"]["invoice_currency"]
          deleted_at: string | null
          due_date: string | null
          id: string
          issue_date: string
          issuer_snapshot: Json | null
          notes: string | null
          number: string
          paid_at: string | null
          project_id: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["invoice_status"]
          subtotal_minor: number
          tax_label: string | null
          tax_minor: number
          tax_rate: number
          terms: string | null
          total_minor: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          brand_id: string
          client_snapshot?: Json | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: Database["public"]["Enums"]["invoice_currency"]
          deleted_at?: string | null
          due_date?: string | null
          id?: string
          issue_date?: string
          issuer_snapshot?: Json | null
          notes?: string | null
          number: string
          paid_at?: string | null
          project_id?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal_minor?: number
          tax_label?: string | null
          tax_minor?: number
          tax_rate?: number
          terms?: string | null
          total_minor?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          brand_id?: string
          client_snapshot?: Json | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: Database["public"]["Enums"]["invoice_currency"]
          deleted_at?: string | null
          due_date?: string | null
          id?: string
          issue_date?: string
          issuer_snapshot?: Json | null
          notes?: string | null
          number?: string
          paid_at?: string | null
          project_id?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal_minor?: number
          tax_label?: string | null
          tax_minor?: number
          tax_rate?: number
          terms?: string | null
          total_minor?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      mcp_audit_log: {
        Row: {
          api_key_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          error: string | null
          id: string
          ok: boolean
          profile_id: string | null
          tool: string
          workspace_id: string
        }
        Insert: {
          api_key_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          error?: string | null
          id?: string
          ok: boolean
          profile_id?: string | null
          tool: string
          workspace_id: string
        }
        Update: {
          api_key_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          error?: string | null
          id?: string
          ok?: boolean
          profile_id?: string | null
          tool?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mcp_audit_log_api_key_id_fkey"
            columns: ["api_key_id"]
            isOneToOne: false
            referencedRelation: "bot_api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mcp_audit_log_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mcp_audit_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_stages: {
        Row: {
          color: string
          created_at: string
          id: string
          is_active: boolean
          is_lost: boolean
          is_won: boolean
          name: string
          pipeline_id: string
          position: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_lost?: boolean
          is_won?: boolean
          name: string
          pipeline_id: string
          position?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_active?: boolean
          is_lost?: boolean
          is_won?: boolean
          name?: string
          pipeline_id?: string
          position?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_stages_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipeline_stages_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      pipelines: {
        Row: {
          brand_id: string | null
          created_at: string
          id: string
          is_default: boolean
          name: string
          position: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          brand_id?: string | null
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          position?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          brand_id?: string | null
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          position?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipelines_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pipelines_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          finance_access: boolean
          full_name: string
          id: string
          invited_at: string | null
          invited_by: string | null
          job_title: string | null
          last_seen_at: string | null
          must_change_password: boolean
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          status: Database["public"]["Enums"]["user_status"]
          timezone: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          finance_access?: boolean
          full_name: string
          id: string
          invited_at?: string | null
          invited_by?: string | null
          job_title?: string | null
          last_seen_at?: string | null
          must_change_password?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          status?: Database["public"]["Enums"]["user_status"]
          timezone?: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          finance_access?: boolean
          full_name?: string
          id?: string
          invited_at?: string | null
          invited_by?: string | null
          job_title?: string | null
          last_seen_at?: string | null
          must_change_password?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          status?: Database["public"]["Enums"]["user_status"]
          timezone?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      project_websites: {
        Row: {
          created_at: string
          created_by: string | null
          environment: string
          id: string
          label: string
          notes: string | null
          position: number
          project_id: string
          updated_at: string
          url: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          environment?: string
          id?: string
          label: string
          notes?: string | null
          position?: number
          project_id: string
          updated_at?: string
          url: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          environment?: string
          id?: string
          label?: string
          notes?: string | null
          position?: number
          project_id?: string
          updated_at?: string
          url?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_websites_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_websites_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_websites_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_websites_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          brand_id: string | null
          code: string | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          custom_fields: Json
          deal_id: string | null
          deleted_at: string | null
          description: string | null
          due_date: string | null
          id: string
          name: string
          owner_id: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["project_status"]
          updated_at: string
          workspace_id: string
        }
        Insert: {
          brand_id?: string | null
          code?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: Json
          deal_id?: string | null
          deleted_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          name: string
          owner_id?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          brand_id?: string | null
          code?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: Json
          deal_id?: string | null
          deleted_at?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          name?: string
          owner_id?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["project_status"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_items: {
        Row: {
          amount_minor: number | null
          created_at: string
          description: string
          id: string
          position: number
          proposal_id: string
          quantity: number
          unit_amount_minor: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          amount_minor?: number | null
          created_at?: string
          description: string
          id?: string
          position?: number
          proposal_id: string
          quantity?: number
          unit_amount_minor?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount_minor?: number | null
          created_at?: string
          description?: string
          id?: string
          position?: number
          proposal_id?: string
          quantity?: number
          unit_amount_minor?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_items_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      proposals: {
        Row: {
          brand_id: string
          client_snapshot: Json | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          currency: Database["public"]["Enums"]["invoice_currency"]
          decided_at: string | null
          deleted_at: string | null
          deliverables: string | null
          id: string
          investment: string | null
          issue_date: string
          issuer_snapshot: Json | null
          number: string
          overview: string | null
          project_id: string | null
          scope: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["proposal_status"]
          subtotal_minor: number
          tax_label: string | null
          tax_minor: number
          tax_rate: number
          terms: string | null
          timeline: string | null
          title: string
          total_minor: number
          updated_at: string
          valid_until: string | null
          workspace_id: string
        }
        Insert: {
          brand_id: string
          client_snapshot?: Json | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: Database["public"]["Enums"]["invoice_currency"]
          decided_at?: string | null
          deleted_at?: string | null
          deliverables?: string | null
          id?: string
          investment?: string | null
          issue_date?: string
          issuer_snapshot?: Json | null
          number: string
          overview?: string | null
          project_id?: string | null
          scope?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["proposal_status"]
          subtotal_minor?: number
          tax_label?: string | null
          tax_minor?: number
          tax_rate?: number
          terms?: string | null
          timeline?: string | null
          title: string
          total_minor?: number
          updated_at?: string
          valid_until?: string | null
          workspace_id: string
        }
        Update: {
          brand_id?: string
          client_snapshot?: Json | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: Database["public"]["Enums"]["invoice_currency"]
          decided_at?: string | null
          deleted_at?: string | null
          deliverables?: string | null
          id?: string
          investment?: string | null
          issue_date?: string
          issuer_snapshot?: Json | null
          number?: string
          overview?: string | null
          project_id?: string | null
          scope?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["proposal_status"]
          subtotal_minor?: number
          tax_label?: string | null
          tax_minor?: number
          tax_rate?: number
          terms?: string | null
          timeline?: string | null
          title?: string
          total_minor?: number
          updated_at?: string
          valid_until?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      renewals: {
        Row: {
          auto_renew: boolean
          brand_id: string | null
          category: Database["public"]["Enums"]["renewal_category"]
          contact_id: string | null
          cost_minor: number | null
          created_at: string
          created_by: string | null
          currency: Database["public"]["Enums"]["invoice_currency"]
          cycle: Database["public"]["Enums"]["renewal_cycle"]
          deleted_at: string | null
          id: string
          last_renewed_on: string | null
          login_url: string | null
          name: string
          next_renewal_on: string
          notes: string | null
          price_minor: number | null
          project_id: string | null
          reminder_days: number
          started_on: string
          status: Database["public"]["Enums"]["renewal_status"]
          updated_at: string
          vendor: string | null
          workspace_id: string
        }
        Insert: {
          auto_renew?: boolean
          brand_id?: string | null
          category?: Database["public"]["Enums"]["renewal_category"]
          contact_id?: string | null
          cost_minor?: number | null
          created_at?: string
          created_by?: string | null
          currency?: Database["public"]["Enums"]["invoice_currency"]
          cycle?: Database["public"]["Enums"]["renewal_cycle"]
          deleted_at?: string | null
          id?: string
          last_renewed_on?: string | null
          login_url?: string | null
          name: string
          next_renewal_on: string
          notes?: string | null
          price_minor?: number | null
          project_id?: string | null
          reminder_days?: number
          started_on?: string
          status?: Database["public"]["Enums"]["renewal_status"]
          updated_at?: string
          vendor?: string | null
          workspace_id: string
        }
        Update: {
          auto_renew?: boolean
          brand_id?: string | null
          category?: Database["public"]["Enums"]["renewal_category"]
          contact_id?: string | null
          cost_minor?: number | null
          created_at?: string
          created_by?: string | null
          currency?: Database["public"]["Enums"]["invoice_currency"]
          cycle?: Database["public"]["Enums"]["renewal_cycle"]
          deleted_at?: string | null
          id?: string
          last_renewed_on?: string | null
          login_url?: string | null
          name?: string
          next_renewal_on?: string
          notes?: string | null
          price_minor?: number | null
          project_id?: string | null
          reminder_days?: number
          started_on?: string
          status?: Database["public"]["Enums"]["renewal_status"]
          updated_at?: string
          vendor?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "renewals_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "renewals_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_links: {
        Row: {
          created_at: string
          created_by: string | null
          entity_id: string
          entity_type: string
          id: string
          kind: Database["public"]["Enums"]["link_kind"]
          name: string
          position: number
          updated_at: string
          url: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          entity_id: string
          entity_type: string
          id?: string
          kind?: Database["public"]["Enums"]["link_kind"]
          name: string
          position?: number
          updated_at?: string
          url: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          kind?: Database["public"]["Enums"]["link_kind"]
          name?: string
          position?: number
          updated_at?: string
          url?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "resource_links_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resource_links_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      task_assignees: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          task_id: string
          user_id: string
          workspace_id: string
        }
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          task_id: string
          user_id: string
          workspace_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          task_id?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_assignees_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_assignees_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_assignees_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "v_my_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_assignees_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_assignees_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      task_blockers: {
        Row: {
          body: string
          cleared_at: string | null
          cleared_by: string | null
          created_at: string
          created_by: string | null
          id: string
          task_id: string
          workspace_id: string
        }
        Insert: {
          body: string
          cleared_at?: string | null
          cleared_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          task_id: string
          workspace_id: string
        }
        Update: {
          body?: string
          cleared_at?: string | null
          cleared_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          task_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_blockers_cleared_by_fkey"
            columns: ["cleared_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_blockers_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_blockers_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_blockers_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      task_client_updates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          task_id: string
          workspace_id: string
        }
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          task_id: string
          workspace_id: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          task_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_client_updates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_client_updates_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_client_updates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      task_share_links: {
        Row: {
          created_at: string
          created_by: string | null
          enabled: boolean
          rotated_at: string
          task_id: string
          token: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          rotated_at?: string
          task_id: string
          token: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          rotated_at?: string
          task_id?: string
          token?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_share_links_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_share_links_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_share_links_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      task_checklist_items: {
        Row: {
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          id: string
          is_done: boolean
          position: number
          task_id: string
          title: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_done?: boolean
          position?: number
          task_id: string
          title: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_done?: boolean
          position?: number
          task_id?: string
          title?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_checklist_items_completed_by_fkey"
            columns: ["completed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_checklist_items_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_checklist_items_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_checklist_items_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "v_my_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_checklist_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          actual_minutes: number | null
          completed_at: string | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          custom_fields: Json
          deleted_at: string | null
          description: string | null
          due_at: string | null
          estimated_minutes: number | null
          id: string
          parent_task_id: string | null
          position: number
          priority: Database["public"]["Enums"]["task_priority"]
          project_id: string | null
          start_at: string | null
          status: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at: string
          workspace_id: string
        }
        Insert: {
          actual_minutes?: number | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: Json
          deleted_at?: string | null
          description?: string | null
          due_at?: string | null
          estimated_minutes?: number | null
          id?: string
          parent_task_id?: string | null
          position?: number
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string | null
          start_at?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          actual_minutes?: number | null
          completed_at?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          custom_fields?: Json
          deleted_at?: string | null
          description?: string | null
          due_at?: string | null
          estimated_minutes?: number | null
          id?: string
          parent_task_id?: string | null
          position?: number
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string | null
          start_at?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          title?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_parent_task_id_fkey"
            columns: ["parent_task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_parent_task_id_fkey"
            columns: ["parent_task_id"]
            isOneToOne: false
            referencedRelation: "v_my_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      transaction_categories: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          kind: Database["public"]["Enums"]["transaction_kind"]
          name: string
          position: number
          updated_at: string
          workspace_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind: Database["public"]["Enums"]["transaction_kind"]
          name: string
          position?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind?: Database["public"]["Enums"]["transaction_kind"]
          name?: string
          position?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transaction_categories_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transaction_categories_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount_poisha: number
          brand_id: string | null
          category_id: string | null
          contact_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          description: string | null
          id: string
          kind: Database["public"]["Enums"]["transaction_kind"]
          occurred_on: string
          payment_method: Database["public"]["Enums"]["payment_method"]
          project_id: string | null
          reference: string | null
          updated_at: string
          workspace_id: string
        }
        Insert: {
          amount_poisha: number
          brand_id?: string | null
          category_id?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          description?: string | null
          id?: string
          kind: Database["public"]["Enums"]["transaction_kind"]
          occurred_on: string
          payment_method?: Database["public"]["Enums"]["payment_method"]
          project_id?: string | null
          reference?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount_poisha?: number
          brand_id?: string | null
          category_id?: string | null
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          description?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["transaction_kind"]
          occurred_on?: string
          payment_method?: Database["public"]["Enums"]["payment_method"]
          project_id?: string | null
          reference?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "transaction_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          created_at: string
          id: string
          name: string
          settings: Json
          slug: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          settings?: Json
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          settings?: Json
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      v_dashboard_counts: {
        Row: {
          active_projects: number | null
          contacts: number | null
          open_deals: number | null
          tasks_due_today: number | null
          tasks_overdue: number | null
        }
        Relationships: []
      }
      v_deals_by_stage: {
        Row: {
          color: string | null
          deal_count: number | null
          is_lost: boolean | null
          is_won: boolean | null
          pipeline_id: string | null
          position: number | null
          stage_id: string | null
          stage_name: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_stages_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      v_my_tasks: {
        Row: {
          due_at: string | null
          id: string | null
          priority: Database["public"]["Enums"]["task_priority"] | null
          project_id: string | null
          status: Database["public"]["Enums"]["task_status"] | null
          title: string | null
          user_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_assignees_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_projects_at_risk"
            referencedColumns: ["id"]
          },
        ]
      }
      v_projects_at_risk: {
        Row: {
          code: string | null
          contact_id: string | null
          days_overdue: number | null
          due_date: string | null
          id: string | null
          name: string | null
          owner_id: string | null
        }
        Insert: {
          code?: string | null
          contact_id?: string | null
          days_overdue?: never
          due_date?: string | null
          id?: string | null
          name?: string | null
          owner_id?: string | null
        }
        Update: {
          code?: string | null
          contact_id?: string | null
          days_overdue?: never
          due_date?: string | null
          id?: string | null
          name?: string | null
          owner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      v_recent_activity: {
        Row: {
          action: string | null
          actor_id: string | null
          actor_name: string | null
          changes: Json | null
          created_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      advance_renewal: { Args: { p_id: string }; Returns: string }
      auth_role: {
        Args: never
        Returns: Database["public"]["Enums"]["user_role"]
      }
      auth_workspace_id: { Args: never; Returns: string }
      can_edit_task: { Args: { p_task_id: string }; Returns: boolean }
      public_task_by_token: { Args: { p_token: string }; Returns: Json }
      create_credential: {
        Args: {
          p_category: Database["public"]["Enums"]["credential_category"]
          p_contact_id?: string
          p_kind?: Database["public"]["Enums"]["credential_kind"]
          p_label: string
          p_notes?: string
          p_project_id: string
          p_secret: string
          p_url: string
          p_username: string
        }
        Returns: string
      }
      credential_key: { Args: never; Returns: string }
      delete_credential: {
        Args: { p_deleted?: boolean; p_id: string }
        Returns: undefined
      }
      finance_by_category: {
        Args: { p_from: string; p_to: string }
        Returns: {
          category_id: string
          category_name: string
          kind: Database["public"]["Enums"]["transaction_kind"]
          total_poisha: number
        }[]
      }
      finance_by_project: {
        Args: { p_from: string; p_to: string }
        Returns: {
          expense_poisha: number
          income_poisha: number
          project_id: string
          project_name: string
        }[]
      }
      finance_series: {
        Args: { p_bucket: string; p_from: string; p_to: string }
        Returns: {
          bucket: string
          expense_poisha: number
          income_poisha: number
        }[]
      }
      has_finance_access: { Args: never; Returns: boolean }
      is_admin: { Args: never; Returns: boolean }
      is_manager: { Args: never; Returns: boolean }
      is_super_admin: { Args: never; Returns: boolean }
      next_invoice_number: { Args: { p_brand_id: string }; Returns: string }
      next_proposal_number: { Args: { p_brand_id: string }; Returns: string }
      reveal_credential: {
        Args: { p_credential_id: string }
        Returns: {
          notes: string
          secret: string
          username: string
        }[]
      }
      touch_last_seen: { Args: never; Returns: undefined }
      update_credential: {
        Args: {
          p_category: Database["public"]["Enums"]["credential_category"]
          p_clear_notes?: boolean
          p_id: string
          p_kind?: Database["public"]["Enums"]["credential_kind"]
          p_label: string
          p_notes?: string
          p_secret?: string
          p_url: string
          p_username: string
        }
        Returns: undefined
      }
    }
    Enums: {
      contact_type: "person" | "company"
      credential_category:
        | "hosting"
        | "domain"
        | "cms"
        | "ftp"
        | "database"
        | "email"
        | "analytics"
        | "social"
        | "other"
      credential_kind: "stored" | "link"
      deal_status: "open" | "won" | "lost"
      invoice_currency: "BDT" | "USD" | "EUR" | "GBP"
      invoice_status: "draft" | "sent" | "paid" | "cancelled"
      link_kind: "video" | "document" | "design" | "repository" | "reference"
      payment_method:
        | "cash"
        | "bank_transfer"
        | "card"
        | "mobile_banking"
        | "cheque"
        | "other"
      project_status:
        | "planning"
        | "active"
        | "on_hold"
        | "completed"
        | "cancelled"
      proposal_status: "draft" | "sent" | "accepted" | "declined"
      renewal_category:
        | "hosting"
        | "domain"
        | "tool"
        | "ssl"
        | "email"
        | "maintenance"
        | "other"
      renewal_cycle:
        | "monthly"
        | "quarterly"
        | "half_yearly"
        | "yearly"
        | "biennial"
      renewal_status: "active" | "cancelled" | "lapsed"
      task_priority: "low" | "medium" | "high" | "urgent"
      task_status: "todo" | "in_progress" | "review" | "blocked" | "done"
      transaction_kind: "income" | "expense"
      user_role: "super_admin" | "admin" | "manager" | "member"
      user_status: "active" | "invited" | "suspended"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      contact_type: ["person", "company"],
      credential_category: [
        "hosting",
        "domain",
        "cms",
        "ftp",
        "database",
        "email",
        "analytics",
        "social",
        "other",
      ],
      credential_kind: ["stored", "link"],
      deal_status: ["open", "won", "lost"],
      invoice_currency: ["BDT", "USD", "EUR", "GBP"],
      invoice_status: ["draft", "sent", "paid", "cancelled"],
      link_kind: ["video", "document", "design", "repository", "reference"],
      payment_method: [
        "cash",
        "bank_transfer",
        "card",
        "mobile_banking",
        "cheque",
        "other",
      ],
      project_status: [
        "planning",
        "active",
        "on_hold",
        "completed",
        "cancelled",
      ],
      proposal_status: ["draft", "sent", "accepted", "declined"],
      renewal_category: [
        "hosting",
        "domain",
        "tool",
        "ssl",
        "email",
        "maintenance",
        "other",
      ],
      renewal_cycle: [
        "monthly",
        "quarterly",
        "half_yearly",
        "yearly",
        "biennial",
      ],
      renewal_status: ["active", "cancelled", "lapsed"],
      task_priority: ["low", "medium", "high", "urgent"],
      task_status: ["todo", "in_progress", "review", "blocked", "done"],
      transaction_kind: ["income", "expense"],
      user_role: ["super_admin", "admin", "manager", "member"],
      user_status: ["active", "invited", "suspended"],
    },
  },
} as const
