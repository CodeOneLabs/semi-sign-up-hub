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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admission_tracks: {
        Row: {
          assignment_detail: string | null
          deadline: string | null
          description: string | null
          id: string
          notice: string | null
          process: string | null
          season_id: string | null
          target: string | null
          title: string
          type: string
          updated_at: string | null
        }
        Insert: {
          assignment_detail?: string | null
          deadline?: string | null
          description?: string | null
          id?: string
          notice?: string | null
          process?: string | null
          season_id?: string | null
          target?: string | null
          title: string
          type: string
          updated_at?: string | null
        }
        Update: {
          assignment_detail?: string | null
          deadline?: string | null
          description?: string | null
          id?: string
          notice?: string | null
          process?: string | null
          season_id?: string | null
          target?: string | null
          title?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admission_tracks_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "recruitment_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      applicants: {
        Row: {
          access_code_hash: string
          created_at: string | null
          id: string
          interview_datetime: string | null
          interview_location: string | null
          interview_note: string | null
          interview_title: string | null
          name: string
          orientation_datetime: string | null
          orientation_location: string | null
          orientation_note: string | null
          orientation_title: string | null
          status: string
          track_type: string
        }
        Insert: {
          access_code_hash: string
          created_at?: string | null
          id?: string
          interview_datetime?: string | null
          interview_location?: string | null
          interview_note?: string | null
          interview_title?: string | null
          name: string
          orientation_datetime?: string | null
          orientation_location?: string | null
          orientation_note?: string | null
          orientation_title?: string | null
          status?: string
          track_type: string
        }
        Update: {
          access_code_hash?: string
          created_at?: string | null
          id?: string
          interview_datetime?: string | null
          interview_location?: string | null
          interview_note?: string | null
          interview_title?: string | null
          name?: string
          orientation_datetime?: string | null
          orientation_location?: string | null
          orientation_note?: string | null
          orientation_title?: string | null
          status?: string
          track_type?: string
        }
        Relationships: []
      }
      application_settings: {
        Row: {
          created_at: string | null
          end_date: string
          grace_hours: number
          id: string
          season_id: string | null
          start_date: string
        }
        Insert: {
          created_at?: string | null
          end_date: string
          grace_hours?: number
          id?: string
          season_id?: string | null
          start_date: string
        }
        Update: {
          created_at?: string | null
          end_date?: string
          grace_hours?: number
          id?: string
          season_id?: string | null
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_settings_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "recruitment_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          created_at: string | null
          document_comment: string | null
          document_score: number | null
          email: string
          id: string
          interview_slot_id: string | null
          introduction: string
          is_late: boolean
          name: string
          part: string
          phone: string
          portfolio_file_path: string | null
          portfolio_type: string
          portfolio_url: string | null
          season_id: string | null
          stage: string
        }
        Insert: {
          created_at?: string | null
          document_comment?: string | null
          document_score?: number | null
          email: string
          id?: string
          interview_slot_id?: string | null
          introduction: string
          is_late?: boolean
          name: string
          part: string
          phone: string
          portfolio_file_path?: string | null
          portfolio_type: string
          portfolio_url?: string | null
          season_id?: string | null
          stage?: string
        }
        Update: {
          created_at?: string | null
          document_comment?: string | null
          document_score?: number | null
          email?: string
          id?: string
          interview_slot_id?: string | null
          introduction?: string
          is_late?: boolean
          name?: string
          part?: string
          phone?: string
          portfolio_file_path?: string | null
          portfolio_type?: string
          portfolio_url?: string | null
          season_id?: string | null
          stage?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_interview_slot_id_fkey"
            columns: ["interview_slot_id"]
            isOneToOne: false
            referencedRelation: "interview_slots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "recruitment_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      interview_evaluations: {
        Row: {
          application_id: string
          comment: string | null
          created_at: string | null
          evaluator_name: string
          id: string
          score: number
        }
        Insert: {
          application_id: string
          comment?: string | null
          created_at?: string | null
          evaluator_name: string
          id?: string
          score: number
        }
        Update: {
          application_id?: string
          comment?: string | null
          created_at?: string | null
          evaluator_name?: string
          id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "interview_evaluations_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      interview_slots: {
        Row: {
          created_at: string | null
          id: string
          max_count: number
          reserved_count: number
          season_id: string | null
          slot_datetime: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          max_count?: number
          reserved_count?: number
          season_id?: string | null
          slot_datetime: string
        }
        Update: {
          created_at?: string | null
          id?: string
          max_count?: number
          reserved_count?: number
          season_id?: string | null
          slot_datetime?: string
        }
        Relationships: [
          {
            foreignKeyName: "interview_slots_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "recruitment_seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      recruitment_seasons: {
        Row: {
          created_at: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      seminars: {
        Row: {
          created_at: string
          email: string
          id: string
          image_path: string | null
          name: string
          status: string
          submitted_by: string | null
          summary: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          image_path?: string | null
          name: string
          status?: string
          submitted_by?: string | null
          summary?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          image_path?: string | null
          name?: string
          status?: string
          submitted_by?: string | null
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reserve_slot: { Args: { p_slot_id: string }; Returns: boolean }
      unreserve_slot: { Args: { p_slot_id: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "user"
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
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
