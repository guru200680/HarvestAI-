-- 🚀 REPAIR SCRIPT: Fix missing columns, add delete policy, and market value tracking

-- 1. ADD MISSING COLUMNS
ALTER TABLE public.predictions 
ADD COLUMN IF NOT EXISTS temp numeric DEFAULT 0,
ADD COLUMN IF NOT EXISTS humidity numeric DEFAULT 0,
ADD COLUMN IF NOT EXISTS market_value numeric DEFAULT 0;

-- 2. ENSURE TABLE STRUCTURE
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename  = 'predictions') THEN
        CREATE TABLE public.predictions (
            id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
            user_id uuid REFERENCES auth.users(id),
            crop text NOT NULL,
            n numeric NOT NULL,
            p numeric NOT NULL,
            k numeric NOT NULL,
            ph numeric NOT NULL,
            rainfall numeric NOT NULL,
            temp numeric NOT NULL,
            humidity numeric NOT NULL,
            score numeric NOT NULL,
            predicted_yield numeric NOT NULL,
            market_value numeric NOT NULL,
            created_at timestamptz DEFAULT now()
        );
    END IF;
END $$;

-- 3. ENABLE SECURITY AND POLICIES
ALTER TABLE public.predictions ENABLE ROW LEVEL SECURITY;

-- Clear previous policies
DROP POLICY IF EXISTS "Enable insert for all users" ON public.predictions;
DROP POLICY IF EXISTS "Enable read for all users" ON public.predictions;
DROP POLICY IF EXISTS "Enable delete for all users" ON public.predictions;

-- Re-establish full access for Demo Mode
CREATE POLICY "Enable insert for all users" ON public.predictions FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Enable read for all users" ON public.predictions FOR SELECT TO anon USING (true);
CREATE POLICY "Enable delete for all users" ON public.predictions FOR DELETE TO anon USING (true);

-- FINAL STEP: Copy and RUN THIS ENTIRE FILE in your Supabase SQL Editor.
