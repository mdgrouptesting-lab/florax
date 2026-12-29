'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Boxes, CalendarCheck, Handshake, IndianRupee, Package } from 'lucide-react';
import { watchAllOrders, watchAllProducts, watchBookings, watchDealers } from '@/lib/queries';
import type { Booking, DealerApplication, Order, Product } from '@/lib/types';
import { formatINR } from '@/lib/utils';

export default function AdminOverview() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [dealers, setDealers] = useState<DealerApplication[] | null>(null);

  useEffect(() => {
    const stops = [watchAllOrders(setOrders), watchAllProducts(setProducts), watchDealers(setDealers), watchBookings(setBookings)];
    return () => stops.forEach((s) => s());
  }, []);

  // Money counts only once an admin has verified the payment.
  const verified = orders?.filter((o) => !['pending', 'rejected'].includes(o.status));
  const cards = [
    { label: 'Orders to verify', value: orders?.filter((o) => o.status === 'pending').length, icon: Package, href: '/admin/orders' },
    { label: 'Verified sales', value: verified && formatINR(verified.reduce((n, o) => n + o.amount, 0)), icon: IndianRupee, href: '/admin/orders' },
    { label: 'New consultation requests', value: bookings?.filter((b) => b.status === 'new').length, icon: CalendarCheck, href: '/admin/requests' },
    { label: 'New dealer applications', value: dealers?.filter((d) => !d.handled).length, icon: Handshake, href: '/admin/dealers' },
    { label: 'Published products', value: products?.filter((p) => p.published).length, icon: Boxes, href: '/admin/products' },
  ];

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <Link key={c.label} href={c.href} className="surface p-6 transition hover:-translate-y-1 hover:shadow-lift">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <c.icon size={20} />
          </span>
          <p className="mt-5 font-display text-2xl font-extrabold text-brand-700">{c.value ?? '…'}</p>
          <p className="mt-1 text-[13px] text-slate-500">{c.label}</p>
        </Link>
      ))}
    </div>
  );
}
