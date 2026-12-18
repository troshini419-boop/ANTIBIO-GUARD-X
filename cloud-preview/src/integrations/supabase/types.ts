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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      antibiotics: {
        Row: {
          code: string
          drug_class: string
          name: string
        }
        ComputedFields: never
        Insert: {
          code: string
          drug_class: string
          name: string
        }
        Update: {
          code?: string
          drug_class?: string
          name?: string
        }
        Relationships: []
      }
      audit_events: {
        Row: {
          action: string
          created_at: string
          entity_id: string | null
          id: string
          is_public_demo: boolean
          metadata: NonNullable<Json>
          summary: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          entity_id?: string | null
          id?: string
          is_public_demo?: boolean
          metadata?: NonNullable<Json>
          summary: string
        }
        Update: {
          action?: string
          created_at?: string
          entity_id?: string | null
          id?: string
          is_public_demo?: boolean
          metadata?: NonNullable<Json>
          summary?: string
        }
        Relationships: []
      }
      cultures: {
        Row: {
          baseline_pending: boolean
          collected_at: string
          created_at: string
          id: string
          is_baseline: boolean
          is_public_demo: boolean
          organism_code: string | null
          origin: string
          priority: string
          resulted_at: string | null
          sample_id: string
          specimen: string
          status: string
          ward_id: string
        }
        ComputedFields: never
        Insert: {
          baseline_pending?: boolean
          collected_at: string
          created_at?: string
          id?: string
          is_baseline?: boolean
          is_public_demo?: boolean
          organism_code?: string | null
          origin?: string
          priority?: string
          resulted_at?: string | null
          sample_id: string
          specimen: string
          status?: string
          ward_id: string
        }
        Update: {
          baseline_pending?: boolean
          collected_at?: string
          created_at?: string
          id?: string
          is_baseline?: boolean
          is_public_demo?: boolean
          organism_code?: string | null
          origin?: string
          priority?: string
          resulted_at?: string | null
          sample_id?: string
          specimen?: string
          status?: string
          ward_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cultures_organism_code_fkey"
            columns: ["organism_code"]
            isOneToOne: false
            referencedRelation: "antibiogram_summary"
            referencedColumns: ["organism_code"]
          },
          {
            foreignKeyName: "cultures_organism_code_fkey"
            columns: ["organism_code"]
            isOneToOne: false
            referencedRelation: "organisms"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "cultures_ward_id_fkey"
            columns: ["ward_id"]
            isOneToOne: false
            referencedRelation: "ward_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultures_ward_id_fkey"
            columns: ["ward_id"]
            isOneToOne: false
            referencedRelation: "wards"
            referencedColumns: ["id"]
          },
        ]
      }
      import_events: {
        Row: {
          created_at: string
          details: NonNullable<Json>
          filename: string
          id: string
          is_public_demo: boolean
          rows_accepted: number
          rows_rejected: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          details?: NonNullable<Json>
          filename: string
          id?: string
          is_public_demo?: boolean
          rows_accepted?: number
          rows_rejected?: number
          status: string
        }
        Update: {
          created_at?: string
          details?: NonNullable<Json>
          filename?: string
          id?: string
          is_public_demo?: boolean
          rows_accepted?: number
          rows_rejected?: number
          status?: string
        }
        Relationships: []
      }
      organisms: {
        Row: {
          code: string
          gram_stain: string
          name: string
        }
        ComputedFields: never
        Insert: {
          code: string
          gram_stain: string
          name: string
        }
        Update: {
          code?: string
          gram_stain?: string
          name?: string
        }
        Relationships: []
      }
      susceptibilities: {
        Row: {
          antibiotic_code: string
          culture_id: string
          id: string
          result: string
        }
        ComputedFields: never
        Insert: {
          antibiotic_code: string
          culture_id: string
          id?: string
          result: string
        }
        Update: {
          antibiotic_code?: string
          culture_id?: string
          id?: string
          result?: string
        }
        Relationships: [
          {
            foreignKeyName: "susceptibilities_antibiotic_code_fkey"
            columns: ["antibiotic_code"]
            isOneToOne: false
            referencedRelation: "antibiogram_summary"
            referencedColumns: ["antibiotic_code"]
          },
          {
            foreignKeyName: "susceptibilities_antibiotic_code_fkey"
            columns: ["antibiotic_code"]
            isOneToOne: false
            referencedRelation: "antibiotics"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "susceptibilities_culture_id_fkey"
            columns: ["culture_id"]
            isOneToOne: false
            referencedRelation: "cultures"
            referencedColumns: ["id"]
          },
        ]
      }
      wards: {
        Row: {
          bed_count: number
          id: string
          name: string
          setting: string
        }
        ComputedFields: never
        Insert: {
          bed_count: number
          id: string
          name: string
          setting: string
        }
        Update: {
          bed_count?: number
          id?: string
          name?: string
          setting?: string
        }
        Relationships: []
      }
    }
    Views: {
      antibiogram_summary: {
        Row: {
          antibiotic_code: string | null
          antibiotic_name: string | null
          drug_class: string | null
          intermediate: number | null
          organism_code: string | null
          organism_name: string | null
          resistance_pct: number | null
          resistant: number | null
          susceptibility_pct: number | null
          susceptible: number | null
          tested: number | null
          ward_id: string | null
          ward_name: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "cultures_ward_id_fkey"
            columns: ["ward_id"]
            isOneToOne: false
            referencedRelation: "ward_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultures_ward_id_fkey"
            columns: ["ward_id"]
            isOneToOne: false
            referencedRelation: "wards"
            referencedColumns: ["id"]
          },
        ]
      }
      trend_summary: {
        Row: {
          antibiotic_code: string | null
          antibiotic_name: string | null
          month_start: string | null
          organism_code: string | null
          organism_name: string | null
          resistance_pct: number | null
          resistant: number | null
          susceptible: number | null
          tested: number | null
          ward_id: string | null
          ward_name: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "cultures_organism_code_fkey"
            columns: ["organism_code"]
            isOneToOne: false
            referencedRelation: "antibiogram_summary"
            referencedColumns: ["organism_code"]
          },
          {
            foreignKeyName: "cultures_organism_code_fkey"
            columns: ["organism_code"]
            isOneToOne: false
            referencedRelation: "organisms"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "cultures_ward_id_fkey"
            columns: ["ward_id"]
            isOneToOne: false
            referencedRelation: "ward_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultures_ward_id_fkey"
            columns: ["ward_id"]
            isOneToOne: false
            referencedRelation: "wards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "susceptibilities_antibiotic_code_fkey"
            columns: ["antibiotic_code"]
            isOneToOne: false
            referencedRelation: "antibiogram_summary"
            referencedColumns: ["antibiotic_code"]
          },
          {
            foreignKeyName: "susceptibilities_antibiotic_code_fkey"
            columns: ["antibiotic_code"]
            isOneToOne: false
            referencedRelation: "antibiotics"
            referencedColumns: ["code"]
          },
        ]
      }
      ward_summary: {
        Row: {
          bed_count: number | null
          id: string | null
          last_resulted_at: string | null
          name: string | null
          pending_cultures: number | null
          resistance_pct: number | null
          resistant_results: number | null
          returned_cultures: number | null
          setting: string | null
          tested_results: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      import_synthetic_observations: {
        Args: { p_filename: string; p_rows: Json }
        Returns: Json
      }
      reset_demo_dataset: { Args: Record<PropertyKey, never>; Returns: Json }
      simulate_culture_result: { Args: { p_culture_id: string }; Returns: Json }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
