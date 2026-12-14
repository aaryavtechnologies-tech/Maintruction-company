import { createClient } from '@/utils/supabase/server';
import { notFound } from 'next/navigation';
import EditServiceClient from './EditServiceClient';

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: service, error } = await supabase
    .from('services')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !service) {
    notFound();
  }

  return <EditServiceClient service={service} />;
}
