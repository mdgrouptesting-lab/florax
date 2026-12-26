'use client';

import { useEffect, useState } from 'react';
import { doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { ExternalLink, Package } from 'lucide-react';
import { db } from '@/lib/firebase';
import { watchAllOrders } from '@/lib/queries';
import type { Order, OrderStatus } from '@/lib/types';
import { OrderStatusBadge } from '@/components/dashboard/OrderStatusBadge';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, EmptyState, Input, Select, Skeleton } from '@/components/ui';
import { formatDate, formatINR } from '@/lib/utils';

/** The next steps an admin can take from each status. */
const NEXT: Record<OrderStatus, { to: OrderStatus; label: string; variant: 'success' | 'danger' | 'primary' }[]> = {
  pending: [
    { to: 'approved', label: 'Payment received, confirm', variant: 'success' },
    { to: 'rejected', label: 'Reject payment', variant: 'danger' },
  ],
  approved: [{ to: 'dispatched', label: 'Mark dispatched', variant: 'primary' }],
  dispatched: [{ to: 'delivered', label: 'Mark delivered', variant: 'success' }],
  rejected: [{ to: 'approved', label: 'Confirm after all', variant: 'success' }],
  delivered: [],
};

export default function AdminOrdersPage() {
  const toast = useToast();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<OrderStatus | 'all'>('pending');
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState('');

  useEffect(() => watchAllOrders(setOrders, () => setFailed(true)), []);

  async function move(o: Order, to: OrderStatus) {
    const adminNote = notes[o.id]?.trim() ?? '';
    if (to === 'rejected' && !adminNote) {
      return toast('Add a short reason first, so the customer knows what to fix.', 'error');
    }
    setBusyId(o.id);
    try {
      await updateDoc(doc(db, 'orders', o.id), { status: to, adminNote, updatedAt: serverTimestamp() });
      setNotes((n) => ({ ...n, [o.id]: '' }));
      toast('Order updated.', 'success');
    } catch {
      toast('Could not update the order.', 'error');
    } finally {
      setBusyId('');
    }
  }

  const visible = orders?.filter((o) => filter === 'all' || o.status === filter);

  return (
    <div className="space-y-6">
      <Select value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)} aria-label="Filter orders" className="max-w-xs">
        <option value="pending">To verify</option>
        <option value="approved">Confirmed</option>
        <option value="dispatched">Dispatched</option>
        <option value="delivered">Delivered</option>
        <option value="rejected">Rejected</option>
        <option value="all">All orders</option>
      </Select>

      {failed ? (
        <EmptyState title="Orders could not be loaded" />
      ) : !visible ? (
        <Skeleton className="h-48" />
      ) : visible.length === 0 ? (
        <EmptyState icon={<Package size={22} />} title="No orders here" />
      ) : (
        visible.map((o) => (
          <article key={o.id} className="surface p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-bold text-slate-900">
                  {o.quantity} {o.unit} × {o.productName}
                </h2>
                <p className="text-[13px] text-slate-500">{formatDate(o.createdAt)}</p>
              </div>
              <div className="text-right">
                <OrderStatusBadge status={o.status} />
                <p className="mt-1.5 font-display text-lg font-extrabold text-slate-900">{formatINR(o.amount)}</p>
              </div>
            </div>
            <dl className="mt-5 grid gap-4 text-[13px] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Customer', o.name],
                ['Phone', o.phone],
                ['Email', o.userEmail],
                ['GSTIN', o.gstin],
                ['Delivery address', o.address],
                ['UTR / Reference', o.utr],
                ['Customer note', o.note],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{k}</dt>
                  <dd className="mt-0.5 whitespace-pre-line break-words text-slate-800">{v || '—'}</dd>
                </div>
              ))}
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Payment proof</dt>
                <dd className="mt-0.5">
                  <a href={o.screenshotUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">
                    Open screenshot <ExternalLink size={13} />
                  </a>
                </dd>
              </div>
            </dl>
            {o.adminNote && <p className="mt-4 text-[13px] text-slate-600">Your last message: {o.adminNote}</p>}
            {NEXT[o.status].length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
                <Input
                  value={notes[o.id] ?? ''}
                  onChange={(e) => setNotes((n) => ({ ...n, [o.id]: e.target.value }))}
                  placeholder="Message to customer (required to reject)"
                  aria-label="Message to customer"
                  maxLength={500}
                  className="min-w-56 flex-1"
                />
                {NEXT[o.status].map((n) => (
                  <Button key={n.to} variant={n.variant} loading={busyId === o.id} onClick={() => move(o, n.to)}>
                    {n.label}
                  </Button>
                ))}
              </div>
            )}
          </article>
        ))
      )}
    </div>
  );
}
