'use client';

import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { BadgePercent, Eye, EyeOff, Pencil, Save, Trash2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import { isExpired, watchAllOffers } from '@/lib/queries';
import { deletePhoto } from '@/lib/upload';
import { youtubeId } from '@/lib/youtube';
import type { Offer } from '@/lib/types';
import { OfferEnds, OfferMedia } from '@/components/site/OfferList';
import { useToast } from '@/components/providers/ToastProvider';
import { Badge, Button, EmptyState, Field, Input, Skeleton, Textarea } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';

const EMPTY = { title: '', details: '', validUntil: '', photo: '', video: '', published: true };

export default function AdminOffersPage() {
  const toast = useToast();
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState<Offer | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => watchAllOffers(setOffers, () => setFailed(true)), []);

  const set = (patch: Partial<typeof EMPTY>) => setForm((f) => ({ ...f, ...patch }));

  function edit(o: Offer) {
    setEditing(o);
    setForm({
      title: o.title,
      details: o.details,
      validUntil: o.validUntil,
      photo: o.mediaType === 'image' ? o.mediaUrl : '',
      video: o.mediaType === 'youtube' ? `https://youtu.be/${o.mediaUrl}` : '',
      published: o.published,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function reset() {
    setEditing(null);
    setForm(EMPTY);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const videoId = youtubeId(form.video);
    if (form.video.trim() && !videoId) return toast('That is not a YouTube video link.', 'error');
    const data: Omit<Offer, 'id' | 'createdAt'> = {
      title: form.title.trim(),
      details: form.details.trim(),
      validUntil: form.validUntil,
      published: form.published,
      mediaUrl: form.photo || videoId || '',
      mediaType: form.photo ? 'image' : videoId ? 'youtube' : 'none',
    };
    setBusy(true);
    try {
      if (editing) {
        await updateDoc(doc(db, 'offers', editing.id), data);
        if (editing.mediaType === 'image' && editing.mediaUrl !== data.mediaUrl) void deletePhoto(editing.mediaUrl);
      } else {
        await addDoc(collection(db, 'offers'), { ...data, createdAt: serverTimestamp() });
      }
      toast(data.published ? 'Offer saved. It is on the website.' : 'Offer saved. It is hidden from the website.', 'success');
      reset();
    } catch {
      toast('Could not save the offer.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function toggle(o: Offer) {
    try {
      await updateDoc(doc(db, 'offers', o.id), { published: !o.published });
    } catch {
      toast('Could not update the offer.', 'error');
    }
  }

  async function remove(o: Offer) {
    if (!window.confirm(`Delete "${o.title}"? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, 'offers', o.id));
      void deletePhoto(o.mediaUrl);
      if (editing?.id === o.id) reset();
    } catch {
      toast('Could not delete the offer.', 'error');
    }
  }

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[420px_1fr]">
      <form onSubmit={save} className="surface space-y-5 p-6">
        <h2 className="text-lg font-bold text-slate-900">{editing ? 'Edit offer' : 'New offer'}</h2>
        <Field label="Title" required>
          <Input value={form.title} onChange={(e) => set({ title: e.target.value })} required maxLength={120} />
        </Field>
        <Field label="Details">
          <Textarea value={form.details} onChange={(e) => set({ details: e.target.value })} maxLength={2000} />
        </Field>
        <Field label="Last day" hint="The offer leaves the website after this day. Leave blank for no end date.">
          <Input type="date" value={form.validUntil} onChange={(e) => set({ validUntil: e.target.value })} />
        </Field>
        {!form.video && (
          <FileUpload key={editing?.id ?? 'new'} kind="public" label="Photo" value={form.photo} onUploaded={(photo) => set({ photo })} onClear={() => set({ photo: '' })} />
        )}
        {!form.photo && (
          <Field label="Or a YouTube video link" hint="Upload the video to YouTube, then paste its link here.">
            <Input value={form.video} onChange={(e) => set({ video: e.target.value })} placeholder="https://youtu.be/…" />
          </Field>
        )}
        <label className="flex items-center gap-2.5 text-[14px] font-medium text-slate-700">
          <input type="checkbox" checked={form.published} onChange={(e) => set({ published: e.target.checked })} className="h-4 w-4 accent-brand-600" />
          Show on the website
        </label>
        <div className="flex gap-3">
          <Button type="submit" loading={busy}>
            {!busy && <Save size={15} />} {editing ? 'Save changes' : 'Add offer'}
          </Button>
          {editing && (
            <Button type="button" variant="outline" onClick={reset}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      {failed ? (
        <EmptyState title="Offers could not be loaded" />
      ) : !offers ? (
        <Skeleton className="h-60" />
      ) : offers.length === 0 ? (
        <EmptyState icon={<BadgePercent size={22} />} title="No offers yet" description="Offers you add appear here and on the Upcoming Offers page." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {offers.map((o) => (
            <article key={o.id} className="surface flex flex-col overflow-hidden">
              <OfferMedia offer={o} />
              <div className="flex flex-1 flex-col p-5">
                <div>
                  <Badge tone={!o.published ? 'slate' : isExpired(o) ? 'amber' : 'green'}>
                    {!o.published ? 'Hidden' : isExpired(o) ? 'Ended' : 'On website'}
                  </Badge>
                </div>
                <h3 className="mt-3 text-[17px] font-bold text-slate-900">{o.title}</h3>
                <p className="mb-3 mt-1 flex-1 whitespace-pre-line text-[14px] text-slate-600">{o.details}</p>
                <OfferEnds offer={o} />
                <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                  <Button variant="outline" size="sm" onClick={() => edit(o)}>
                    <Pencil size={14} /> Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => toggle(o)}>
                    {o.published ? <EyeOff size={14} /> : <Eye size={14} />} {o.published ? 'Hide' : 'Show'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => remove(o)} aria-label={`Delete ${o.title}`} className="ml-auto">
                    <Trash2 size={15} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
