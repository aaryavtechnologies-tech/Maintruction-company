import { createClient } from '@/utils/supabase/server';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Edit } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { DeleteButton } from '@/app/admin/components/DeleteButton';
import { deleteService } from './actions';

export default async function ServicesPage() {
  const supabase = await createClient();

  const { data: services, error } = await supabase
    .from('services')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching services:', error);
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading">Manage Services</h1>
          <p className="text-muted-foreground mt-1">
            Add, edit, or remove service offerings shown on your website.
          </p>
        </div>
        <Link
          href="/admin/services/new"
          className={buttonVariants({ className: 'gap-2 shrink-0' })}
        >
          <Plus size={16} />
          Add Service
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100">
          Failed to load services: {error.message}
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          <div className="relative w-full overflow-auto">
            <table className="w-full caption-bottom text-sm">
              <thead className="[&_tr]:border-b">
                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[100px]">
                    Image
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Title
                  </th>
                  <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">
                    Description
                  </th>
                  <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right w-[100px]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                {services && services.length > 0 ? (
                  services.map((service) => (
                    <tr
                      key={service.id}
                      className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                    >
                      <td className="p-4 align-middle">
                        <div className="relative w-16 h-12 rounded overflow-hidden bg-muted">
                          <Image
                            src={service.image_url}
                            alt={service.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      </td>
                      <td className="p-4 align-middle font-medium">
                        {service.title}
                      </td>
                      <td className="p-4 align-middle max-w-xs truncate">
                        {service.description}
                      </td>
                      <td className="p-4 align-middle text-right">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/admin/services/${service.id}`}
                            className={buttonVariants({
                              variant: 'ghost',
                              size: 'icon',
                              className:
                                'h-8 w-8 text-blue-500 hover:text-blue-600 hover:bg-blue-50',
                            })}
                          >
                            <Edit size={16} />
                          </Link>
                          <DeleteButton
                            id={service.id}
                            onDelete={deleteService}
                            itemName={`"${service.title}"`}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-8 text-center text-muted-foreground"
                    >
                      No services found. Click &quot;Add Service&quot; to create
                      one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
