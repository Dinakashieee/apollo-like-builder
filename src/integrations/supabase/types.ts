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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      account_intelligence: {
        Row: {
          buying_stage: number
          company_name: string
          created_at: string
          domain: string | null
          fit_grade: string
          id: string
          intent_level: string
          notes: string | null
          signal_strength: string
          signals_error: string | null
          signals_evidence: NonNullable<Json>
          signals_generated_at: string | null
          signals_status: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          buying_stage?: number
          company_name: string
          created_at?: string
          domain?: string | null
          fit_grade?: string
          id?: string
          intent_level?: string
          notes?: string | null
          signal_strength?: string
          signals_error?: string | null
          signals_evidence?: NonNullable<Json>
          signals_generated_at?: string | null
          signals_status?: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          buying_stage?: number
          company_name?: string
          created_at?: string
          domain?: string | null
          fit_grade?: string
          id?: string
          intent_level?: string
          notes?: string | null
          signal_strength?: string
          signals_error?: string | null
          signals_evidence?: NonNullable<Json>
          signals_generated_at?: string | null
          signals_status?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_intelligence_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      activities: {
        Row: {
          created_at: string
          description: string
          id: string
          is_demo: boolean
          metadata: Json | null
          type: string
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          is_demo?: boolean
          metadata?: Json | null
          type: string
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          is_demo?: boolean
          metadata?: Json | null
          type?: string
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activities_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_campaign_leads: {
        Row: {
          assigned_to: string | null
          campaign_id: string
          company: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          message: string | null
          phone: string | null
          raw: NonNullable<Json>
          status: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          campaign_id: string
          company?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          message?: string | null
          phone?: string | null
          raw?: NonNullable<Json>
          status?: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          assigned_to?: string | null
          campaign_id?: string
          company?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          message?: string | null
          phone?: string | null
          raw?: NonNullable<Json>
          status?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_campaign_leads_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "ad_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_campaign_leads_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_campaigns: {
        Row: {
          auto_created: boolean
          created_at: string
          created_by: string | null
          id: string
          intake_token: string
          name: string
          platform: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          auto_created?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          intake_token?: string
          name: string
          platform?: string
          workspace_id: string
        }
        Update: {
          auto_created?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          intake_token?: string
          name?: string
          platform?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_campaigns_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      career_applications: {
        Row: {
          consent: boolean
          created_at: string
          cv_name: string | null
          cv_path: string | null
          email: string
          full_name: string
          id: string
          introduction: string
          location: string
          phone: string
          profile_url: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          consent: boolean
          created_at?: string
          cv_name?: string | null
          cv_path?: string | null
          email: string
          full_name: string
          id?: string
          introduction: string
          location: string
          phone: string
          profile_url?: string | null
          role?: string
        }
        Update: {
          consent?: boolean
          created_at?: string
          cv_name?: string | null
          cv_path?: string | null
          email?: string
          full_name?: string
          id?: string
          introduction?: string
          location?: string
          phone?: string
          profile_url?: string | null
          role?: string
        }
        Relationships: []
      }
      company_divisions: {
        Row: {
          buying_stage: number
          company_id: string
          created_at: string
          description: string | null
          fit_grade: string
          id: string
          intent_level: string
          kind: string
          name: string
          notes: string | null
          signal_strength: string
          signals_error: string | null
          signals_evidence: NonNullable<Json>
          signals_generated_at: string | null
          signals_status: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          buying_stage?: number
          company_id: string
          created_at?: string
          description?: string | null
          fit_grade?: string
          id?: string
          intent_level?: string
          kind?: string
          name: string
          notes?: string | null
          signal_strength?: string
          signals_error?: string | null
          signals_evidence?: NonNullable<Json>
          signals_generated_at?: string | null
          signals_status?: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          buying_stage?: number
          company_id?: string
          created_at?: string
          description?: string | null
          fit_grade?: string
          id?: string
          intent_level?: string
          kind?: string
          name?: string
          notes?: string | null
          signal_strength?: string
          signals_error?: string | null
          signals_evidence?: NonNullable<Json>
          signals_generated_at?: string | null
          signals_status?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_divisions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "account_intelligence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "company_divisions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      company_profiles: {
        Row: {
          company_name: string
          created_at: string
          description: string | null
          email_context: NonNullable<Json>
          id: string
          industries: string[] | null
          positioning: string | null
          products_summary: string | null
          solved_pain_points: string[] | null
          target_systems: string[] | null
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          created_at?: string
          description?: string | null
          email_context?: NonNullable<Json>
          id?: string
          industries?: string[] | null
          positioning?: string | null
          products_summary?: string | null
          solved_pain_points?: string[] | null
          target_systems?: string[] | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          company_name?: string
          created_at?: string
          description?: string | null
          email_context?: NonNullable<Json>
          id?: string
          industries?: string[] | null
          positioning?: string | null
          products_summary?: string | null
          solved_pain_points?: string[] | null
          target_systems?: string[] | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_profiles_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_ledger: {
        Row: {
          balance_after: number | null
          created_at: string
          credit_type: string
          delta: number
          id: string
          metadata: NonNullable<Json>
          reason: string
          ref_id: string | null
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          balance_after?: number | null
          created_at?: string
          credit_type: string
          delta: number
          id?: string
          metadata?: NonNullable<Json>
          reason: string
          ref_id?: string | null
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          balance_after?: number | null
          created_at?: string
          credit_type?: string
          delta?: number
          id?: string
          metadata?: NonNullable<Json>
          reason?: string
          ref_id?: string | null
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: []
      }
      daily_work_tasks: {
        Row: {
          created_at: string
          id: string
          note: string
          status: string
          update_id: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note: string
          status?: string
          update_id: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string
          status?: string
          update_id?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_work_tasks_update_id_fkey"
            columns: ["update_id"]
            isOneToOne: false
            referencedRelation: "daily_work_updates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_work_tasks_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_work_updates: {
        Row: {
          blockers: string
          chat_message: string | null
          chat_result: Json | null
          completed: string
          created_at: string
          id: string
          next_steps: string
          timezone: string
          updated_at: string
          user_id: string
          work_date: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          blockers?: string
          chat_message?: string | null
          chat_result?: Json | null
          completed: string
          created_at?: string
          id?: string
          next_steps?: string
          timezone: string
          updated_at?: string
          user_id?: string
          work_date: string
          workspace_id: string
        }
        Update: {
          blockers?: string
          chat_message?: string | null
          chat_result?: Json | null
          completed?: string
          created_at?: string
          id?: string
          next_steps?: string
          timezone?: string
          updated_at?: string
          user_id?: string
          work_date?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_work_updates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      demo_requests: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          phone: string | null
          preferred_time: string | null
          source: string | null
          team_size: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          phone?: string | null
          preferred_time?: string | null
          source?: string | null
          team_size?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          phone?: string | null
          preferred_time?: string | null
          source?: string | null
          team_size?: string | null
        }
        Relationships: []
      }
      email_accounts: {
        Row: {
          access_token: string | null
          access_token_expires_at: string | null
          created_at: string
          display_name: string | null
          email_address: string
          gmail_history_id: string | null
          gmail_watch_expires_at: string | null
          id: string
          is_demo: boolean
          last_error: string | null
          last_synced_at: string | null
          ms_subscription_expires_at: string | null
          ms_subscription_id: string | null
          ms_tenant_id: string | null
          provider: Database["public"]["Enums"]["email_account_provider"]
          refresh_token: string
          status: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          access_token_expires_at?: string | null
          created_at?: string
          display_name?: string | null
          email_address: string
          gmail_history_id?: string | null
          gmail_watch_expires_at?: string | null
          id?: string
          is_demo?: boolean
          last_error?: string | null
          last_synced_at?: string | null
          ms_subscription_expires_at?: string | null
          ms_subscription_id?: string | null
          ms_tenant_id?: string | null
          provider: Database["public"]["Enums"]["email_account_provider"]
          refresh_token: string
          status?: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          access_token?: string | null
          access_token_expires_at?: string | null
          created_at?: string
          display_name?: string | null
          email_address?: string
          gmail_history_id?: string | null
          gmail_watch_expires_at?: string | null
          id?: string
          is_demo?: boolean
          last_error?: string | null
          last_synced_at?: string | null
          ms_subscription_expires_at?: string | null
          ms_subscription_id?: string | null
          ms_tenant_id?: string | null
          provider?: Database["public"]["Enums"]["email_account_provider"]
          refresh_token?: string
          status?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: []
      }
      email_messages: {
        Row: {
          account_id: string
          analysis_confidence: number | null
          analyzed_at: string | null
          body_html: string | null
          body_text: string | null
          cc_emails: string[]
          created_at: string
          direction: Database["public"]["Enums"]["email_message_direction"]
          from_email: string
          from_name: string | null
          id: string
          in_reply_to: string | null
          is_demo: boolean
          is_read: boolean
          provider_message_id: string
          received_at: string | null
          reply_intent: string | null
          reply_summary: string | null
          reply_temperature:
            | Database["public"]["Enums"]["reply_temperature"]
            | null
          rfc822_message_id: string | null
          sent_at: string
          snippet: string | null
          subject: string | null
          suggested_next_step: string | null
          thread_id: string
          to_emails: string[]
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          analysis_confidence?: number | null
          analyzed_at?: string | null
          body_html?: string | null
          body_text?: string | null
          cc_emails?: string[]
          created_at?: string
          direction: Database["public"]["Enums"]["email_message_direction"]
          from_email: string
          from_name?: string | null
          id?: string
          in_reply_to?: string | null
          is_demo?: boolean
          is_read?: boolean
          provider_message_id: string
          received_at?: string | null
          reply_intent?: string | null
          reply_summary?: string | null
          reply_temperature?:
            | Database["public"]["Enums"]["reply_temperature"]
            | null
          rfc822_message_id?: string | null
          sent_at?: string
          snippet?: string | null
          subject?: string | null
          suggested_next_step?: string | null
          thread_id: string
          to_emails?: string[]
          workspace_id: string
        }
        Update: {
          account_id?: string
          analysis_confidence?: number | null
          analyzed_at?: string | null
          body_html?: string | null
          body_text?: string | null
          cc_emails?: string[]
          created_at?: string
          direction?: Database["public"]["Enums"]["email_message_direction"]
          from_email?: string
          from_name?: string | null
          id?: string
          in_reply_to?: string | null
          is_demo?: boolean
          is_read?: boolean
          provider_message_id?: string
          received_at?: string | null
          reply_intent?: string | null
          reply_summary?: string | null
          reply_temperature?:
            | Database["public"]["Enums"]["reply_temperature"]
            | null
          rfc822_message_id?: string | null
          sent_at?: string
          snippet?: string | null
          subject?: string | null
          suggested_next_step?: string | null
          thread_id?: string
          to_emails?: string[]
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_messages_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          is_demo: boolean
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          is_demo?: boolean
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          is_demo?: boolean
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_sender_settings: {
        Row: {
          created_at: string
          from_email: string | null
          from_name: string | null
          id: string
          last_verification_sent_at: string | null
          mode: string
          reply_to: string | null
          updated_at: string
          verification_code: string | null
          verified: boolean
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_email?: string | null
          from_name?: string | null
          id?: string
          last_verification_sent_at?: string | null
          mode?: string
          reply_to?: string | null
          updated_at?: string
          verification_code?: string | null
          verified?: boolean
          workspace_id: string
        }
        Update: {
          created_at?: string
          from_email?: string | null
          from_name?: string | null
          id?: string
          last_verification_sent_at?: string | null
          mode?: string
          reply_to?: string | null
          updated_at?: string
          verification_code?: string | null
          verified?: boolean
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_sender_settings_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      email_signatures: {
        Row: {
          content: string
          created_at: string
          id: string
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_threads: {
        Row: {
          account_id: string
          created_at: string
          id: string
          is_demo: boolean
          last_message_at: string
          lead_id: string | null
          participants: string[]
          provider_thread_id: string
          subject: string | null
          unread_count: number
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          id?: string
          is_demo?: boolean
          last_message_at?: string
          lead_id?: string | null
          participants?: string[]
          provider_thread_id: string
          subject?: string | null
          unread_count?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          account_id?: string
          created_at?: string
          id?: string
          is_demo?: boolean
          last_message_at?: string
          lead_id?: string | null
          participants?: string[]
          provider_thread_id?: string
          subject?: string | null
          unread_count?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_threads_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      follow_up_reminders: {
        Row: {
          created_at: string
          due_at: string
          id: string
          lead_id: string | null
          note: string | null
          source: string
          source_message_id: string | null
          status: string
          thread_id: string | null
          updated_at: string
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_at: string
          id?: string
          lead_id?: string | null
          note?: string | null
          source?: string
          source_message_id?: string | null
          status?: string
          thread_id?: string | null
          updated_at?: string
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          due_at?: string
          id?: string
          lead_id?: string | null
          note?: string | null
          source?: string
          source_message_id?: string | null
          status?: string
          thread_id?: string | null
          updated_at?: string
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: []
      }
      landing_page_views: {
        Row: {
          country: string | null
          created_at: string
          cta_clicked: boolean
          cta_index: number | null
          duration_ms: number | null
          id: string
          page_id: string
          referrer: string | null
          user_agent: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          cta_clicked?: boolean
          cta_index?: number | null
          duration_ms?: number | null
          id?: string
          page_id: string
          referrer?: string | null
          user_agent?: string | null
          visitor_id?: string | null
        }
        Update: {
          country?: string | null
          created_at?: string
          cta_clicked?: boolean
          cta_index?: number | null
          duration_ms?: number | null
          id?: string
          page_id?: string
          referrer?: string | null
          user_agent?: string | null
          visitor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "landing_page_views_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: false
            referencedRelation: "landing_pages"
            referencedColumns: ["id"]
          },
        ]
      }
      landing_pages: {
        Row: {
          accent_color: string | null
          blocks: NonNullable<Json>
          body: string | null
          brand_colors: NonNullable<Json>
          campaign_id: string | null
          created_at: string
          created_by: string
          cta_label: string | null
          cta_url: string | null
          ctas: NonNullable<Json>
          custom_domain: string | null
          custom_path: string | null
          headline: string | null
          hero_image_url: string | null
          id: string
          lead_id: string | null
          logo_url: string | null
          prospect_company: string | null
          prospect_name: string | null
          published: boolean
          slug: string
          subheadline: string | null
          template: string
          title: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          blocks?: NonNullable<Json>
          body?: string | null
          brand_colors?: NonNullable<Json>
          campaign_id?: string | null
          created_at?: string
          created_by: string
          cta_label?: string | null
          cta_url?: string | null
          ctas?: NonNullable<Json>
          custom_domain?: string | null
          custom_path?: string | null
          headline?: string | null
          hero_image_url?: string | null
          id?: string
          lead_id?: string | null
          logo_url?: string | null
          prospect_company?: string | null
          prospect_name?: string | null
          published?: boolean
          slug: string
          subheadline?: string | null
          template?: string
          title: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          accent_color?: string | null
          blocks?: NonNullable<Json>
          body?: string | null
          brand_colors?: NonNullable<Json>
          campaign_id?: string | null
          created_at?: string
          created_by?: string
          cta_label?: string | null
          cta_url?: string | null
          ctas?: NonNullable<Json>
          custom_domain?: string | null
          custom_path?: string | null
          headline?: string | null
          hero_image_url?: string | null
          id?: string
          lead_id?: string | null
          logo_url?: string | null
          prospect_company?: string | null
          prospect_name?: string | null
          published?: boolean
          slug?: string
          subheadline?: string | null
          template?: string
          title?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "landing_pages_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "landing_pages_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_list_members: {
        Row: {
          created_at: string
          lead_id: string
          list_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          lead_id: string
          list_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          lead_id?: string
          list_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_list_members_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_list_members_list_id_workspace_id_fkey"
            columns: ["list_id", "workspace_id"]
            isOneToOne: false
            referencedRelation: "lead_lists"
            referencedColumns: ["id", "workspace_id"]
          },
        ]
      }
      lead_lists: {
        Row: {
          created_at: string
          created_by: string
          id: string
          name: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string
          id?: string
          name: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_lists_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          company_name: string
          contact_name: string | null
          country: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          industry: string | null
          is_demo: boolean
          last_reply_at: string | null
          last_reply_temperature:
            | Database["public"]["Enums"]["reply_temperature"]
            | null
          linkedin_company_url: string | null
          notes: string | null
          pain_points: string[] | null
          phone: string | null
          reply_count: number
          role: string | null
          score: number | null
          source: string | null
          status: Database["public"]["Enums"]["lead_status"]
          systems_in_use: string[] | null
          tools: string[] | null
          updated_at: string
          whatsapp_phone: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          contact_name?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          industry?: string | null
          is_demo?: boolean
          last_reply_at?: string | null
          last_reply_temperature?:
            | Database["public"]["Enums"]["reply_temperature"]
            | null
          linkedin_company_url?: string | null
          notes?: string | null
          pain_points?: string[] | null
          phone?: string | null
          reply_count?: number
          role?: string | null
          score?: number | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          systems_in_use?: string[] | null
          tools?: string[] | null
          updated_at?: string
          whatsapp_phone?: string | null
          workspace_id: string
        }
        Update: {
          company_name?: string
          contact_name?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          industry?: string | null
          is_demo?: boolean
          last_reply_at?: string | null
          last_reply_temperature?:
            | Database["public"]["Enums"]["reply_temperature"]
            | null
          linkedin_company_url?: string | null
          notes?: string | null
          pain_points?: string[] | null
          phone?: string | null
          reply_count?: number
          role?: string | null
          score?: number | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          systems_in_use?: string[] | null
          tools?: string[] | null
          updated_at?: string
          whatsapp_phone?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      market_intelligence: {
        Row: {
          created_at: string
          focus_recommendations: NonNullable<Json>
          market_pain_points: NonNullable<Json>
          market_trends: NonNullable<Json>
          refreshed_at: string
          trends_refreshed_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          focus_recommendations?: NonNullable<Json>
          market_pain_points?: NonNullable<Json>
          market_trends?: NonNullable<Json>
          refreshed_at?: string
          trends_refreshed_at?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          focus_recommendations?: NonNullable<Json>
          market_pain_points?: NonNullable<Json>
          market_trends?: NonNullable<Json>
          refreshed_at?: string
          trends_refreshed_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "market_intelligence_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read: boolean
          title: string
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read?: boolean
          title: string
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read?: boolean
          title?: string
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      oauth_state: {
        Row: {
          created_at: string
          expires_at: string
          provider: string
          redirect_to: string | null
          state: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          provider: string
          redirect_to?: string | null
          state: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          provider?: string
          redirect_to?: string | null
          state?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: []
      }
      opportunities: {
        Row: {
          created_at: string
          id: string
          industry: string | null
          is_demo: boolean
          level: Database["public"]["Enums"]["opportunity_level"] | null
          problem: string | null
          rationale: string | null
          score: number | null
          title: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          industry?: string | null
          is_demo?: boolean
          level?: Database["public"]["Enums"]["opportunity_level"] | null
          problem?: string | null
          rationale?: string | null
          score?: number | null
          title: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          industry?: string | null
          is_demo?: boolean
          level?: Database["public"]["Enums"]["opportunity_level"] | null
          problem?: string | null
          rationale?: string | null
          score?: number | null
          title?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunities_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_workspace_id_fkey"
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
          default_email_signature_id: string | null
          email: string
          email_signature: string | null
          full_name: string | null
          id: string
          inbox_prompt_dismissed_at: string | null
          preferred_mail_client: string | null
          sender_email: string | null
          sender_name: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          default_email_signature_id?: string | null
          email: string
          email_signature?: string | null
          full_name?: string | null
          id: string
          inbox_prompt_dismissed_at?: string | null
          preferred_mail_client?: string | null
          sender_email?: string | null
          sender_name?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          default_email_signature_id?: string | null
          email?: string
          email_signature?: string | null
          full_name?: string | null
          id?: string
          inbox_prompt_dismissed_at?: string | null
          preferred_mail_client?: string | null
          sender_email?: string | null
          sender_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      scheduled_emails: {
        Row: {
          account_id: string | null
          body: string
          created_at: string
          error: string | null
          id: string
          in_reply_to_message_id: string | null
          lead_id: string | null
          retry_after: string | null
          scheduled_for: string
          send_via: string
          sent_at: string | null
          status: string
          subject: string | null
          thread_id: string | null
          to_email: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          body: string
          created_at?: string
          error?: string | null
          id?: string
          in_reply_to_message_id?: string | null
          lead_id?: string | null
          retry_after?: string | null
          scheduled_for: string
          send_via?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          thread_id?: string | null
          to_email: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          account_id?: string | null
          body?: string
          created_at?: string
          error?: string | null
          id?: string
          in_reply_to_message_id?: string | null
          lead_id?: string | null
          retry_after?: string | null
          scheduled_for?: string
          send_via?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
          thread_id?: string | null
          to_email?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: []
      }
      sequence_enrollments: {
        Row: {
          completed_at: string | null
          created_at: string
          enrolled_at: string
          id: string
          is_demo: boolean
          lead_id: string
          sequence_id: string
          status: Database["public"]["Enums"]["enrollment_status"]
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          enrolled_at?: string
          id?: string
          is_demo?: boolean
          lead_id: string
          sequence_id: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          enrolled_at?: string
          id?: string
          is_demo?: boolean
          lead_id?: string
          sequence_id?: string
          status?: Database["public"]["Enums"]["enrollment_status"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sequence_enrollments_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sequence_enrollments_sequence_id_fkey"
            columns: ["sequence_id"]
            isOneToOne: false
            referencedRelation: "sequences"
            referencedColumns: ["id"]
          },
        ]
      }
      sequence_step_status: {
        Row: {
          created_at: string
          due_at: string
          enrollment_id: string
          id: string
          sent_at: string | null
          status: Database["public"]["Enums"]["step_status"]
          step_id: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          due_at: string
          enrollment_id: string
          id?: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["step_status"]
          step_id: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          due_at?: string
          enrollment_id?: string
          id?: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["step_status"]
          step_id?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sequence_step_status_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "sequence_enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sequence_step_status_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "sequence_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      sequence_steps: {
        Row: {
          body_template: string
          created_at: string
          day_offset: number
          id: string
          is_demo: boolean
          sequence_id: string
          step_order: number
          subject_template: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          body_template?: string
          created_at?: string
          day_offset?: number
          id?: string
          is_demo?: boolean
          sequence_id: string
          step_order: number
          subject_template?: string
          workspace_id: string
        }
        Update: {
          body_template?: string
          created_at?: string
          day_offset?: number
          id?: string
          is_demo?: boolean
          sequence_id?: string
          step_order?: number
          subject_template?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sequence_steps_sequence_id_fkey"
            columns: ["sequence_id"]
            isOneToOne: false
            referencedRelation: "sequences"
            referencedColumns: ["id"]
          },
        ]
      }
      sequences: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          id: string
          is_demo: boolean
          name: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          is_demo?: boolean
          name: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          id?: string
          is_demo?: boolean
          name?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: []
      }
      signalhire_credit_purchases: {
        Row: {
          amount_usd: number
          created_at: string
          credits: number
          is_subscription: boolean
          paypal_order_id: string
          paypal_subscription_id: string | null
          plan_id: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          amount_usd: number
          created_at?: string
          credits: number
          is_subscription?: boolean
          paypal_order_id: string
          paypal_subscription_id?: string | null
          plan_id: string
          user_id: string
          workspace_id: string
        }
        Update: {
          amount_usd?: number
          created_at?: string
          credits?: number
          is_subscription?: boolean
          paypal_order_id?: string
          paypal_subscription_id?: string | null
          plan_id?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "signalhire_credit_purchases_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      signalhire_searches: {
        Row: {
          callback_token: string | null
          completed_at: string | null
          created_at: string
          error: string | null
          filters: NonNullable<Json>
          id: string
          profiles_count: number
          request_id: string | null
          results: NonNullable<Json>
          status: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          callback_token?: string | null
          completed_at?: string | null
          created_at?: string
          error?: string | null
          filters?: NonNullable<Json>
          id?: string
          profiles_count?: number
          request_id?: string | null
          results?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          callback_token?: string | null
          completed_at?: string | null
          created_at?: string
          error?: string | null
          filters?: NonNullable<Json>
          id?: string
          profiles_count?: number
          request_id?: string | null
          results?: NonNullable<Json>
          status?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "signalhire_searches_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id?: string
          paddle_subscription_id?: string
          price_id?: string
          product_id?: string
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      target_generation_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          message: string | null
          mode: string
          progress: number
          result: Json | null
          status: string
          updated_at: string
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          message?: string | null
          mode?: string
          progress?: number
          result?: Json | null
          status?: string
          updated_at?: string
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          message?: string | null
          mode?: string
          progress?: number
          result?: Json | null
          status?: string
          updated_at?: string
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "target_generation_jobs_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          created_at: string
          id: string
          message: string
          status: Database["public"]["Enums"]["ticket_status"]
          subject: string
          updated_at: string
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message: string
          status?: Database["public"]["Enums"]["ticket_status"]
          subject: string
          updated_at?: string
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          status?: Database["public"]["Enums"]["ticket_status"]
          subject?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tickets_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_counters: {
        Row: {
          ai_emails_used: number
          created_at: string
          id: string
          period_start: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          ai_emails_used?: number
          created_at?: string
          id?: string
          period_start: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          ai_emails_used?: number
          created_at?: string
          id?: string
          period_start?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: []
      }
      user_api_keys: {
        Row: {
          api_key: string
          created_at: string
          id: string
          label: string | null
          provider: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          created_at?: string
          id?: string
          label?: string | null
          provider: string
          user_id: string
        }
        Update: {
          api_key?: string
          created_at?: string
          id?: string
          label?: string | null
          provider?: string
          user_id?: string
        }
        Relationships: []
      }
      user_dashboard_prefs: {
        Row: {
          updated_at: string
          user_id: string
          visible_tiles: string[]
        }
        ComputedFields: never
        Insert: {
          updated_at?: string
          user_id: string
          visible_tiles?: string[]
        }
        Update: {
          updated_at?: string
          user_id?: string
          visible_tiles?: string[]
        }
        Relationships: []
      }
      user_email_sending_state: {
        Row: {
          paused: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          paused?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          paused?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_oauth_apps: {
        Row: {
          client_id: string
          client_secret: string
          created_at: string
          created_by: string
          id: string
          label: string | null
          provider: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          client_secret: string
          created_at?: string
          created_by: string
          id?: string
          label?: string | null
          provider: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          client_id?: string
          client_secret?: string
          created_at?: string
          created_by?: string
          id?: string
          label?: string | null
          provider?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: []
      }
      waitlist_signups: {
        Row: {
          business_name: string
          created_at: string
          designation: string
          email: string
          full_name: string
          id: string
          mobile: string
          notes: string | null
          status: Database["public"]["Enums"]["waitlist_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_name: string
          created_at?: string
          designation: string
          email: string
          full_name: string
          id?: string
          mobile: string
          notes?: string | null
          status?: Database["public"]["Enums"]["waitlist_status"]
          updated_at?: string
        }
        Update: {
          business_name?: string
          created_at?: string
          designation?: string
          email?: string
          full_name?: string
          id?: string
          mobile?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["waitlist_status"]
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          body: string
          created_at: string
          direction: string
          id: string
          lead_id: string
          phone: string
          phone_matches_lead: boolean
          sent_at: string
          sent_via: string | null
          twilio_sid: string | null
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          direction: string
          id?: string
          lead_id: string
          phone: string
          phone_matches_lead?: boolean
          sent_at?: string
          sent_via?: string | null
          twilio_sid?: string | null
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          body?: string
          created_at?: string
          direction?: string
          id?: string
          lead_id?: string
          phone?: string
          phone_matches_lead?: boolean
          sent_at?: string
          sent_via?: string | null
          twilio_sid?: string | null
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: []
      }
      workspace_addons: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          quantity: number
          status: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          quantity?: number
          status?: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id?: string
          paddle_subscription_id?: string
          price_id?: string
          product_id?: string
          quantity?: number
          status?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: []
      }
      workspace_invites: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          token: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          id?: string
          invited_by: string
          role?: Database["public"]["Enums"]["app_role"]
          token?: string
          workspace_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["app_role"]
          token?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_invites_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_lead_intake: {
        Row: {
          created_at: string
          token: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          token?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          token?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_lead_intake_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_signalhire_credits: {
        Row: {
          balance: number
          lifetime_purchased: number
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          lifetime_purchased?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          balance?: number
          lifetime_purchased?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_signalhire_credits_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_team_roles: {
        Row: {
          role: Database["public"]["Enums"]["team_role"]
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          role?: Database["public"]["Enums"]["team_role"]
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          role?: Database["public"]["Enums"]["team_role"]
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_team_roles_workspace_id_fkey"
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
          demo_banner_dismissed_at: string | null
          demo_seeded_at: string | null
          id: string
          name: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          demo_banner_dismissed_at?: string | null
          demo_seeded_at?: string | null
          id?: string
          name: string
          owner_id: string
        }
        Update: {
          created_at?: string
          demo_banner_dismissed_at?: string | null
          demo_seeded_at?: string | null
          id?: string
          name?: string
          owner_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_daily_chat_update: {
        Args: {
          _blockers: string
          _changes: Json
          _completed: string
          _message: string
          _next_steps: string
          _notices: Json
          _timezone: string
          _work_date: string
          _workspace_id: string
        }
        Returns: Json
      }
      campaign_intake_token: { Args: { _campaign_id: string }; Returns: string }
      can_customize_landing: {
        Args: { _workspace_id: string }
        Returns: boolean
      }
      can_manage_campaign_leads: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: boolean
      }
      consume_signalhire_credit: {
        Args: { _amount?: number; _workspace_id: string }
        Returns: number
      }
      current_lead_count: { Args: { _workspace_id: string }; Returns: number }
      daily_next_step_lines: {
        Args: { _text: string }
        Returns: {
          note: string
        }[]
      }
      defer_email_for_break: {
        Args: { message_id: number }
        Returns: undefined
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_current_ai_emails: {
        Args: { _workspace_id: string }
        Returns: number
      }
      get_public_landing_design: {
        Args: { _page_id: string }
        Returns: {
          brand_colors: Json
          hero_image_url: string
        }[]
      }
      get_public_landing_page: {
        Args: { _host?: string; _path?: string; _slug?: string }
        Returns: {
          accent_color: string
          blocks: Json
          body: string
          cta_label: string
          cta_url: string
          ctas: Json
          custom_domain: string
          custom_path: string
          headline: string
          id: string
          logo_url: string
          prospect_company: string
          prospect_name: string
          slug: string
          subheadline: string
          template: string
          title: string
        }[]
      }
      get_user_tier: { Args: { _user_id: string }; Returns: string }
      get_workspace_owner_tier: {
        Args: { _workspace_id: string }
        Returns: string
      }
      grant_signalhire_credits:
        | {
            Args: {
              _credits: number
              _external_id: string
              _source: string
              _workspace_id: string
            }
            Returns: number
          }
        | {
            Args: {
              _amount_usd: number
              _credits: number
              _is_subscription?: boolean
              _paypal_order_id: string
              _paypal_subscription_id?: string
              _plan_id: string
              _user_id: string
              _workspace_id: string
            }
            Returns: number
          }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      increment_ai_emails: { Args: { _workspace_id: string }; Returns: number }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_platform_admin: { Args: { _user_id: string }; Returns: boolean }
      is_workspace_member: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: boolean
      }
      is_workspace_owner: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: boolean
      }
      log_landing_view: {
        Args: {
          _referrer?: string
          _slug: string
          _user_agent?: string
          _visitor_id: string
        }
        Returns: string
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      personal_dashboard_summary: {
        Args: { _end: string; _start: string; _workspace_id: string }
        Returns: Json
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      reserve_landing_image_credit: {
        Args: { _workspace_id: string }
        Returns: boolean
      }
      select_due_scheduled_emails: {
        Args: { _now?: string }
        Returns: {
          account_id: string | null
          body: string
          created_at: string
          error: string | null
          id: string
          in_reply_to_message_id: string | null
          lead_id: string | null
          retry_after: string | null
          scheduled_for: string
          send_via: string
          sent_at: string | null
          status: string
          subject: string | null
          thread_id: string | null
          to_email: string
          updated_at: string
          user_id: string
          workspace_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "scheduled_emails"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      team_role_of: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: Database["public"]["Enums"]["team_role"]
      }
      track_landing_view: {
        Args: {
          _cta_clicked?: boolean
          _cta_index?: number
          _duration_ms?: number
          _view_id: string
          _visitor_id: string
        }
        Returns: undefined
      }
      workspace_extra_credits: {
        Args: { _workspace_id: string }
        Returns: number
      }
      workspace_extra_seats: {
        Args: { _workspace_id: string }
        Returns: number
      }
      workspace_sends_today: {
        Args: { _workspace_id: string }
        Returns: {
          recent: number
          total: number
        }[]
      }
    }
    Enums: {
      app_role: "owner" | "member"
      email_account_provider: "gmail" | "outlook"
      email_message_direction: "outbound" | "inbound"
      enrollment_status: "active" | "paused" | "completed" | "stopped"
      lead_status: "new" | "contacted" | "qualified" | "won" | "lost"
      opportunity_level: "high" | "medium" | "low"
      reply_temperature: "hot" | "warm" | "cold" | "neutral"
      step_status: "pending" | "sent" | "skipped"
      team_role: "admin" | "marketing" | "sales"
      ticket_status: "open" | "in_progress" | "resolved"
      waitlist_status: "waiting" | "invited" | "converted" | "rejected"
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
  public: {
    Enums: {
      app_role: ["owner", "member"],
      email_account_provider: ["gmail", "outlook"],
      email_message_direction: ["outbound", "inbound"],
      enrollment_status: ["active", "paused", "completed", "stopped"],
      lead_status: ["new", "contacted", "qualified", "won", "lost"],
      opportunity_level: ["high", "medium", "low"],
      reply_temperature: ["hot", "warm", "cold", "neutral"],
      step_status: ["pending", "sent", "skipped"],
      team_role: ["admin", "marketing", "sales"],
      ticket_status: ["open", "in_progress", "resolved"],
      waitlist_status: ["waiting", "invited", "converted", "rejected"],
    },
  },
} as const
