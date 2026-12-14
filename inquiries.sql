-- Create Inquiries Table
CREATE TABLE IF NOT EXISTS public.inquiries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'new' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Setup Row Level Security (RLS)
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Allow public to insert new inquiries
CREATE POLICY "Allow public insert to inquiries"
ON public.inquiries FOR INSERT
TO public
WITH CHECK (true);

-- Allow authenticated users to view and manage inquiries
CREATE POLICY "Allow authenticated full access to inquiries"
ON public.inquiries FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
