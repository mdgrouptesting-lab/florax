'use client';

import { useEffect, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Save } from 'lucide-react';
import { db } from '@/lib/firebase';
import { fetchPaymentSettings } from '@/lib/queries';
import type { PaymentSettings } from '@/lib/types';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, EmptyState, Field, Input, PageLoader, Textarea } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';

export default function AdminSettingsPage() {
  const toast = useToast();
  const [settings, setSettings] = useState<PaymentSettings | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchPaymentSettings().then(setSettings).catch(() => setFailed(true));
  }, []);

  if (failed) return <EmptyState title="Settings could not be loaded" description="Please refresh the page." />;
  if (!settings) return <PageLoader label="Loading payment settings…" />;

  const bind = (k: keyof PaymentSettings) => ({
    value: settings[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setSettings({ ...settings, [k]: e.target.value }),
  });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await setDoc(doc(db, 'settings', 'payment'), { ...settings, updatedAt: serverTimestamp() }, { merge: true });
      toast('Payment settings saved. Checkout shows them now.', 'success');
    } catch {
      toast('Could not save the payment settings.', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="surface max-w-3xl p-6">
      <p className="text-[13.5px] text-slate-600">
        Customers see these details at checkout. Checkout stays closed until a UPI ID, QR code or bank account is saved.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="UPI ID">
          <Input {...bind('upiId')} />
        </Field>
        <Field label="Payee / Account Name" required>
          <Input {...bind('accountName')} required />
        </Field>
        <Field label="Bank Name">
          <Input {...bind('bankName')} />
        </Field>
        <Field label="Account Number">
          <Input {...bind('accountNumber')} />
        </Field>
        <Field label="IFSC">
          <Input {...bind('ifsc')} className="uppercase" />
        </Field>
        <Field label="Instructions" className="sm:col-span-2">
          <Textarea {...bind('instructions')} />
        </Field>
        <FileUpload
          kind="payment-qr"
          accept="image/*"
          label="UPI QR code"
          maxMb={5}
          className="sm:col-span-2"
          value={settings.qrImageUrl}
          onUploaded={(r) => setSettings((s) => s && { ...s, qrImageUrl: r.url })}
          onClear={() => setSettings({ ...settings, qrImageUrl: '' })}
        />
      </div>
      <Button type="submit" loading={busy} className="mt-6">
        {!busy && <Save size={16} />} Save settings
      </Button>
    </form>
  );
}
