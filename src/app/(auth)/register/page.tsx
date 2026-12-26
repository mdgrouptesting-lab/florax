'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { UserPlus } from 'lucide-react';
import { useAuth } from '@/components/providers/AuthProvider';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, Field, Input, PageLoader } from '@/components/ui';
import { authErrorMessage, safeNext } from '@/lib/auth-errors';

function RegisterForm() {
  const { signUp } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' });

  const bind = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await signUp({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      router.push(safeNext(params.get('next')) ?? '/dashboard');
    } catch (err) {
      toast(authErrorMessage(err), 'error');
      setBusy(false);
    }
  }

  return (
    <>
      <h1 className="text-2xl font-extrabold text-slate-900">Create your account</h1>
      <p className="mt-2 text-[14px] text-slate-500">You need one to place and follow orders.</p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <Field label="Full Name" required>
          <Input {...bind('name')} required maxLength={120} autoComplete="name" />
        </Field>
        <Field label="Phone Number" required>
          <Input {...bind('phone')} type="tel" required pattern="[+0-9 \-]{10,16}" title="Enter a valid phone number" autoComplete="tel" />
        </Field>
        <Field label="Email Address" required>
          <Input {...bind('email')} type="email" required autoComplete="email" />
        </Field>
        <Field label="Password" required hint="At least 6 characters.">
          <Input {...bind('password')} type="password" required minLength={6} autoComplete="new-password" />
        </Field>
        <Button type="submit" loading={busy} size="lg" className="w-full">
          {!busy && <UserPlus size={16} />} Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-[13.5px] text-slate-500">
        Already registered?{' '}
        <Link href="/login" className="font-semibold text-brand-600 hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RegisterForm />
    </Suspense>
  );
}
