'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  UserCog,
  Clock,
  FileText,
  DollarSign,
  Receipt,
  LogOut,
  Building2,
  ClipboardList,
  Gavel,
  Bell,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { logout, getCurrentUser } from '@/lib/auth';

export default function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();
  const user = getCurrentUser();

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  // Different nav links based on user role
  const getNavLinks = () => {
    const commonLinks = [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ];

    if (user?.role === 'customer') {
      return [
        ...commonLinks,
        { href: '/dashboard/service-requests', label: 'Request Service', icon: ClipboardList },
        { href: '/dashboard/my-requests', label: 'My Requests', icon: Briefcase },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ];
    }

    if (user?.role === 'contractor') {
      return [
        ...commonLinks,
        { href: '/dashboard/available-jobs', label: 'Available Jobs', icon: Briefcase },
        { href: '/dashboard/my-bids', label: 'My Bids', icon: Gavel },
        { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
      ];
    }

    // Admin and Employee
    return [
      ...commonLinks,
      { href: '/dashboard/jobs', label: 'Jobs', icon: Briefcase },
      { href: '/dashboard/customers', label: 'Customers', icon: Users },
      { href: '/dashboard/contractors', label: 'Contractors', icon: UserCog },
      { href: '/dashboard/timeclock', label: 'Time Clock', icon: Clock },
      { href: '/dashboard/estimates', label: 'Estimates', icon: FileText },
      { href: '/dashboard/invoices', label: 'Invoices', icon: Receipt },
      { href: '/dashboard/reports', label: 'Reports', icon: DollarSign },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <Link href="/dashboard" className="flex items-center gap-2 text-xl font-bold">
          <Building2 className="w-8 h-8 text-blue-400" />
          <span>Source1</span>
        </Link>
        <p className="text-sm text-gray-400 mt-1">{user?.name}</p>
        <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(link.href)
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-800">
        <Button
          onClick={handleLogout}
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
}
