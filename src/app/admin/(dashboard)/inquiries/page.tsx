import { createClient } from '@/utils/supabase/server';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, Calendar, CheckCircle, RotateCcw } from 'lucide-react';
import { markInquiryRead, markInquiryUnread, deleteInquiry } from './actions';
import { Button } from '@/components/ui/button';
import { DeleteButton } from '@/app/admin/components/DeleteButton';

export default async function InquiriesPage() {
  const supabase = await createClient();

  const { data: inquiries, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading">Manage Inquiries</h1>
          <p className="text-muted-foreground mt-1">
            Review and manage customer quote requests and messages.
          </p>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100">
          Failed to load inquiries: {error.message}
        </div>
      )}

      <div className="grid gap-6">
        {!error && (!inquiries || inquiries.length === 0) && (
          <div className="text-center py-12 text-muted-foreground bg-white rounded-xl border border-dashed">
            No inquiries found yet.
          </div>
        )}

        {inquiries?.map((inquiry) => {
          const handleMarkRead = async () => {
            'use server';
            await markInquiryRead(inquiry.id);
          };
          const handleMarkUnread = async () => {
            'use server';
            await markInquiryUnread(inquiry.id);
          };

          return (
            <Card
              key={inquiry.id}
              className={`border-l-4 ${
                inquiry.status === 'new'
                  ? 'border-l-primary bg-primary/5'
                  : 'border-l-gray-200'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                  <div className="space-y-4 flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-lg">{inquiry.name}</h3>
                      {inquiry.status === 'new' ? (
                        <span className="bg-primary/20 text-primary text-xs px-2.5 py-0.5 rounded-full font-semibold">
                          New
                        </span>
                      ) : (
                        <span className="bg-muted text-muted-foreground text-xs px-2.5 py-0.5 rounded-full font-medium">
                          Read
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <a
                        href={`mailto:${inquiry.email}`}
                        className="flex items-center gap-1.5 hover:text-primary transition-colors"
                      >
                        <Mail size={14} /> {inquiry.email}
                      </a>
                      {inquiry.phone && (
                        <a
                          href={`tel:${inquiry.phone}`}
                          className="flex items-center gap-1.5 hover:text-primary transition-colors"
                        >
                          <Phone size={14} /> {inquiry.phone}
                        </a>
                      )}
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />{' '}
                        {new Date(inquiry.created_at).toLocaleDateString()}
                      </div>
                      {inquiry.service && (
                        <div className="flex items-center gap-1.5 font-medium text-foreground bg-muted px-2 py-0.5 rounded-md">
                          Service: {inquiry.service}
                        </div>
                      )}
                    </div>

                    <div className="p-4 bg-white/70 rounded-lg border text-sm text-foreground">
                      <p className="whitespace-pre-wrap">{inquiry.message}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {inquiry.status === 'new' ? (
                      <form action={handleMarkRead}>
                        <Button
                          type="submit"
                          variant="outline"
                          size="sm"
                          className="gap-2 text-primary border-primary/20 hover:bg-primary/10"
                        >
                          <CheckCircle size={14} />
                          Mark Read
                        </Button>
                      </form>
                    ) : (
                      <form action={handleMarkUnread}>
                        <Button
                          type="submit"
                          variant="ghost"
                          size="sm"
                          className="gap-2 text-muted-foreground hover:text-foreground"
                        >
                          <RotateCcw size={14} />
                          Mark Unread
                        </Button>
                      </form>
                    )}
                    <DeleteButton
                      id={inquiry.id}
                      onDelete={deleteInquiry}
                      itemName={`inquiry from "${inquiry.name}"`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
