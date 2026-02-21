-- ===================================================
-- BioLearn AI — Supabase Database Migration
-- Run this in: Supabase Dashboard → SQL Editor
-- ===================================================

-- 1. Enable UUID extension (usually already enabled)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Profiles table (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id                    UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email                 TEXT NOT NULL,
  full_name             TEXT NOT NULL DEFAULT 'Student',
  avatar_url            TEXT,
  curriculum            TEXT NOT NULL DEFAULT 'AP Biology',
  difficulty_preference TEXT NOT NULL DEFAULT 'Intermediate',
  mastery_score         INTEGER NOT NULL DEFAULT 0,  -- 0–100
  streak_days           INTEGER NOT NULL DEFAULT 0,
  modules_completed     INTEGER NOT NULL DEFAULT 0,
  total_questions       INTEGER NOT NULL DEFAULT 0,
  correct_answers       INTEGER NOT NULL DEFAULT 0,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Module progress table
CREATE TABLE IF NOT EXISTS public.module_progress (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  module_id     TEXT NOT NULL,                -- e.g. 'BIO-MOD-042'
  module_title  TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'NOT_STARTED', -- NOT_STARTED | IN_PROGRESS | MASTERED
  mastery       NUMERIC(4,2) NOT NULL DEFAULT 0,     -- 0.00 – 1.00
  quiz_attempts INTEGER NOT NULL DEFAULT 0,
  last_score    INTEGER,
  last_attempt  TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, module_id)
);

-- 4. Quiz answers log
CREATE TABLE IF NOT EXISTS public.quiz_responses (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  module_id   TEXT NOT NULL,
  question_id TEXT NOT NULL,
  tier        TEXT NOT NULL,           -- CONCEPTUAL | ANALYTICAL | EXPERIMENTAL
  selected    INTEGER NOT NULL,        -- index of selected answer
  correct     BOOLEAN NOT NULL,
  answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Chat history (Socratic Tutor sessions)
CREATE TABLE IF NOT EXISTS public.tutor_messages (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role       TEXT NOT NULL,  -- 'user' | 'ai'
  type       TEXT,           -- 'question' | 'hint' | 'answer' | 'info'
  content    TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ===================================================
-- Row Level Security (RLS) — users can only see/edit their own data
-- ===================================================
ALTER TABLE public.profiles        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_responses  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutor_messages  ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"   ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Module progress policies
CREATE POLICY "Users can view own progress"   ON public.module_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own progress" ON public.module_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own progress" ON public.module_progress FOR UPDATE USING (auth.uid() = user_id);

-- Quiz response policies
CREATE POLICY "Users can view own quiz responses"   ON public.quiz_responses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own quiz responses" ON public.quiz_responses FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Tutor message policies
CREATE POLICY "Users can view own chat"   ON public.tutor_messages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own chat" ON public.tutor_messages FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ===================================================
-- Auto-create profile on signup trigger
-- ===================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
