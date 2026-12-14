'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Hammer,
  LayoutDashboard,
  Briefcase,
  Wrench,
  LogOut,
  MessageSquare,
  ExternalLink,
} from 'lucide-react';
import { logout } from '../login/actions';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', icon: Briefcase },
  { href: '/admin/services', label: 'Services', icon: Wrench },
  { href: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full md:w-64 bg-card border-b md:border-b-0 md:border-r flex flex-col shrink-0">
      <div className="p-4 md:p-6 border-b flex items-center justify-between md:block">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 min-w-0">
          <div className="bg-primary text-white p-2 rounded-lg shrink-0">
            <Hammer size={20} />
          </div>
          <span className="font-heading font-bold text-base md:text-lg text-primary truncate">
            Maintructioncompany
          </span>
        </Link>
        <Link
          href="/"
          className="md:hidden inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground px-2.5 py-1.5 rounded-md border"
        >
          <ExternalLink size={14} />
          Site
        </Link>
      </div>

      <nav className="flex md:flex-col gap-1 p-2 md:p-4 overflow-x-auto md:flex-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg transition-colors font-medium whitespace-nowrap text-sm md:text-base',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon size={18} className="shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-2 md:p-4 border-t flex md:flex-col gap-2">
        <Link
          href="/"
          className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors font-medium text-sm"
        >
          <ExternalLink size={18} />
          View Website
        </Link>
        <form action={logout} className="w-full">
          <button
            type="submit"
            className="flex items-center justify-center md:justify-start w-full gap-3 px-4 py-2.5 md:py-3 rounded-lg text-red-500 hover:bg-red-50 transition-colors font-medium text-sm md:text-base cursor-pointer"
          >
            <LogOut size={18} />
            Logout
          </button>
        </form>
      </div>
    </aside>
  );
}

