'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { Boxes, Pencil, Plus, Trash2 } from 'lucide-react';
import { db } from '@/lib/firebase';
import { watchAllProducts } from '@/lib/queries';
import { deletePhoto } from '@/lib/upload';
import type { Product } from '@/lib/types';
import { useToast } from '@/components/providers/ToastProvider';
import { Badge, Button, EmptyState, Field, Input, Select, Skeleton, Textarea } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';
import { formatINR } from '@/lib/utils';

const EMPTY = {
  name: '',
  category: '',
  size: '',
  unit: 'piece',
  price: '',
  minQuantity: '1',
  description: '',
  imageUrl: '',
  inStock: true,
  published: true,
};

export default function AdminProductsPage() {
  const toast = useToast();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);

  useEffect(() => watchAllProducts(setProducts, () => setFailed(true)), []);

  const set = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) => setForm((f) => ({ ...f, [k]: v }));

  function open(p?: Product) {
    setForm(p ? { ...p, price: String(p.price), minQuantity: String(p.minQuantity) } : EMPTY);
    setEditing(p?.id ?? 'new');
    window.scrollTo({ top: 0 });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const data = {
      name: form.name.trim(),
      category: form.category.trim(),
      size: form.size.trim(),
      unit: form.unit,
      price: Number(form.price),
      minQuantity: Number(form.minQuantity),
      description: form.description.trim(),
      imageUrl: form.imageUrl,
      inStock: form.inStock,
      published: form.published,
    };
    try {
      if (editing === 'new') {
        await addDoc(collection(db, 'products'), { ...data, createdAt: serverTimestamp() });
      } else {
        await updateDoc(doc(db, 'products', editing!), data);
      }
      toast('Product saved.', 'success');
      setEditing(null);
    } catch {
      toast('Could not save the product.', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function remove(p: Product) {
    if (!window.confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, 'products', p.id));
      void deletePhoto(p.imageUrl);
      toast('Product deleted.', 'success');
    } catch {
      toast('Could not delete the product.', 'error');
    }
  }

  return (
    <div className="space-y-6">
      {editing ? (
        <form onSubmit={save} className="surface max-w-3xl p-6">
          <h2 className="text-lg font-bold text-slate-900">{editing === 'new' ? 'Add product' : 'Edit product'}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Name" required>
              <Input value={form.name} onChange={(e) => set('name', e.target.value)} required maxLength={120} />
            </Field>
            <Field label="Category" required>
              <Input value={form.category} onChange={(e) => set('category', e.target.value)} required maxLength={60} list="categories" />
              <datalist id="categories">
                {[...new Set((products ?? []).map((p) => p.category))].map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="Size" hint="For example diameter and length.">
              <Input value={form.size} onChange={(e) => set('size', e.target.value)} maxLength={60} />
            </Field>
            <Field label="Sold per" required>
              <Select value={form.unit} onChange={(e) => set('unit', e.target.value)}>
                {['piece', 'metre', 'foot', 'bundle', 'coil', 'kg'].map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </Select>
            </Field>
            <Field label="Price per unit (₹, whole rupees)" required>
              <Input type="number" min={1} step={1} value={form.price} onChange={(e) => set('price', e.target.value)} required />
            </Field>
            <Field label="Minimum quantity" required>
              <Input type="number" min={1} max={100000} step={1} value={form.minQuantity} onChange={(e) => set('minQuantity', e.target.value)} required />
            </Field>
            <Field label="Description" className="sm:col-span-2">
              <Textarea value={form.description} onChange={(e) => set('description', e.target.value)} maxLength={2000} />
            </Field>
            <FileUpload
              kind="public"
              label="Photo"
              className="sm:col-span-2"
              value={form.imageUrl}
              onUploaded={(url) => set('imageUrl', url)}
              onClear={() => set('imageUrl', '')}
            />
            <label className="flex items-center gap-2.5 text-[14px] text-slate-700">
              <input type="checkbox" checked={form.inStock} onChange={(e) => set('inStock', e.target.checked)} /> In stock
            </label>
            <label className="flex items-center gap-2.5 text-[14px] text-slate-700">
              <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} /> Show on website
            </label>
          </div>
          <div className="mt-6 flex gap-3">
            <Button type="submit" loading={busy}>
              Save product
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <Button onClick={() => open()}>
          <Plus size={16} /> Add product
        </Button>
      )}

      {failed ? (
        <EmptyState title="Products could not be loaded" />
      ) : !products ? (
        <Skeleton className="h-40" />
      ) : products.length === 0 ? (
        <EmptyState icon={<Boxes size={22} />} title="No products yet" description="Add your first pipe to open the shop." />
      ) : (
        <ul className="space-y-3">
          {products.map((p) => (
            <li key={p.id} className="surface flex flex-wrap items-center gap-4 p-4">
              <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-brand-50">
                {p.imageUrl && <Image src={p.imageUrl} alt="" fill sizes="80px" className="object-cover" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-900">{p.name}</p>
                <p className="text-[13px] text-slate-500">
                  {p.category}
                  {p.size && ` · ${p.size}`} · {formatINR(p.price)} per {p.unit}
                </p>
              </div>
              {!p.inStock && <Badge tone="red">Out of stock</Badge>}
              <Badge tone={p.published ? 'green' : 'slate'}>{p.published ? 'On website' : 'Hidden'}</Badge>
              <Button variant="outline" size="sm" onClick={() => open(p)}>
                <Pencil size={14} /> Edit
              </Button>
              <Button variant="ghost" size="sm" onClick={() => remove(p)} aria-label={`Delete ${p.name}`}>
                <Trash2 size={15} />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
