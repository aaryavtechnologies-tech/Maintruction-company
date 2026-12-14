'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { createService } from '../actions';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
  ArrowLeft,
  Loader2,
  UploadCloud,
  Link as LinkIcon,
  Wrench,
  Zap,
  Droplet,
  Wind,
  Paintbrush,
  Hammer,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="h-11 px-8">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Creating...
        </>
      ) : (
        'Create Service'
      )}
    </Button>
  );
}

export default function NewServicePage() {
  const [error, setError] = useState<string | null>(null);
  const [imageType, setImageType] = useState('upload');
  const [icon, setIcon] = useState('Wrench');

  async function handleSubmit(formData: FormData) {
    setError(null);
    formData.set('imageType', imageType);
    formData.set('icon', icon);

    const result = await createService(formData);
    if (result?.error) {
      setError(result.error);
    }
  }

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/admin/services"
          className={buttonVariants({
            variant: 'ghost',
            className: 'mb-4 -ml-4 text-muted-foreground hover:text-foreground',
          })}
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Services
        </Link>
        <h1 className="text-3xl font-bold font-heading">Add New Service</h1>
        <p className="text-muted-foreground mt-1">
          Create a new service offering to display on your website.
        </p>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-0 shadow-lg">
          <form action={handleSubmit}>
            <input type="hidden" name="imageType" value={imageType} />
            <input type="hidden" name="icon" value={icon} />

            <CardContent className="space-y-6 pt-6">
              {error && (
                <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100 flex items-center gap-2">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">Service Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="e.g. Plumbing Services"
                  required
                  className="h-11 bg-muted/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the service in a few sentences..."
                  required
                  className="bg-muted/50 resize-none h-24"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="icon">Service Icon</Label>
                <Select
                  value={icon}
                  onValueChange={(value) => {
                    if (value) setIcon(value);
                  }}
                >
                  <SelectTrigger id="icon" className="h-11 bg-muted/50 max-w-sm w-full">
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Wrench">
                      <div className="flex items-center gap-2">
                        <Wrench size={16} /> Wrench
                      </div>
                    </SelectItem>
                    <SelectItem value="Zap">
                      <div className="flex items-center gap-2">
                        <Zap size={16} /> Zap (Electrical)
                      </div>
                    </SelectItem>
                    <SelectItem value="Droplet">
                      <div className="flex items-center gap-2">
                        <Droplet size={16} /> Droplet (Plumbing)
                      </div>
                    </SelectItem>
                    <SelectItem value="Wind">
                      <div className="flex items-center gap-2">
                        <Wind size={16} /> Wind (AC/HVAC)
                      </div>
                    </SelectItem>
                    <SelectItem value="Paintbrush">
                      <div className="flex items-center gap-2">
                        <Paintbrush size={16} /> Paintbrush
                      </div>
                    </SelectItem>
                    <SelectItem value="Hammer">
                      <div className="flex items-center gap-2">
                        <Hammer size={16} /> Hammer (Carpentry)
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <Label className="text-base font-semibold">Service Image</Label>

                <Tabs
                  value={imageType}
                  onValueChange={(value) => {
                    if (value) setImageType(value);
                  }}
                  className="w-full"
                >
                  <TabsList className="grid w-full max-w-md grid-cols-2 h-11 bg-muted/50">
                    <TabsTrigger value="upload" className="flex items-center gap-2">
                      <UploadCloud size={16} />
                      Upload File
                    </TabsTrigger>
                    <TabsTrigger value="url" className="flex items-center gap-2">
                      <LinkIcon size={16} />
                      Image URL
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="upload" className="pt-4">
                    <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center bg-muted/20 hover:bg-muted/40 transition-colors border-muted-foreground/25">
                      <div className="bg-primary/10 p-4 rounded-full text-primary mb-4">
                        <UploadCloud size={32} />
                      </div>
                      <h3 className="font-semibold text-foreground mb-1">
                        Click to upload an image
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
                  href="/admin/services"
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
