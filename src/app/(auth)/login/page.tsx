'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, Field, Input, PageLoader } from '@/components/ui';
import { authErrorMessage, safeNext } from '@/lib/auth-errors';

function LoginForm() {
  const { signIn, resetPassword } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const next = safeNext(params.get('next'));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await signIn(email.trim(), password);
      // /dashboard forwards admins to /admin.
      router.push(next ?? '/dashboard');
    } catch (err) {
      toast(authErrorMessage(err), 'error');
      setBusy(false);
    }
  }

  async function onForgot() {
    if (!email.trim()) return toast('Enter your email address first.', 'info');
    try {
      await resetPassword(email.trim());
      toast('If that account exists, a reset link is on its way.', 'success');
    } catch (err) {
      toast(authErrorMessage(err), 'error');
    }
  }

  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">Log in to your account</h1>
      <p className="mt-2 text-[14px] text-slate-500">Order pipes and follow your orders.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <Field label="Email Address" required>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
        </Field>
        <Field label="Password" required>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </Field>
        <div className="flex justify-end">
          <button type="button" onClick={onForgot} className="text-[13px] font-semibold text-brand-600 hover:underline">
            Forgot password?
          </button>
        </div>
        <Button type="submit" loading={busy} size="lg" className="w-full">
          {!busy && <LogIn size={16} />} Log in
        </Button>
      </form>
      <p className="mt-6 text-center text-[13.5px] text-slate-500">
        No account yet?{' '}
        <Link
          href={next ? `/register?next=${encodeURIComponent(next)}` : '/register'}
          className="font-semibold text-brand-600 hover:underline"
        >
          Create one
        </Link>
      </p>
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <LoginForm />
    </Suspense>
  );
}
