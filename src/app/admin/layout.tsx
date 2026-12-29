'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { BadgePercent, Boxes, CalendarCheck, Handshake, LayoutDashboard, Package, Settings, Users } from 'lucide-react';
import { db } from '@/lib/firebase';
import { DashboardShell, type NavLink } from '@/components/dashboard/Shell';
import { useAuth } from '@/components/providers/AuthProvider';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth();
  const [orders, setOrders] = useState(0);
  const [dealers, setDealers] = useState(0);
  const [requests, setRequests] = useState(0);

  useEffect(() => {
    if (!isAdmin) return;
    const a = onSnapshot(
      query(collection(db, 'orders'), where('status', '==', 'pending')),
      (s) => setOrders(s.size),
      () => setOrders(0),
    );
    const b = onSnapshot(
      query(collection(db, 'dealerApplications'), where('handled', '==', false)),
      (s) => setDealers(s.size),
      () => setDealers(0),
    );
    const c = onSnapshot(
      query(collection(db, 'bookings'), where('status', '==', 'new')),
      (s) => setRequests(s.size),
      () => setRequests(0),
    );
    return () => {
      a();
      b();
      c();
    };
  }, [isAdmin]);

  const links: NavLink[] = [
    { label: 'Overview', href: '/admin', icon: LayoutDashboard, exact: true },
    { label: 'Orders', href: '/admin/orders', icon: Package, badge: orders },
    { label: 'Requests', href: '/admin/requests', icon: CalendarCheck, badge: requests },
    { label: 'Products', href: '/admin/products', icon: Boxes },
    { label: 'Dealers', href: '/admin/dealers', icon: Handshake, badge: dealers },
    { label: 'Upcoming Offers', href: '/admin/offers', icon: BadgePercent },
    { label: 'Team', href: '/admin/team', icon: Users },
    { label: 'Payment Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <DashboardShell links={links} title="FlowRax Admin" requireAdmin>
      {children}
    </DashboardShell>
  );
}
