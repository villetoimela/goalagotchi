export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          user_id: string;
          pet_name: string | null;
          default_currency: string;
          saving_style: "cautious" | "steady" | "aggressive";
          notification_preferences: Json;
          current_savings_balance: number;
          monthly_savings_target: number;
          long_term_goal_6m: number | null;
          long_term_goal_12m: number | null;
          long_term_goal_24m: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          pet_name?: string | null;
          default_currency?: string;
          saving_style?: "cautious" | "steady" | "aggressive";
          notification_preferences?: Json;
          current_savings_balance?: number;
          monthly_savings_target: number;
          long_term_goal_6m?: number | null;
          long_term_goal_12m?: number | null;
          long_term_goal_24m?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          pet_name?: string | null;
          default_currency?: string;
          saving_style?: "cautious" | "steady" | "aggressive";
          notification_preferences?: Json;
          current_savings_balance?: number;
          monthly_savings_target?: number;
          long_term_goal_6m?: number | null;
          long_term_goal_12m?: number | null;
          long_term_goal_24m?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      savings_entries: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          date: string;
          note: string | null;
          source: string | null;
          status: "pending" | "confirmed";
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          amount: number;
          date: string;
          note?: string | null;
          source?: string | null;
          status?: "pending" | "confirmed";
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          amount?: number;
          date?: string;
          note?: string | null;
          source?: string | null;
          status?: "pending" | "confirmed";
          created_at?: string;
        };
      };
      monthly_targets: {
        Row: {
          id: string;
          user_id: string;
          month: string;
          goal_amount: number;
          completion_status: "not_started" | "in_progress" | "completed";
          xp_earned: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          month: string;
          goal_amount: number;
          completion_status?: "not_started" | "in_progress" | "completed";
          xp_earned?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          month?: string;
          goal_amount?: number;
          completion_status?: "not_started" | "in_progress" | "completed";
          xp_earned?: number;
          created_at?: string;
        };
      };
      pet_state: {
        Row: {
          id: string;
          user_id: string;
          current_level: number;
          current_xp: number;
          total_xp: number;
          visual_stage: string;
          streak_count: number;
          last_reset: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          current_level?: number;
          current_xp?: number;
          total_xp?: number;
          visual_stage?: string;
          streak_count?: number;
          last_reset?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          current_level?: number;
          current_xp?: number;
          total_xp?: number;
          visual_stage?: string;
          streak_count?: number;
          last_reset?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      inventory_items: {
        Row: {
          id: string;
          user_id: string;
          item_id: string;
          acquired_at: string;
          is_equipped: boolean;
        };
        Insert: {
          id?: string;
          user_id: string;
          item_id: string;
          acquired_at?: string;
          is_equipped?: boolean;
        };
        Update: {
          id?: string;
          user_id?: string;
          item_id?: string;
          acquired_at?: string;
          is_equipped?: boolean;
        };
      };
      store_items: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          type: "pet" | "background" | "prop" | "boost";
          price_leafs: number;
          xp_requirement: number;
          image_url: string | null;
          is_available: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          type: "pet" | "background" | "prop" | "boost";
          price_leafs: number;
          xp_requirement?: number;
          image_url?: string | null;
          is_available?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          type?: "pet" | "background" | "prop" | "boost";
          price_leafs?: number;
          xp_requirement?: number;
          image_url?: string | null;
          is_available?: boolean;
          created_at?: string;
        };
      };
    };
  };
}
