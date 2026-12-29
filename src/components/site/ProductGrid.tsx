'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { Search, ShoppingCart } from 'lucide-react';
import { watchPublishedProducts } from '@/lib/queries';
import type { Product } from '@/lib/types';
import { Badge, EmptyState, Input, LinkButton, Select } from '@/components/ui';
import { formatINR } from '@/lib/utils';

/** Products with a price that an admin has published. Shows nothing until there is one. */
export function ProductGrid({ limit, title, className }: { limit?: number; title: string; className?: string }) {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => watchPublishedProducts(setProducts, () => setProducts([])), []);

  const categories = useMemo(
    () => [...new Set((products ?? []).map((p) => p.category))].sort(),
    [products],
  );

  if (!products?.length) return null;

  const needle = q.trim().toLowerCase();
  const visible = products
    .filter((p) => !category || p.category === category)
    .filter((p) => !needle || `${p.name} ${p.size} ${p.category}`.toLowerCase().includes(needle))
    .slice(0, limit);

  return (
    <section className={className}>
      <h2 className="mb-7 text-[28px] font-bold tracking-tight text-slate-900 sm:text-[36px]">{title}</h2>
      {!limit && (
        <div className="surface mb-8 flex flex-col gap-3 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or size…"
              aria-label="Search products"
              className="pl-10"
            />
          </div>
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
            className="sm:w-56"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </div>
      )}

      {visible.length === 0 ? (
        <EmptyState icon={<Search size={22} />} title="No products match your search" />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <article
              key={p.id}
              className="surface flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] bg-slate-100">
                {p.imageUrl ? (
                  <Image
                    src={p.imageUrl}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <Image src="/brand/pipes-plumbing.webp" alt="" fill sizes="33vw" className="object-contain object-bottom pt-5" />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-2">
                  <Badge>{p.category}</Badge>
                  {p.size && <Badge tone="slate">{p.size}</Badge>}
                  {!p.inStock && <Badge tone="red">Out of stock</Badge>}
                </div>
                <h3 className="mt-3 font-display text-[17px] font-bold text-slate-900">{p.name}</h3>
                <p className="mt-1.5 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-slate-600">
                  {p.description}
                </p>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <p className="font-display text-xl font-extrabold text-slate-900">
                    {formatINR(p.price)}
                    <span className="block font-sans text-[12px] font-medium text-slate-500">
                      per {p.unit} · min {p.minQuantity}
                    </span>
                  </p>
                  {p.inStock && (
                    <LinkButton href={`/checkout/${p.id}`}>
                      <ShoppingCart size={15} /> Buy
                    </LinkButton>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
