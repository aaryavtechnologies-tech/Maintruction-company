import { createClient } from '@/utils/supabase/server';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, Wrench, Plus, Users, MessageSquare, ExternalLink, Clock } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import Link from 'next/link';

interface ActivityItem {
  id: string;
  action: string;
  target: string;
  createdAt: string;
  href: string;
  type: 'project' | 'service' | 'inquiry';
}

function formatRelativeTime(dateString: string) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateString).toLocaleDateString();
}

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [
    { count: projectsCount, error: projectsCountError },
    { count: servicesCount, error: servicesCountError },
    { count: inquiriesCount, error: inquiriesCountError },
    { count: newInquiriesCount, error: newInquiriesCountError },
    { data: recentProjects },
    { data: recentServices },
    { data: recentInquiries },
  ] = await Promise.all([
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('services').select('*', { count: 'exact', head: true }),
    supabase.from('inquiries').select('*', { count: 'exact', head: true }),
    supabase
      .from('inquiries')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'new'),
    supabase
      .from('projects')
      .select('id, title, created_at')
      .order('created_at', { ascending: false })
      .limit(3),
    supabase
      .from('services')
      .select('id, title, created_at')
      .order('created_at', { ascending: false })
      .limit(3),
    supabase
      .from('inquiries')
      .select('id, name, service, created_at')
      .order('created_at', { ascending: false })
      .limit(3),
  ]);

  const hasFetchError = Boolean(
    projectsCountError ||
      servicesCountError ||
      inquiriesCountError ||
      newInquiriesCountError
  );

  const recentActivity: ActivityItem[] = [
    ...(recentProjects?.map((p) => ({
      id: `project-${p.id}`,
      action: 'Project added:',
      target: p.title,
      createdAt: p.created_at,
      href: `/admin/projects/${p.id}`,
      type: 'project' as const,
    })) ?? []),
    ...(recentServices?.map((s) => ({
      id: `service-${s.id}`,
      action: 'Service added:',
      target: s.title,
      createdAt: s.created_at,
      href: `/admin/services/${s.id}`,
      type: 'service' as const,
    })) ?? []),
    ...(recentInquiries?.map((inq) => ({
      id: `inquiry-${inq.id}`,
      action: 'New inquiry from',
      target: inq.service ? `${inq.name} (${inq.service})` : inq.name,
      createdAt: inq.created_at,
      href: '/admin/inquiries',
      type: 'inquiry' as const,
    })) ?? []),
  ]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-1">{greeting}, Admin</h1>
          <p className="text-muted-foreground">{currentDate}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/services/new"
            className={buttonVariants({ variant: 'outline', className: 'gap-2' })}
          >
            <Wrench size={16} />
            New Service
          </Link>
          <Link
            href="/admin/projects/new"
            className={buttonVariants({ className: 'gap-2' })}
          >
            <Plus size={16} />
            New Project
          </Link>
        </div>
      </div>

      {hasFetchError && (
        <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100">
          Unable to load some dashboard statistics. Please verify your Supabase connection and database tables.
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/admin/projects" className="block">
          <Card className="border-0 shadow-sm hover:shadow-md transition-shadow h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Projects
              </CardTitle>
              <Briefcase className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {projectsCount ?? 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Portfolio items published
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/services" className="block">
          <Card className="border-0 shadow-sm hover:shadow-md transition-shadow h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Services
              </CardTitle>
              <Wrench className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {servicesCount ?? 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Service offerings live
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/inquiries" className="block">
          <Card className="border-0 shadow-sm hover:shadow-md transition-shadow h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Inquiries
              </CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {inquiriesCount ?? 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Customer quote requests
              </p>
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/inquiries" className="block">
          <Card className="border-0 shadow-sm hover:shadow-md transition-shadow h-full">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Unread Inquiries
              </CardTitle>
              <MessageSquare className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {newInquiriesCount ?? 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {(newInquiriesCount ?? 0) > 0
                  ? 'Awaiting your review'
                  : 'All caught up'}
              </p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <Card className="lg:col-span-2 border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">Recent Activity</CardTitle>
            <CardDescription>
              Latest projects, services, and customer inquiries from your database.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentActivity.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm border border-dashed rounded-xl">
                No recent activity yet. Add a project or service to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivity.map((item) => {
                  const style =
                    item.type === 'project'
                      ? { icon: Briefcase, color: 'text-primary', bg: 'bg-primary/10' }
                      : item.type === 'service'
                        ? { icon: Wrench, color: 'text-accent', bg: 'bg-accent/10' }
                        : { icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50' };
                  const Icon = style.icon;

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className="flex items-start gap-4 p-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className={`mt-0.5 p-2 rounded-full ${style.bg}`}>
                        <Icon size={16} className={style.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.action}{' '}
                          <span className="font-bold text-primary">{item.target}</span>
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock size={12} />
                          {formatRelativeTime(item.createdAt)}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Shortcuts */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">Quick Shortcuts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link
              href="/admin/inquiries"
              className={buttonVariants({
                variant: 'outline',
                className: 'w-full justify-start text-left h-auto py-3 px-4',
              })}
            >
              <div className="flex flex-col">
                <span className="font-semibold">Review Inquiries</span>
                <span className="text-xs text-muted-foreground font-normal mt-0.5">
                  View and respond to customer messages
                </span>
              </div>
            </Link>
            <Link
              href="/admin/projects/new"
              className={buttonVariants({
                variant: 'outline',
                className: 'w-full justify-start text-left h-auto py-3 px-4',
              })}
            >
              <div className="flex flex-col">
                <span className="font-semibold">Add New Project</span>
                <span className="text-xs text-muted-foreground font-normal mt-0.5">
                  Publish a completed project to portfolio
                </span>
              </div>
            </Link>
            <Link
              href="/admin/services/new"
              className={buttonVariants({
                variant: 'outline',
                className: 'w-full justify-start text-left h-auto py-3 px-4',
              })}
            >
              <div className="flex flex-col">
                <span className="font-semibold">Add New Service</span>
                <span className="text-xs text-muted-foreground font-normal mt-0.5">
                  Create or update service offerings
                </span>
              </div>
            </Link>
            <Link
              href="/"
              className={buttonVariants({
                variant: 'outline',
                className: 'w-full justify-between text-left h-auto py-3 px-4',
              })}
            >
              <div className="flex flex-col">
                <span className="font-semibold">View Live Website</span>
                <span className="text-xs text-muted-foreground font-normal mt-0.5">
                  Preview public site pages
                </span>
              </div>
              <ExternalLink size={16} className="text-muted-foreground shrink-0" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
