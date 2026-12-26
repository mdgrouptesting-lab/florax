'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { nav } from '@/content/site';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';

/** Sticky glass header: logo, links with an active pill, shop button on the right. */
export function SiteHeader() {
  const pathname = usePathname();
  const { user, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const account = user
    ? { label: isAdmin ? 'Admin' : 'My Orders', href: isAdmin ? '/admin' : '/dashboard' }
    : { label: 'Sign In', href: '/login' };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b bg-white/85 backdrop-blur-xl transition-shadow',
        scrolled ? 'border-slate-200 shadow-[0_6px_24px_-12px_rgba(11,18,32,.18)]' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'rounded-lg px-3 py-2 text-[14px] font-medium transition',
                isActive(l.href)
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={account.href}
            className="inline-flex h-10 items-center gap-2 rounded-xl px-4 text-[14px] font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            {user && <LayoutDashboard size={16} />}
            {account.label}
          </Link>
          <Link
            href="/products"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-600 px-4 text-[14px] font-semibold text-white shadow-lift transition hover:bg-brand-700"
          >
            Shop Pipes <ArrowRight size={15} />
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-6 pt-3 lg:hidden">
          <nav className="grid gap-1">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'rounded-xl px-4 py-3 text-[15px] font-medium',
                  isActive(l.href) ? 'bg-brand-50 text-brand-700' : 'text-slate-700',
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href={account.href}
              className="rounded-xl border border-slate-300 py-3 text-center text-[14px] font-semibold text-slate-800"
            >
              {account.label}
            </Link>
            <Link
              href="/products"
              className="rounded-xl bg-brand-600 py-3 text-center text-[14px] font-semibold text-white"
            >
              Shop Pipes
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
