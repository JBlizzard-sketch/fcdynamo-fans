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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      fixtures: {
        Row: {
          away_team: string
          competition: string
          created_at: string | null
          date: string
          home_team: string
          id: string
          is_featured: boolean | null
          match_number: number | null
          note: string | null
          pen_score: string | null
          score: string | null
          season: string | null
          status: Database["public"]["Enums"]["fixture_status"] | null
          time: string | null
          updated_at: string | null
          venue: string
        }
        Insert: {
          away_team: string
          competition?: string
          created_at?: string | null
          date: string
          home_team: string
          id?: string
          is_featured?: boolean | null
          match_number?: number | null
          note?: string | null
          pen_score?: string | null
          score?: string | null
          season?: string | null
          status?: Database["public"]["Enums"]["fixture_status"] | null
          time?: string | null
          updated_at?: string | null
          venue: string
        }
        Update: {
          away_team?: string
          competition?: string
          created_at?: string | null
          date?: string
          home_team?: string
          id?: string
          is_featured?: boolean | null
          match_number?: number | null
          note?: string | null
          pen_score?: string | null
          score?: string | null
          season?: string | null
          status?: Database["public"]["Enums"]["fixture_status"] | null
          time?: string | null
          updated_at?: string | null
          venue?: string
        }
        Relationships: []
      }
      forum_comments: {
        Row: {
          anon_name: string | null
          content: string
          created_at: string | null
          id: string
          post_id: string
          user_id: string | null
        }
        Insert: {
          anon_name?: string | null
          content: string
          created_at?: string | null
          id?: string
          post_id: string
          user_id?: string | null
        }
        Update: {
          anon_name?: string | null
          content?: string
          created_at?: string | null
          id?: string
          post_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "forum_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_posts: {
        Row: {
          anon_name: string | null
          category: string
          comments_count: number | null
          content: string
          created_at: string | null
          id: string
          image_url: string | null
          is_pinned: boolean | null
          likes_count: number | null
          title: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          anon_name?: string | null
          category?: string
          comments_count?: number | null
          content: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          is_pinned?: boolean | null
          likes_count?: number | null
          title: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          anon_name?: string | null
          category?: string
          comments_count?: number | null
          content?: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          is_pinned?: boolean | null
          likes_count?: number | null
          title?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      forum_reactions: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          post_id: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      gallery: {
        Row: {
          alt: string
          category: string | null
          created_at: string | null
          id: string
          sort_order: number | null
          span: string | null
          src: string
        }
        Insert: {
          alt?: string
          category?: string | null
          created_at?: string | null
          id?: string
          sort_order?: number | null
          span?: string | null
          src: string
        }
        Update: {
          alt?: string
          category?: string | null
          created_at?: string | null
          id?: string
          sort_order?: number | null
          span?: string | null
          src?: string
        }
        Relationships: []
      }
      match_commentary: {
        Row: {
          created_at: string | null
          fixture_id: string
          id: string
          is_key_moment: boolean | null
          minute: number
          text: string
        }
        Insert: {
          created_at?: string | null
          fixture_id: string
          id?: string
          is_key_moment?: boolean | null
          minute: number
          text: string
        }
        Update: {
          created_at?: string | null
          fixture_id?: string
          id?: string
          is_key_moment?: boolean | null
          minute?: number
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_commentary_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: false
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      match_events: {
        Row: {
          created_at: string | null
          detail: string | null
          event_type: string
          fixture_id: string
          id: string
          minute: number
          player_name: string
          team: string
        }
        Insert: {
          created_at?: string | null
          detail?: string | null
          event_type: string
          fixture_id: string
          id?: string
          minute: number
          player_name: string
          team: string
        }
        Update: {
          created_at?: string | null
          detail?: string | null
          event_type?: string
          fixture_id?: string
          id?: string
          minute?: number
          player_name?: string
          team?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_events_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: false
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      match_reports: {
        Row: {
          badges: string[] | null
          created_at: string | null
          fan_reaction: string | null
          fixture_id: string
          headline: string
          id: string
          image: string | null
          key_events: Json | null
          narrative: string
        }
        Insert: {
          badges?: string[] | null
          created_at?: string | null
          fan_reaction?: string | null
          fixture_id: string
          headline: string
          id?: string
          image?: string | null
          key_events?: Json | null
          narrative: string
        }
        Update: {
          badges?: string[] | null
          created_at?: string | null
          fan_reaction?: string | null
          fixture_id?: string
          headline?: string
          id?: string
          image?: string | null
          key_events?: Json | null
          narrative?: string
        }
        Relationships: [
          {
            foreignKeyName: "match_reports_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: false
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      match_stats: {
        Row: {
          away_corners: number | null
          away_fouls: number | null
          away_offsides: number | null
          away_possession: number | null
          away_shots: number | null
          away_shots_on_target: number | null
          fixture_id: string
          home_corners: number | null
          home_fouls: number | null
          home_offsides: number | null
          home_possession: number | null
          home_shots: number | null
          home_shots_on_target: number | null
          id: string
          updated_at: string | null
        }
        Insert: {
          away_corners?: number | null
          away_fouls?: number | null
          away_offsides?: number | null
          away_possession?: number | null
          away_shots?: number | null
          away_shots_on_target?: number | null
          fixture_id: string
          home_corners?: number | null
          home_fouls?: number | null
          home_offsides?: number | null
          home_possession?: number | null
          home_shots?: number | null
          home_shots_on_target?: number | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          away_corners?: number | null
          away_fouls?: number | null
          away_offsides?: number | null
          away_possession?: number | null
          away_shots?: number | null
          away_shots_on_target?: number | null
          fixture_id?: string
          home_corners?: number | null
          home_fouls?: number | null
          home_offsides?: number | null
          home_possession?: number | null
          home_shots?: number | null
          home_shots_on_target?: number | null
          id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "match_stats_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: true
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      member_content: {
        Row: {
          category: string | null
          content: string
          created_at: string | null
          excerpt: string
          id: string
          image: string | null
          published: boolean | null
          required_tier: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          category?: string | null
          content: string
          created_at?: string | null
          excerpt: string
          id?: string
          image?: string | null
          published?: boolean | null
          required_tier?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string | null
          excerpt?: string
          id?: string
          image?: string | null
          published?: boolean | null
          required_tier?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      motm_polls: {
        Row: {
          created_at: string | null
          fixture_id: string
          id: string
          is_active: boolean | null
        }
        Insert: {
          created_at?: string | null
          fixture_id: string
          id?: string
          is_active?: boolean | null
        }
        Update: {
          created_at?: string | null
          fixture_id?: string
          id?: string
          is_active?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "motm_polls_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: true
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      motm_votes: {
        Row: {
          created_at: string | null
          id: string
          player_id: string
          poll_id: string
          voter_ip: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          player_id: string
          poll_id: string
          voter_ip: string
        }
        Update: {
          created_at?: string | null
          id?: string
          player_id?: string
          poll_id?: string
          voter_ip?: string
        }
        Relationships: [
          {
            foreignKeyName: "motm_votes_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "motm_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "motm_polls"
            referencedColumns: ["id"]
          },
        ]
      }
      news: {
        Row: {
          category: string
          content: string | null
          created_at: string | null
          date: string
          excerpt: string
          id: string
          image: string | null
          is_hot: boolean | null
          published: boolean | null
          title: string
          updated_at: string | null
        }
        Insert: {
          category?: string
          content?: string | null
          created_at?: string | null
          date: string
          excerpt: string
          id?: string
          image?: string | null
          is_hot?: boolean | null
          published?: boolean | null
          title: string
          updated_at?: string | null
        }
        Update: {
          category?: string
          content?: string | null
          created_at?: string | null
          date?: string
          excerpt?: string
          id?: string
          image?: string | null
          is_hot?: boolean | null
          published?: boolean | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      player_stats: {
        Row: {
          assists: number | null
          clean_sheets: number | null
          goals: number | null
          id: string
          matches_played: number | null
          minutes_played: number | null
          rating: number | null
          red_cards: number | null
          updated_at: string | null
          user_id: string
          yellow_cards: number | null
        }
        Insert: {
          assists?: number | null
          clean_sheets?: number | null
          goals?: number | null
          id?: string
          matches_played?: number | null
          minutes_played?: number | null
          rating?: number | null
          red_cards?: number | null
          updated_at?: string | null
          user_id: string
          yellow_cards?: number | null
        }
        Update: {
          assists?: number | null
          clean_sheets?: number | null
          goals?: number | null
          id?: string
          matches_played?: number | null
          minutes_played?: number | null
          rating?: number | null
          red_cards?: number | null
          updated_at?: string | null
          user_id?: string
          yellow_cards?: number | null
        }
        Relationships: []
      }
      players: {
        Row: {
          appearances: number | null
          assists: number | null
          badges: string[] | null
          bio: string
          clean_sheets: number | null
          created_at: string | null
          dob: string | null
          goals: number | null
          height: string | null
          highlight: string | null
          id: string
          image: string | null
          is_key_player: boolean | null
          name: string
          nationality: string | null
          nickname: string | null
          number: number
          position: string
          updated_at: string | null
        }
        Insert: {
          appearances?: number | null
          assists?: number | null
          badges?: string[] | null
          bio?: string
          clean_sheets?: number | null
          created_at?: string | null
          dob?: string | null
          goals?: number | null
          height?: string | null
          highlight?: string | null
          id?: string
          image?: string | null
          is_key_player?: boolean | null
          name: string
          nationality?: string | null
          nickname?: string | null
          number: number
          position: string
          updated_at?: string | null
        }
        Update: {
          appearances?: number | null
          assists?: number | null
          badges?: string[] | null
          bio?: string
          clean_sheets?: number | null
          created_at?: string | null
          dob?: string | null
          goals?: number | null
          height?: string | null
          highlight?: string | null
          id?: string
          image?: string | null
          is_key_player?: boolean | null
          name?: string
          nationality?: string | null
          nickname?: string | null
          number?: number
          position?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      predictions: {
        Row: {
          created_at: string | null
          fixture_id: string
          guest_id: string | null
          id: string
          is_bonus: boolean | null
          points_awarded: number | null
          predicted_away: number
          predicted_home: number
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          fixture_id: string
          guest_id?: string | null
          id?: string
          is_bonus?: boolean | null
          points_awarded?: number | null
          predicted_away: number
          predicted_home: number
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          fixture_id?: string
          guest_id?: string | null
          id?: string
          is_bonus?: boolean | null
          points_awarded?: number | null
          predicted_away?: number
          predicted_home?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "predictions_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: false
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          badge: string | null
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          image: string | null
          in_stock: boolean | null
          name: string
          price: number
          sort_order: number | null
        }
        Insert: {
          badge?: string | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image?: string | null
          in_stock?: boolean | null
          name: string
          price: number
          sort_order?: number | null
        }
        Update: {
          badge?: string | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image?: string | null
          in_stock?: boolean | null
          name?: string
          price?: number
          sort_order?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          display_name: string | null
          favorite_player_id: string | null
          id: string
          membership_expires_at: string | null
          membership_tier: string | null
          phone: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          favorite_player_id?: string | null
          id: string
          membership_expires_at?: string | null
          membership_tier?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          display_name?: string | null
          favorite_player_id?: string | null
          id?: string
          membership_expires_at?: string | null
          membership_tier?: string | null
          phone?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_favorite_player_id_fkey"
            columns: ["favorite_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          key: string
          updated_at: string | null
          value: string
        }
        Insert: {
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      standings: {
        Row: {
          created_at: string | null
          drawn: number | null
          goal_difference: number | null
          goals_against: number | null
          goals_for: number | null
          id: string
          lost: number | null
          played: number | null
          points: number | null
          position: number
          season: string | null
          team: string
          updated_at: string | null
          won: number | null
          zone: string | null
        }
        Insert: {
          created_at?: string | null
          drawn?: number | null
          goal_difference?: number | null
          goals_against?: number | null
          goals_for?: number | null
          id?: string
          lost?: number | null
          played?: number | null
          points?: number | null
          position: number
          season?: string | null
          team: string
          updated_at?: string | null
          won?: number | null
          zone?: string | null
        }
        Update: {
          created_at?: string | null
          drawn?: number | null
          goal_difference?: number | null
          goals_against?: number | null
          goals_for?: number | null
          id?: string
          lost?: number | null
          played?: number | null
          points?: number | null
          position?: number
          season?: string | null
          team?: string
          updated_at?: string | null
          won?: number | null
          zone?: string | null
        }
        Relationships: []
      }
      team_channels: {
        Row: {
          allowed_roles: Database["public"]["Enums"]["team_role"][] | null
          channel_type: string
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          name: string
        }
        Insert: {
          allowed_roles?: Database["public"]["Enums"]["team_role"][] | null
          channel_type?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          allowed_roles?: Database["public"]["Enums"]["team_role"][] | null
          channel_type?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      team_dms: {
        Row: {
          content: string
          created_at: string | null
          file_name: string | null
          file_url: string | null
          id: string
          read_at: string | null
          receiver_id: string
          sender_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          read_at?: string | null
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          read_at?: string | null
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          approved: boolean | null
          created_at: string | null
          display_name: string
          id: string
          jersey_number: number | null
          last_active_at: string | null
          position: string | null
          role: Database["public"]["Enums"]["team_role"]
          user_id: string
        }
        Insert: {
          approved?: boolean | null
          created_at?: string | null
          display_name: string
          id?: string
          jersey_number?: number | null
          last_active_at?: string | null
          position?: string | null
          role?: Database["public"]["Enums"]["team_role"]
          user_id: string
        }
        Update: {
          approved?: boolean | null
          created_at?: string | null
          display_name?: string
          id?: string
          jersey_number?: number | null
          last_active_at?: string | null
          position?: string | null
          role?: Database["public"]["Enums"]["team_role"]
          user_id?: string
        }
        Relationships: []
      }
      team_messages: {
        Row: {
          channel_id: string
          content: string
          created_at: string | null
          file_name: string | null
          file_url: string | null
          id: string
          is_announcement: boolean | null
          user_id: string
        }
        Insert: {
          channel_id: string
          content: string
          created_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_announcement?: boolean | null
          user_id: string
        }
        Update: {
          channel_id?: string
          content?: string
          created_at?: string | null
          file_name?: string | null
          file_url?: string | null
          id?: string
          is_announcement?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "team_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      team_signup_requests: {
        Row: {
          created_at: string | null
          full_name: string
          id: string
          jersey_number: number | null
          phone: string | null
          position: string | null
          requested_role: Database["public"]["Enums"]["team_role"] | null
          reviewed_by: string | null
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          full_name: string
          id?: string
          jersey_number?: number | null
          phone?: string | null
          position?: string | null
          requested_role?: Database["public"]["Enums"]["team_role"] | null
          reviewed_by?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          full_name?: string
          id?: string
          jersey_number?: number | null
          phone?: string | null
          position?: string | null
          requested_role?: Database["public"]["Enums"]["team_role"] | null
          reviewed_by?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      tickets: {
        Row: {
          buyer_name: string | null
          created_at: string | null
          fixture_id: string | null
          id: string
          match_date: string
          match_label: string
          phone: string
          quantity: number
          redeemed_at: string | null
          redeemed_by: string | null
          status: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id: string
          total: number
          unit_price: number
          venue: string
        }
        Insert: {
          buyer_name?: string | null
          created_at?: string | null
          fixture_id?: string | null
          id?: string
          match_date: string
          match_label: string
          phone: string
          quantity?: number
          redeemed_at?: string | null
          redeemed_by?: string | null
          status?: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id: string
          total: number
          unit_price?: number
          venue?: string
        }
        Update: {
          buyer_name?: string | null
          created_at?: string | null
          fixture_id?: string | null
          id?: string
          match_date?: string
          match_label?: string
          phone?: string
          quantity?: number
          redeemed_at?: string | null
          redeemed_by?: string | null
          status?: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id?: string
          total?: number
          unit_price?: number
          venue?: string
        }
        Relationships: [
          {
            foreignKeyName: "tickets_fixture_id_fkey"
            columns: ["fixture_id"]
            isOneToOne: false
            referencedRelation: "fixtures"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      claim_guest_predictions: { Args: { p_guest_id: string }; Returns: number }
      get_prediction_leaderboard: {
        Args: { p_season?: string }
        Returns: {
          avatar_url: string
          display_name: string
          exact_scores: number
          prediction_count: number
          total_points: number
          user_id: string
        }[]
      }
      get_team_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["team_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_team_member: { Args: { _user_id: string }; Returns: boolean }
      score_predictions: { Args: { p_fixture_id: string }; Returns: undefined }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      fixture_status:
        | "scheduled"
        | "live"
        | "completed"
        | "postponed"
        | "cancelled"
      team_role: "player" | "coach" | "staff" | "admin"
      ticket_status: "paid" | "used" | "cancelled" | "expired"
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
      app_role: ["admin", "moderator", "user"],
      fixture_status: [
        "scheduled",
        "live",
        "completed",
        "postponed",
        "cancelled",
      ],
      team_role: ["player", "coach", "staff", "admin"],
      ticket_status: ["paid", "used", "cancelled", "expired"],
    },
  },
} as const
