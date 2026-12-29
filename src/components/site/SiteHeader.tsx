'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, LayoutDashboard, Menu, X } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { nav } from '@/content/site';
import { cn } from '@/lib/utils';
import { Logo } from './Logo';

/** Floating pill header: logo, links, account and shop button. */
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
    ? { label: isAdmin ? 'Admin' : 'My orders', href: isAdmin ? '/admin' : '/dashboard' }
    : { label: 'Sign in', href: '/login' };

  return (
    <header
      className="sticky top-0 z-50 h-[88px] px-3 pt-3 sm:px-6"
    >
      <div
        className={cn(
          'mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 rounded-full bg-brand-700 pl-2 pr-3 transition-shadow',
          scrolled ? 'shadow-[0_14px_40px_-16px_rgba(22,50,14,.55)]' : 'shadow-sm',
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                'whitespace-nowrap rounded-full px-2.5 py-2 text-[14.5px] font-medium transition xl:px-3.5',
                isActive(l.href)
                  ? 'bg-white text-brand-800'
                  : 'text-white hover:bg-white/15',
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle className="text-white hover:bg-white/15" />
          <Link
            href={account.href}
            className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-white transition hover:bg-white/15"
          >
            {user && <LayoutDashboard size={16} />}
            {account.label}
          </Link>
          <Link
            href="/products"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-5 text-[14px] font-semibold text-brand-800 transition hover:bg-brand-100"
          >
            Our products <ArrowRight size={15} />
          </Link>
        </div>

        <ThemeToggle className="-mr-4 ml-auto text-white hover:bg-white/15 lg:hidden" />
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-brand-800 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="mt-2 max-h-[calc(100vh-100px)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-4 shadow-soft lg:hidden">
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
              Our products
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
