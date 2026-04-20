export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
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
      executions: {
        Row: {
          cost_usd: number
          created_at: string
          error: string | null
          id: string
          latency_ms: number | null
          model: string
          output_text: string | null
          prompt_version_id: string
          runtime_config: Json
          status: string
          test_case_id: string | null
          token_usage: Json | null
        }
        Insert: {
          cost_usd?: number
          created_at?: string
          error?: string | null
          id?: string
          latency_ms?: number | null
          model: string
          output_text?: string | null
          prompt_version_id: string
          runtime_config: Json
          status: string
          test_case_id?: string | null
          token_usage?: Json | null
        }
        Update: {
          cost_usd?: number
          created_at?: string
          error?: string | null
          id?: string
          latency_ms?: number | null
          model?: string
          output_text?: string | null
          prompt_version_id?: string
          runtime_config?: Json
          status?: string
          test_case_id?: string | null
          token_usage?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "executions_prompt_version_id_fkey"
            columns: ["prompt_version_id"]
            isOneToOne: false
            referencedRelation: "prompt_version_scores"
            referencedColumns: ["prompt_version_id"]
          },
          {
            foreignKeyName: "executions_prompt_version_id_fkey"
            columns: ["prompt_version_id"]
            isOneToOne: false
            referencedRelation: "prompt_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "executions_test_case_id_fkey"
            columns: ["test_case_id"]
            isOneToOne: false
            referencedRelation: "test_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback: {
        Row: {
          comment: string | null
          created_at: string
          execution_id: string
          id: string
          overall_score: number | null
          score_accuracy: number | null
          score_format: number | null
          score_usefulness: number | null
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          execution_id: string
          id?: string
          overall_score?: number | null
          score_accuracy?: number | null
          score_format?: number | null
          score_usefulness?: number | null
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          execution_id?: string
          id?: string
          overall_score?: number | null
          score_accuracy?: number | null
          score_format?: number | null
          score_usefulness?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedback_execution_id_fkey"
            columns: ["execution_id"]
            isOneToOne: false
            referencedRelation: "executions"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_versions: {
        Row: {
          changelog: string | null
          created_at: string
          id: string
          max_tokens: number
          model: string
          prompt_id: string
          system_prompt: string | null
          temperature: number
          user_prompt: string
          version_number: number
        }
        Insert: {
          changelog?: string | null
          created_at?: string
          id?: string
          max_tokens?: number
          model: string
          prompt_id: string
          system_prompt?: string | null
          temperature?: number
          user_prompt: string
          version_number: number
        }
        Update: {
          changelog?: string | null
          created_at?: string
          id?: string
          max_tokens?: number
          model?: string
          prompt_id?: string
          system_prompt?: string | null
          temperature?: number
          user_prompt?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "prompt_versions_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompt_summary"
            referencedColumns: ["prompt_id"]
          },
          {
            foreignKeyName: "prompt_versions_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompts"
            referencedColumns: ["id"]
          },
        ]
      }
      prompts: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          owner_id: string
          tags: string[]
          title: string
          updated_at: string
          visibility: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          owner_id: string
          tags?: string[]
          title: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          owner_id?: string
          tags?: string[]
          title?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: []
      }
      test_cases: {
        Row: {
          created_at: string
          expected_constraints: Json | null
          expected_format: string | null
          id: string
          input_text: string
          label: string | null
          prompt_id: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          expected_constraints?: Json | null
          expected_format?: string | null
          id?: string
          input_text: string
          label?: string | null
          prompt_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          expected_constraints?: Json | null
          expected_format?: string | null
          id?: string
          input_text?: string
          label?: string | null
          prompt_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "test_cases_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompt_summary"
            referencedColumns: ["prompt_id"]
          },
          {
            foreignKeyName: "test_cases_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      prompt_summary: {
        Row: {
          category: string | null
          execution_count: number | null
          latest_version: number | null
          owner_id: string | null
          prompt_id: string | null
          test_case_count: number | null
          title: string | null
          updated_at: string | null
        }
        Relationships: []
      }
      prompt_version_scores: {
        Row: {
          avg_accuracy: number | null
          avg_format: number | null
          avg_overall: number | null
          avg_usefulness: number | null
          execution_count: number | null
          feedback_count: number | null
          prompt_id: string | null
          prompt_version_id: string | null
          version_number: number | null
        }
        Relationships: [
          {
            foreignKeyName: "prompt_versions_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompt_summary"
            referencedColumns: ["prompt_id"]
          },
          {
            foreignKeyName: "prompt_versions_prompt_id_fkey"
            columns: ["prompt_id"]
            isOneToOne: false
            referencedRelation: "prompts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
    Enums: {},
  },
} as const

