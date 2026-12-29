'use client';

import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc, writeBatch } from 'firebase/firestore';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Save, Trash2, Users } from 'lucide-react';
import { db } from '@/lib/firebase';
import { watchAllTeam } from '@/lib/queries';
import { deletePhoto } from '@/lib/upload';
import type { TeamMember } from '@/lib/types';
import { MemberPhoto } from '@/components/site/MemberPhoto';
import { useToast } from '@/components/providers/ToastProvider';
import { Badge, Button, EmptyState, Field, Input, Skeleton, Textarea } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';

const EMPTY = { name: '', role: '', bio: '', photoUrl: '', published: true };

export default function AdminTeamPage() {
  const toast = useToast();
  const [members, setMembers] = useState<TeamMember[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => watchAllTeam(setMembers, () => setFailed(true)), []);

  const set = (patch: Partial<typeof EMPTY>) => setForm((f) => ({ ...f, ...patch }));

  function edit(m: TeamMember) {
    setEditing(m);
    setForm({ name: m.name, role: m.role, bio: m.bio, photoUrl: m.photoUrl, published: m.published });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function reset() {
    setEditing(null);
    setForm(EMPTY);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const data = { ...form, name: form.name.trim(), role: form.role.trim(), bio: form.bio.trim() };
    setBusy(true);
    try {
      if (editing) {
        await updateDoc(doc(db, 'team', editing.id), data);
        if (editing.photoUrl !== data.photoUrl) void deletePhoto(editing.photoUrl);
      } else {
        const order = Math.max(0, ...(members ?? []).map((m) => m.order)) + 1;
        await addDoc(collection(db, 'team'), { ...data, order, createdAt: serverTimestamp() });
      }
      toast('Member saved.', 'success');
      reset();
    } catch {
      toast('Could not save this member.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function toggle(m: TeamMember) {
    try {
      await updateDoc(doc(db, 'team', m.id), { published: !m.published });
    } catch {
      toast('Could not update this member.', 'error');
    }
  }

  async function swap(a: TeamMember, b: TeamMember) {
    try {
      const batch = writeBatch(db);
      batch.update(doc(db, 'team', a.id), { order: b.order });
      batch.update(doc(db, 'team', b.id), { order: a.order });
      await batch.commit();
    } catch {
      toast('Could not change the order.', 'error');
    }
  }

  async function remove(m: TeamMember) {
    if (!window.confirm(`Delete "${m.name}"? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, 'team', m.id));
      void deletePhoto(m.photoUrl);
      if (editing?.id === m.id) reset();
    } catch {
      toast('Could not delete this member.', 'error');
    }
  }

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[420px_1fr]">
      <form onSubmit={save} className="surface space-y-5 p-6">
        <h2 className="text-lg font-bold text-slate-900">{editing ? 'Edit member' : 'New member'}</h2>
        <FileUpload
          key={editing?.id ?? 'new'}
          kind="public"
          label="Photo (upright photos fit best)"
          value={form.photoUrl}
          onUploaded={(photoUrl) => set({ photoUrl })}
          onClear={() => set({ photoUrl: '' })}
        />
        <Field label="Name" required>
          <Input value={form.name} onChange={(e) => set({ name: e.target.value })} required maxLength={80} />
        </Field>
        <Field label="Designation" required>
          <Input value={form.role} onChange={(e) => set({ role: e.target.value })} required maxLength={60} placeholder="Sales Manager" />
        </Field>
        <Field label="About this member">
          <Textarea value={form.bio} onChange={(e) => set({ bio: e.target.value })} maxLength={300} />
        </Field>
        <label className="flex items-center gap-2.5 text-[14px] font-medium text-slate-700">
          <input type="checkbox" checked={form.published} onChange={(e) => set({ published: e.target.checked })} className="h-4 w-4 accent-brand-600" />
          Show on the website
        </label>
        <div className="flex gap-3">
          <Button type="submit" loading={busy}>
            {!busy && <Save size={15} />} {editing ? 'Save changes' : 'Add member'}
          </Button>
          {editing && (
            <Button type="button" variant="outline" onClick={reset}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      {failed ? (
        <EmptyState title="Members could not be loaded" />
      ) : !members ? (
        <Skeleton className="h-60" />
      ) : members.length === 0 ? (
        <EmptyState icon={<Users size={22} />} title="No members yet" description="Members you add appear here and on the home page." />
      ) : (
        <ol className="space-y-4">
          {members.map((m, i) => (
            <li key={m.id} className="surface flex flex-wrap items-center gap-4 p-4">
              <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-brand-100">
                <MemberPhoto member={m} index={i} sizes="80px" />
              </span>
              <div className="min-w-[180px] flex-1">
                <p className="flex flex-wrap items-center gap-2 text-[16px] font-bold text-slate-900">
                  {m.name} {!m.published && <Badge tone="slate">Hidden</Badge>}
                </p>
                <p className="text-[14px] font-semibold text-brand-700">{m.role}</p>
                <p className="mt-1 line-clamp-2 text-[13px] text-slate-600">{m.bio}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" disabled={i === 0} onClick={() => swap(m, members[i - 1])} aria-label={`Move ${m.name} up`}>
                  <ArrowUp size={14} />
                </Button>
                <Button variant="outline" size="sm" disabled={i === members.length - 1} onClick={() => swap(m, members[i + 1])} aria-label={`Move ${m.name} down`}>
                  <ArrowDown size={14} />
                </Button>
                <Button variant="outline" size="sm" onClick={() => edit(m)}>
                  <Pencil size={14} /> Edit
                </Button>
                <Button variant="outline" size="sm" onClick={() => toggle(m)}>
                  {m.published ? <EyeOff size={14} /> : <Eye size={14} />} {m.published ? 'Hide' : 'Show'}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => remove(m)} aria-label={`Delete ${m.name}`}>
                  <Trash2 size={15} />
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
