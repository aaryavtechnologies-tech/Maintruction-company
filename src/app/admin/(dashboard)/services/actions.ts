'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

async function resolveImageUrl(
  supabase: Awaited<ReturnType<typeof createClient>>,
  formData: FormData,
  folder: string,
  fallbackUrl?: string
): Promise<{ imageUrl?: string; error?: string }> {
  const imageType = formData.get('imageType') as string;

  if (imageType === 'existing' && fallbackUrl) {
    return { imageUrl: fallbackUrl };
  }

  if (imageType === 'url') {
    const rawUrl = ((formData.get('imageUrl') as string) || '').trim();
    if (!rawUrl || !isValidHttpUrl(rawUrl)) {
      return { error: 'Please provide a valid HTTP or HTTPS image URL.' };
    }
    return { imageUrl: rawUrl };
  }

  if (imageType === 'upload') {
    const file = formData.get('imageFile') as File | null;
    if (!file || file.size === 0) {
      return { error: 'Please provide an image file.' };
    }

    const fileExt = file.name.split('.').pop() || 'jpg';
    const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('images')
      .upload(filePath, file);

    if (uploadError) {
      return { error: `Failed to upload image: ${uploadError.message}` };
    }

    const { data } = supabase.storage.from('images').getPublicUrl(filePath);
    return { imageUrl: data.publicUrl };
  }

  return { error: 'Please select a valid image option.' };
}

function revalidateServicePaths() {
  revalidatePath('/admin/services');
  revalidatePath('/admin/dashboard');
  revalidatePath('/services');
  revalidatePath('/');
}

export async function createService(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in again.' };
  }

  const title = ((formData.get('title') as string) || '').trim();
  const description = ((formData.get('description') as string) || '').trim();
  const icon = ((formData.get('icon') as string) || '').trim();

  if (!title || !description || !icon) {
    return { error: 'Please fill out all required fields.' };
  }

  const { imageUrl, error: imageError } = await resolveImageUrl(
    supabase,
    formData,
    'services'
  );
  if (imageError || !imageUrl) {
    return { error: imageError || 'Image is required.' };
  }

  const { error: insertError } = await supabase.from('services').insert([
    {
      title,
      description,
      icon,
      image_url: imageUrl,
    },
  ]);

  if (insertError) {
    return { error: `Failed to insert service: ${insertError.message}` };
  }

  revalidateServicePaths();
  redirect('/admin/services');
}

export async function deleteService(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in again.' };
  }

  const { error } = await supabase.from('services').delete().eq('id', id);

  if (error) {
    return { error: `Failed to delete service: ${error.message}` };
  }

  revalidateServicePaths();
}

export async function updateService(id: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in again.' };
  }

  const title = ((formData.get('title') as string) || '').trim();
  const description = ((formData.get('description') as string) || '').trim();
  const icon = ((formData.get('icon') as string) || '').trim();
  const existingImageUrl = (formData.get('existingImageUrl') as string) || '';

  if (!title || !description || !icon) {
    return { error: 'Please fill out all required fields.' };
  }

  const { imageUrl, error: imageError } = await resolveImageUrl(
    supabase,
    formData,
    'services',
    existingImageUrl
  );
  if (imageError || !imageUrl) {
    return { error: imageError || 'Image is required.' };
  }

  const { error: updateError } = await supabase
    .from('services')
    .update({
      title,
      description,
      icon,
      image_url: imageUrl,
    })
    .eq('id', id);

  if (updateError) {
    return { error: `Failed to update service: ${updateError.message}` };
  }

  revalidateServicePaths();
  redirect('/admin/services');
}
