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

function revalidateProjectPaths() {
  revalidatePath('/admin/projects');
  revalidatePath('/admin/dashboard');
  revalidatePath('/projects');
  revalidatePath('/');
}

export async function createProject(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in again.' };
  }

  const title = ((formData.get('title') as string) || '').trim();
  const category = ((formData.get('category') as string) || '').trim();
  const location = ((formData.get('location') as string) || '').trim();

  if (!title || !category || !location) {
    return { error: 'Please fill out all required fields.' };
  }

  const { imageUrl, error: imageError } = await resolveImageUrl(
    supabase,
    formData,
    'projects'
  );
  if (imageError || !imageUrl) {
    return { error: imageError || 'Image is required.' };
  }

  const { error: insertError } = await supabase.from('projects').insert([
    {
      title,
      category,
      location,
      image_url: imageUrl,
    },
  ]);

  if (insertError) {
    return { error: `Failed to insert project: ${insertError.message}` };
  }

  revalidateProjectPaths();
  redirect('/admin/projects');
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in again.' };
  }

  const { error } = await supabase.from('projects').delete().eq('id', id);

  if (error) {
    return { error: `Failed to delete project: ${error.message}` };
  }

  revalidateProjectPaths();
}

export async function updateProject(id: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in again.' };
  }

  const title = ((formData.get('title') as string) || '').trim();
  const category = ((formData.get('category') as string) || '').trim();
  const location = ((formData.get('location') as string) || '').trim();
  const existingImageUrl = (formData.get('existingImageUrl') as string) || '';

  if (!title || !category || !location) {
    return { error: 'Please fill out all required fields.' };
  }

  const { imageUrl, error: imageError } = await resolveImageUrl(
    supabase,
    formData,
    'projects',
    existingImageUrl
  );
  if (imageError || !imageUrl) {
    return { error: imageError || 'Image is required.' };
  }

  const { error: updateError } = await supabase
    .from('projects')
    .update({
      title,
      category,
      location,
      image_url: imageUrl,
    })
    .eq('id', id);

  if (updateError) {
    return { error: `Failed to update project: ${updateError.message}` };
  }

  revalidateProjectPaths();
  redirect('/admin/projects');
}
