'use client';

import { useEffect, useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import { Check, Handshake, Mail, Phone } from 'lucide-react';
import { db } from '@/lib/firebase';
import { watchDealers } from '@/lib/queries';
import type { DealerApplication } from '@/lib/types';
import { useToast } from '@/components/providers/ToastProvider';
import { Badge, Button, EmptyState, Select, Skeleton } from '@/components/ui';
import { formatDate } from '@/lib/utils';

export default function AdminDealersPage() {
  const toast = useToast();
  const [items, setItems] = useState<DealerApplication[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<'new' | 'handled' | 'all'>('new');

  useEffect(() => watchDealers(setItems, () => setFailed(true)), []);

  async function toggle(a: DealerApplication) {
    try {
      await updateDoc(doc(db, 'dealerApplications', a.id), { handled: !a.handled });
    } catch {
      toast('Could not update this application.', 'error');
    }
  }

  const visible = items?.filter((a) => filter === 'all' || a.handled === (filter === 'handled'));

  return (
    <div className="space-y-6">
      <Select value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)} aria-label="Filter applications" className="max-w-xs">
        <option value="new">New only</option>
        <option value="handled">Handled</option>
        <option value="all">All</option>
      </Select>
      {failed ? (
        <EmptyState title="Applications could not be loaded" />
      ) : !visible ? (
        <Skeleton className="h-40" />
      ) : visible.length === 0 ? (
        <EmptyState icon={<Handshake size={22} />} title="No applications here" description="Dealer form submissions appear here." />
      ) : (
        visible.map((a) => (
          <article key={a.id} className="surface p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-bold text-slate-900">{a.businessName}</h2>
                <p className="text-[13px] text-slate-500">
                  {a.name} · {formatDate(a.createdAt)}
                </p>
              </div>
              <Badge tone={a.handled ? 'green' : 'amber'}>{a.handled ? 'Handled' : 'New'}</Badge>
            </div>
            <dl className="mt-5 grid gap-4 text-[13px] sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Business type', a.businessType],
                ['Years in business', a.experience],
                ['GSTIN', a.gstin],
                ['Area', [a.city, a.state, a.pincode].filter(Boolean).join(', ')],
                ['Address', a.address],
                ['Message', a.message],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{k}</dt>
                  <dd className="mt-0.5 whitespace-pre-line break-words text-slate-800">{v || '—'}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-[13px] font-semibold text-brand-600">
              <a href={`tel:${a.phone}`} className="inline-flex items-center gap-1.5 hover:underline">
                <Phone size={14} /> {a.phone}
              </a>
              <a href={`mailto:${a.email}`} className="inline-flex items-center gap-1.5 hover:underline">
                <Mail size={14} /> {a.email}
              </a>
              <Button variant="outline" size="sm" className="ml-auto" onClick={() => toggle(a)}>
                <Check size={14} /> {a.handled ? 'Mark as new' : 'Mark handled'}
              </Button>
            </div>
          </article>
        ))
      )}
    </div>
  );
}
