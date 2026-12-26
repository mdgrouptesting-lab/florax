'use client';

import Image from 'next/image';
import { useState } from 'react';
import { fetchProof } from '@/lib/upload';
import { useToast } from '@/components/providers/ToastProvider';

/** Loads the private payment screenshot only when an admin asks to see it. */
export function PaymentProof({ id }: { id: string }) {
  const toast = useToast();
  const [src, setSrc] = useState('');
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (src) return setSrc('');
    setBusy(true);
    try {
      const data = await fetchProof(id);
      if (data) setSrc(data);
      else toast('This screenshot no longer exists.', 'error');
    } catch {
      toast('Could not load the screenshot.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={toggle} disabled={busy} className="font-semibold text-brand-700 hover:underline">
        {busy ? 'Loading…' : src ? 'Hide screenshot' : 'Show screenshot'}
      </button>
      {src && (
        <Image src={src} alt="Payment screenshot" width={600} height={900} className="mt-3 h-auto w-full max-w-xs rounded-xl border border-slate-200" />
      )}
    </>
  );
}
