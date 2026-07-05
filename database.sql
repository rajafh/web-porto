-- Enable uuid-ossp extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profile Table (Singular record for the portfolio owner)
CREATE TABLE public.profile (
    id UUID DEFAULT auth.uid() PRIMARY KEY,
    name TEXT NOT NULL,
    role_title TEXT NOT NULL,
    bio TEXT,
    avatar_url TEXT,
    github_url TEXT,
    linkedin_url TEXT,
    resume_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Experience Table
CREATE TABLE public.experiences (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    company_name TEXT NOT NULL,
    position TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    description TEXT,
    is_current BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Projects Table
CREATE TABLE public.projects (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    demo_url TEXT,
    repo_url TEXT,
    tech_stack TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Skills Table
CREATE TABLE public.skills (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;

-- PROFILE POLICIES
CREATE POLICY "Enable read access for all users" ON public.profile FOR SELECT USING (true);
CREATE POLICY "Enable all access for authenticated users only" ON public.profile USING (auth.role() = 'authenticated');

-- EXPERIENCES POLICIES
CREATE POLICY "Enable read access for all users" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Enable all access for authenticated users only" ON public.experiences USING (auth.role() = 'authenticated');

-- PROJECTS POLICIES
CREATE POLICY "Enable read access for all users" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Enable all access for authenticated users only" ON public.projects USING (auth.role() = 'authenticated');

-- SKILLS POLICIES
CREATE POLICY "Enable read access for all users" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Enable all access for authenticated users only" ON public.skills USING (auth.role() = 'authenticated');
