'use client';

import { useEffect, useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { Package } from 'lucide-react';
import { db } from '@/lib/firebase';
import { watchMyOrders } from '@/lib/queries';
import type { Order } from '@/lib/types';
import { OrderStatusBadge } from '@/components/dashboard/OrderStatusBadge';
import { useAuth } from '@/components/providers/AuthProvider';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, EmptyState, Field, Input, LinkButton, Skeleton } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';
import { formatDate, formatINR } from '@/lib/utils';

/** Lets a customer correct the payment proof after a rejection. */
function Resubmit({ order }: { order: Order }) {
  const toast = useToast();
  const [utr, setUtr] = useState(order.utr);
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!url) return toast('Please upload the payment screenshot.', 'error');
    setBusy(true);
    try {
      await updateDoc(doc(db, 'orders', order.id), {
        utr: utr.trim().toUpperCase(),
        screenshotUrl: url,
        status: 'pending',
      });
      toast('Payment proof sent again.', 'success');
    } catch {
      toast('Could not send it. Please try again.', 'error');
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4 border-t border-slate-200 pt-5">
      <Field label="Correct UTR / Reference" required>
        <Input value={utr} onChange={(e) => setUtr(e.target.value)} required minLength={6} maxLength={40} className="font-mono uppercase" />
      </Field>
      <FileUpload
        kind="payment-proof"
        accept="image/*"
        label="Payment screenshot *"
        maxMb={10}
        value={url}
        onUploaded={(r) => setUrl(r.url)}
        onClear={() => setUrl('')}
      />
      <Button type="submit" loading={busy}>
        Send again
      </Button>
    </form>
  );
}

export default function MyOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user) return;
    return watchMyOrders(user.uid, setOrders, () => setFailed(true));
  }, [user]);

  if (failed) return <EmptyState title="Orders could not be loaded" description="Please refresh the page." />;
  if (!orders) return <Skeleton className="h-48" />;
  if (orders.length === 0) {
    return (
      <EmptyState
        icon={<Package size={22} />}
        title="No orders yet"
        description="Your orders and their status will appear here."
        action={<LinkButton href="/products">Shop pipes</LinkButton>}
      />
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((o) => (
        <article key={o.id} className="surface p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">{o.productName}</h2>
              <p className="mt-0.5 text-[13px] text-slate-500">
                {o.quantity} × {formatINR(o.unitPrice)} per {o.unit} · {formatDate(o.createdAt)}
              </p>
            </div>
            <div className="text-right">
              <OrderStatusBadge status={o.status} />
              <p className="mt-1.5 font-display text-lg font-extrabold text-slate-900">{formatINR(o.amount)}</p>
            </div>
          </div>
          {o.adminNote && (
            <p className="mt-4 rounded-lg bg-slate-50 p-3 text-[13px] text-slate-600">
              <span className="font-semibold">Message from Florax:</span> {o.adminNote}
            </p>
          )}
          {o.status === 'rejected' && <Resubmit order={o} />}
        </article>
      ))}
    </div>
  );
}
