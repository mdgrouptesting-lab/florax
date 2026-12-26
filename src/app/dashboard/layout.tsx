'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Package, ShoppingCart } from 'lucide-react';
import { DashboardShell } from '@/components/dashboard/Shell';
import { useAuth } from '@/components/providers/AuthProvider';

const links = [
  { label: 'My Orders', href: '/dashboard', icon: Package, exact: true },
  { label: 'Shop Pipes', href: '/products', icon: ShoppingCart },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAdmin) router.replace('/admin');
  }, [isAdmin, router]);

  return (
    <DashboardShell links={links} title="My Orders">
      {children}
    </DashboardShell>
  );
}
