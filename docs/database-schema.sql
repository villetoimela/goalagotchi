-- Goalagotchi Database Schema
-- This file contains the SQL schema for Supabase PostgreSQL database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  pet_name TEXT,
  default_currency TEXT DEFAULT 'EUR',
  saving_style TEXT CHECK (saving_style IN ('cautious', 'steady', 'aggressive')) DEFAULT 'steady',
  notification_preferences JSONB DEFAULT '{"reminders": true, "weekly_digest": true}',
  current_savings_balance DECIMAL(10, 2) DEFAULT 0,
  monthly_savings_target DECIMAL(10, 2) NOT NULL,
  long_term_goal_6m DECIMAL(10, 2),
  long_term_goal_12m DECIMAL(10, 2),
  long_term_goal_24m DECIMAL(10, 2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Savings entries table
CREATE TABLE savings_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  date DATE NOT NULL,
  note TEXT,
  source TEXT,
  status TEXT CHECK (status IN ('pending', 'confirmed')) DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Monthly targets table
CREATE TABLE monthly_targets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  month TEXT NOT NULL, -- Format: YYYY-MM
  goal_amount DECIMAL(10, 2) NOT NULL,
  completion_status TEXT CHECK (completion_status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
  xp_earned INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, month)
);

-- Pet state table
CREATE TABLE pet_state (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  current_level INTEGER DEFAULT 1,
  current_xp INTEGER DEFAULT 0,
  total_xp INTEGER DEFAULT 0,
  visual_stage TEXT DEFAULT 'egg',
  streak_count INTEGER DEFAULT 0,
  last_reset TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Store items table (must be created before inventory_items due to foreign key)
CREATE TABLE store_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  type TEXT CHECK (type IN ('pet', 'background', 'prop', 'boost')) NOT NULL,
  price_leafs INTEGER NOT NULL,
  xp_requirement INTEGER DEFAULT 0,
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Inventory items table
CREATE TABLE inventory_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES store_items(id) ON DELETE CASCADE,
  acquired_at TIMESTAMPTZ DEFAULT NOW(),
  is_equipped BOOLEAN DEFAULT FALSE
);

-- Row Level Security (RLS) Policies

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE savings_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE monthly_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE pet_state ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_items ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Savings entries policies
CREATE POLICY "Users can view their own savings entries"
  ON savings_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own savings entries"
  ON savings_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own savings entries"
  ON savings_entries FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own savings entries"
  ON savings_entries FOR DELETE
  USING (auth.uid() = user_id);

-- Monthly targets policies
CREATE POLICY "Users can view their own monthly targets"
  ON monthly_targets FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own monthly targets"
  ON monthly_targets FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own monthly targets"
  ON monthly_targets FOR UPDATE
  USING (auth.uid() = user_id);

-- Pet state policies
CREATE POLICY "Users can view their own pet state"
  ON pet_state FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own pet state"
  ON pet_state FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own pet state"
  ON pet_state FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Inventory items policies
CREATE POLICY "Users can view their own inventory"
  ON inventory_items FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert into their own inventory"
  ON inventory_items FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own inventory"
  ON inventory_items FOR UPDATE
  USING (auth.uid() = user_id);

-- Store items policies (public read)
CREATE POLICY "Anyone can view available store items"
  ON store_items FOR SELECT
  USING (is_available = TRUE);

-- Indexes for performance
CREATE INDEX idx_savings_entries_user_date ON savings_entries(user_id, date DESC);
CREATE INDEX idx_monthly_targets_user_month ON monthly_targets(user_id, month DESC);
CREATE INDEX idx_pet_state_user ON pet_state(user_id);
CREATE INDEX idx_inventory_items_user ON inventory_items(user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pet_state_updated_at
  BEFORE UPDATE ON pet_state
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
