'use client';

import { useEffect, useState } from 'react';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { CalendarCheck, MapPin, Phone, Save } from 'lucide-react';
import { db } from '@/lib/firebase';
import { fetchWhatsApp, watchBookings } from '@/lib/queries';
import { whatsappLink, whatsappNumber } from '@/lib/whatsapp';
import type { Booking, BookingStatus } from '@/lib/types';
import { useToast } from '@/components/providers/ToastProvider';
import { Badge, Button, EmptyState, Field, Input, Select, Skeleton } from '@/components/ui';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { formatDate } from '@/lib/utils';

const STATUS: Record<BookingStatus, { label: string; tone: 'amber' | 'brand' | 'green' | 'slate' }> = {
  new: { label: 'New', tone: 'amber' },
  scheduled: { label: 'Meeting fixed', tone: 'brand' },
  done: { label: 'Done', tone: 'green' },
  cancelled: { label: 'Cancelled', tone: 'slate' },
};
const STATUSES = Object.keys(STATUS) as BookingStatus[];

function WhatsAppSetting() {
  const toast = useToast();
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchWhatsApp().then(setValue).catch(() => undefined);
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const whatsapp = whatsappNumber(value);
    if (value.trim() && !whatsapp) return toast('Enter a valid WhatsApp number.', 'error');
    setBusy(true);
    try {
      await setDoc(doc(db, 'settings', 'contact'), { whatsapp, updatedAt: serverTimestamp() }, { merge: true });
      setValue(whatsapp);
      toast(whatsapp ? 'Saved. The WhatsApp button is now on the website.' : 'WhatsApp button removed.', 'success');
    } catch {
      toast('Could not save the WhatsApp number.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="surface flex flex-wrap items-end gap-3 p-5">
      <Field label="Your WhatsApp number" hint="Customers message this number. Leave blank to hide the button." className="min-w-[240px] flex-1">
        <Input value={value} onChange={(e) => setValue(e.target.value)} type="tel" placeholder="10-digit number" />
      </Field>
      <Button type="submit" loading={busy}>
        {!busy && <Save size={16} />} Save number
      </Button>
    </form>
  );
}

export default function AdminRequestsPage() {
  const toast = useToast();
  const [items, setItems] = useState<Booking[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  useEffect(() => watchBookings(setItems, () => setFailed(true)), []);

  async function setStatus(b: Booking, status: BookingStatus) {
    try {
      await updateDoc(doc(db, 'bookings', b.id), { status });
    } catch {
      toast('Could not update this request.', 'error');
    }
  }

  const term = search.trim().toLowerCase();
  const visible = items?.filter(
    (b) =>
      (filter === 'all' || b.status === filter) &&
      [b.name, b.phone, b.city, b.state].join(' ').toLowerCase().includes(term),
  );

  return (
    <div className="space-y-6">
      <WhatsAppSetting />
      <div className="flex flex-wrap gap-3">
        <Select value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)} aria-label="Filter requests" className="max-w-[200px]">
          <option value="all">All requests</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS[s].label}
            </option>
          ))}
        </Select>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search by name, phone or location"
          placeholder="Search name, phone or location"
          className="max-w-xs"
        />
      </div>

      {failed ? (
        <EmptyState title="Requests could not be loaded" />
      ) : !visible ? (
        <Skeleton className="h-40" />
      ) : visible.length === 0 ? (
        <EmptyState icon={<CalendarCheck size={22} />} title="No requests here" description="Consultation bookings from the website appear here." />
      ) : (
        visible.map((b) => {
          const chat = whatsappNumber(b.phone);
          return (
            <article key={b.id} className="surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-[17px] font-bold text-slate-900">{b.name}</h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[14px] font-medium text-slate-700">
                    <MapPin size={14} className="text-brand-600" /> {b.city}, {b.state}
                  </p>
                </div>
                <Badge tone={STATUS[b.status].tone}>{STATUS[b.status].label}</Badge>
              </div>
              <dl className="mt-5 grid gap-4 text-[14px] sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ['Help needed', b.assistance],
                  ['Used for', b.area],
                  ['Meeting', b.meeting],
                  ['Preferred time', `${b.preferredDate}, ${b.preferredTime}`],
                  ['Requirement', b.message],
                  ['Sent on', formatDate(b.createdAt)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[12px] font-semibold text-slate-500">{k}</dt>
                    <dd className="mt-0.5 whitespace-pre-line break-words text-slate-800">{v || '—'}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 text-[14px] font-semibold text-brand-700">
                <a href={`tel:${b.phone}`} className="inline-flex items-center gap-1.5 hover:underline">
                  <Phone size={15} /> {b.phone}
                </a>
                {chat && (
                  <a href={whatsappLink(chat, `Hello ${b.name}, this is FlowRax about your consultation request.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                    <WhatsAppIcon size={16} /> WhatsApp
                  </a>
                )}
                <Select value={b.status} onChange={(e) => setStatus(b, e.target.value as BookingStatus)} aria-label={`Status for ${b.name}`} className="ml-auto w-auto">
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS[s].label}
                    </option>
                  ))}
                </Select>
              </div>
            </article>
          );
        })
      )}
    </div>
  );
}
