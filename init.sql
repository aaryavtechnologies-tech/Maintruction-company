-- Create Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create Services Table
CREATE TABLE IF NOT EXISTS public.services (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    image_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Setup Row Level Security (RLS)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

-- Allow public read access to projects
CREATE POLICY "Allow public read access to projects"
ON public.projects FOR SELECT
TO public
USING (true);

-- Allow authenticated users to manage projects
CREATE POLICY "Allow authenticated full access to projects"
ON public.projects FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow public read access to services
CREATE POLICY "Allow public read access to services"
ON public.services FOR SELECT
TO public
USING (true);

-- Allow authenticated users to manage services
CREATE POLICY "Allow authenticated full access to services"
ON public.services FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Create Images Storage Bucket
INSERT INTO storage.buckets (id, name, public) 
VALUES ('images', 'images', true)
ON CONFLICT (id) DO NOTHING;

-- Set up storage policies
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING ( bucket_id = 'images' );

CREATE POLICY "Authenticated Access"
ON storage.objects FOR ALL
TO authenticated
USING ( bucket_id = 'images' )
WITH CHECK ( bucket_id = 'images' );
