'use server';

import { createClient } from '@/utils/supabase/server';

export async function submitInquiry(formData: FormData) {
  const supabase = await createClient();

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const service = formData.get('service') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { error: 'Please fill in all required fields.' };
  }

  const { error } = await supabase.from('inquiries').insert([
    {
      name,
      email,
      phone,
      service,
      message,
      status: 'new'
    },
  ]);

  if (error) {
    return { error: 'Failed to submit your message. Please try again later.' };
  }

  return { success: true };
}
