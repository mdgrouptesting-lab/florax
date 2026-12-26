'use client';

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Send } from 'lucide-react';
import { db } from '@/lib/firebase';
import { useToast } from '@/components/providers/ToastProvider';
import { Button, Field, Input, Select, Textarea } from '@/components/ui';

const BUSINESS_TYPES = [
  'Hardware store',
  'Sanitary / plumbing store',
  'Building materials',
  'Agriculture / irrigation',
  'Contractor',
  'Distributor / wholesaler',
  'Other',
];

const EXPERIENCE = ['New business', 'Under 2 years', '2 to 5 years', '5 to 10 years', 'Over 10 years'];

const EMPTY = {
  name: '',
  businessName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  gstin: '',
  businessType: '',
  experience: '',
  message: '',
};

const legend = 'mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600';

export function DealerForm() {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const bind = (k: keyof typeof EMPTY) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const clean = Object.fromEntries(
        Object.entries(form).map(([k, v]) => [k, v.trim()]),
      ) as typeof EMPTY;
      await addDoc(collection(db, 'dealerApplications'), {
        ...clean,
        gstin: clean.gstin.toUpperCase(),
        handled: false,
        createdAt: serverTimestamp(),
      });
      setSent(true);
      setForm(EMPTY);
    } catch {
      toast('Could not submit right now. Please check your details and try again.', 'error');
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="surface p-10 text-center">
        <CheckCircle2 size={40} className="mx-auto text-emerald-600" />
        <h2 className="mt-4 font-display text-xl font-bold text-slate-900">Application received</h2>
        <p className="mt-2 text-[14px] text-slate-600">
          Thank you. Our team will review it and contact you.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="surface p-6 sm:p-9">
      <h2 className="font-display text-2xl font-bold text-slate-900">Dealer application</h2>
      <p className="mt-1.5 text-sm text-slate-500">Fields marked * are required.</p>

      <fieldset className="mt-8">
        <legend className={legend}>Your details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" required>
            <Input {...bind('name')} required maxLength={120} autoComplete="name" />
          </Field>
          <Field label="Phone Number" required>
            <Input
              {...bind('phone')}
              type="tel"
              required
              pattern="[+0-9 \-]{10,16}"
              title="Enter a valid phone number"
              autoComplete="tel"
            />
          </Field>
          <Field label="Email Address" required className="sm:col-span-2">
            <Input {...bind('email')} type="email" required maxLength={160} autoComplete="email" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-9">
        <legend className={legend}>Your business</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Business / Shop Name" required>
            <Input {...bind('businessName')} required maxLength={160} autoComplete="organization" />
          </Field>
          <Field label="Type of Business" required>
            <Select {...bind('businessType')} required>
              <option value="">Select a type</option>
              {BUSINESS_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          </Field>
          <Field label="Years in Business">
            <Select {...bind('experience')}>
              <option value="">Select</option>
              {EXPERIENCE.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          </Field>
          <Field label="GSTIN" hint="Leave blank if you are not registered.">
            <Input {...bind('gstin')} maxLength={15} className="uppercase" />
          </Field>
          <Field label="Business Address" required className="sm:col-span-2">
            <Textarea {...bind('address')} required maxLength={600} className="min-h-20" />
          </Field>
          <Field label="City / District" required>
            <Input {...bind('city')} required maxLength={120} />
          </Field>
          <Field label="State" required>
            <Input {...bind('state')} required maxLength={120} />
          </Field>
          <Field label="PIN Code">
            <Input {...bind('pincode')} inputMode="numeric" pattern="[0-9]{6}" title="6-digit PIN code" />
          </Field>
          <Field label="Message" className="sm:col-span-2">
            <Textarea
              {...bind('message')}
              maxLength={2000}
              placeholder="Products you are interested in, area you want to cover…"
            />
          </Field>
        </div>
      </fieldset>

      <Button type="submit" loading={busy} size="lg" className="mt-8 w-full sm:w-auto">
        {!busy && <Send size={16} />} Submit application
      </Button>
    </form>
  );
}
