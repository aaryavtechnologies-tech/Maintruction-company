'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateProject } from '../actions';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ArrowLeft, Loader2, UploadCloud, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  image_url: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="h-11 px-8">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : (
        'Save Changes'
      )}
    </Button>
  );
}

export default function EditProjectClient({ project }: { project: Project }) {
  const [error, setError] = useState<string | null>(null);
  const [imageType, setImageType] = useState('existing');
  const [category, setCategory] = useState(project.category);

  async function handleSubmit(formData: FormData) {
    setError(null);
    formData.set('imageType', imageType);
    formData.set('existingImageUrl', project.image_url);
    formData.set('category', category);

    const result = await updateProject(project.id, formData);
    if (result?.error) {
      setError(result.error);
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/admin/projects"
          className={buttonVariants({
            variant: 'ghost',
            className: 'mb-4 -ml-4 text-muted-foreground hover:text-foreground',
          })}
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Projects
        </Link>
        <h1 className="text-3xl font-bold font-heading">Edit Project</h1>
        <p className="text-muted-foreground mt-1">
          Update the details of your project.
        </p>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-0 shadow-lg">
          <form action={handleSubmit}>
            <input type="hidden" name="imageType" value={imageType} />
            <input type="hidden" name="existingImageUrl" value={project.image_url} />
            <input type="hidden" name="category" value={category} />

            <CardContent className="space-y-6 pt-6">
              {error && (
                <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100 flex items-center gap-2">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">Project Title</Label>
                <Input
                  id="title"
                  name="title"
                  defaultValue={project.title}
                  required
                  className="h-11 bg-muted/50"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={category}
                    onValueChange={(value) => {
                      if (value) setCategory(value);
                    }}
                  >
                    <SelectTrigger id="category" className="h-11 w-full bg-muted/50">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Home Renovation">Home Renovation</SelectItem>
                      <SelectItem value="Plumbing">Plumbing</SelectItem>
                      <SelectItem value="Electrical">Electrical</SelectItem>
                      <SelectItem value="Civil Work">Civil Work</SelectItem>
                      <SelectItem value="Painting">Painting</SelectItem>
                      <SelectItem value="Carpentry">Carpentry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    name="location"
                    defaultValue={project.location}
                    required
                    className="h-11 bg-muted/50"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <Label className="text-base font-semibold">Project Image</Label>

                <Tabs
                  value={imageType}
                  onValueChange={(value) => {
                    if (value) setImageType(value);
                  }}
                  className="w-full"
                >
                  <TabsList className="grid w-full max-w-md grid-cols-3 h-11 bg-muted/50">
                    <TabsTrigger value="existing" className="flex items-center gap-2">
                      <ImageIcon size={16} />
                      Current
                    </TabsTrigger>
                    <TabsTrigger value="upload" className="flex items-center gap-2">
                      <UploadCloud size={16} />
                      Upload New
                    </TabsTrigger>
                    <TabsTrigger value="url" className="flex items-center gap-2">
                      <LinkIcon size={16} />
                      New URL
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="existing" className="pt-4">
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        This is the current image. Leave as is to keep it.
                      </p>
                      <div className="relative w-full max-w-sm aspect-video rounded-xl overflow-hidden border bg-muted">
                        <Image
                          src={project.image_url}
                          alt="Current image"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="upload" className="pt-4">
                    <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center bg-muted/20 hover:bg-muted/40 transition-colors border-muted-foreground/25">
                      <div className="bg-primary/10 p-4 rounded-full text-primary mb-4">
                        <UploadCloud size={32} />
                      </div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Upload a new image
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        SVG, PNG, JPG or GIF (max. 5MB)
                      </p>
                      <Input
                        id="imageFile"
                        name="imageFile"
                        type="file"
                        accept="image/*"
                        className="max-w-xs cursor-pointer"
                        required={imageType === 'upload'}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="url" className="pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="imageUrl">External Image URL</Label>
                      <Input
                        id="imageUrl"
                        name="imageUrl"
                        type="url"
                        defaultValue={project.image_url}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="h-11 bg-muted/50"
                        required={imageType === 'url'}
                      />
                      <p className="text-xs text-muted-foreground">
                        Make sure the URL is public and accessible.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </CardContent>
            <CardFooter className="border-t bg-muted/10 p-6">
              <div className="flex justify-end w-full gap-4">
                <Link
                  href="/admin/projects"
                  className={buttonVariants({ variant: 'outline', className: 'h-11' })}
                >
                  Cancel
                </Link>
                <SubmitButton />
              </div>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
