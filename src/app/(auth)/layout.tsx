import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Logo } from '@/components/site/Logo';
import { ContourField } from '@/components/site/ContourField';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Logo />
          <ThemeToggle className="ml-auto mr-3 text-slate-600 hover:bg-slate-100" />
          <Link href="/" className="flex items-center gap-1.5 text-[13px] font-medium text-slate-500 transition hover:text-brand-600">
            <ArrowLeft size={14} /> Back to site
          </Link>
        </div>
        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0">
          <ContourField />
        </div>
        <div className="relative flex h-full flex-col justify-center px-14">
          <div className="w-full max-w-lg">
            <Image src="/brand/hero.webp" width={1860} height={1462} alt="FlowRax water tank, PVC pipes, fittings and solvent cement" sizes="(max-width: 1024px) 100vw, 600px" className="w-full" />
          </div>
          <h2 className="mt-6 max-w-md text-4xl font-extrabold tracking-[-0.03em] text-slate-900">Order pipes, track every step.</h2>
        </div>
      </div>
    </div>
  );
}
