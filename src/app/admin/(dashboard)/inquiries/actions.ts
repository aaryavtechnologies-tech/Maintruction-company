'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

async function requireAuth() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, error: 'Unauthorized. Please log in again.' as const };
  }

  return { supabase, error: null };
}

export async function markInquiryRead(id: string) {
  const { supabase, error: authError } = await requireAuth();
  if (authError) {
    return { error: authError };
  }

  const { error } = await supabase
    .from('inquiries')
    .update({ status: 'read' })
    .eq('id', id);

  if (error) {
    console.error('Failed to mark inquiry read:', error);
    return { error: `Failed to mark inquiry read: ${error.message}` };
  }

  revalidatePath('/admin/inquiries');
  revalidatePath('/admin/dashboard');
}

export async function markInquiryUnread(id: string) {
  const { supabase, error: authError } = await requireAuth();
  if (authError) {
    return { error: authError };
  }

  const { error } = await supabase
    .from('inquiries')
    .update({ status: 'new' })
    .eq('id', id);

  if (error) {
    console.error('Failed to mark inquiry unread:', error);
    return { error: `Failed to mark inquiry unread: ${error.message}` };
  }

  revalidatePath('/admin/inquiries');
  revalidatePath('/admin/dashboard');
}

export async function deleteInquiry(id: string) {
  const { supabase, error: authError } = await requireAuth();
  if (authError) {
    return { error: authError };
  }

  const { error } = await supabase.from('inquiries').delete().eq('id', id);

  if (error) {
    console.error('Failed to delete inquiry:', error);
    return { error: `Failed to delete inquiry: ${error.message}` };
  }

  revalidatePath('/admin/inquiries');
  revalidatePath('/admin/dashboard');
}
