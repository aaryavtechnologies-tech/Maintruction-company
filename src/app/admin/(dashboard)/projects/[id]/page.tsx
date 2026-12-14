import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';
import EditProjectClient from './EditProjectClient';

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !project) {
    notFound();
  }

  return <EditProjectClient project={project} />;
}
