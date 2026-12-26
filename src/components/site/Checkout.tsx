'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AlertCircle, Copy, QrCode, ShieldCheck, Smartphone } from 'lucide-react';
import { db } from '@/lib/firebase';
import { DEFAULT_PAYMENT_SETTINGS, fetchPaymentSettings, fetchProduct } from '@/lib/queries';
import type { PaymentSettings, Product } from '@/lib/types';
import { useAuth } from '@/components/providers/AuthProvider';
import { useToast } from '@/components/providers/ToastProvider';
import { PageHero } from '@/components/site/PageHero';
import { Button, EmptyState, Field, Input, LinkButton, PageLoader, Section, Textarea } from '@/components/ui';
import { FileUpload } from '@/components/ui/FileUpload';
import { formatINR } from '@/lib/utils';

function Step({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand-600 font-display text-sm font-bold text-white">
        {n}
      </span>
      <h2 className="font-display text-lg font-bold text-slate-900">{title}</h2>
    </div>
  );
}

export function Checkout({ productId }: { productId: string }) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const toast = useToast();

  const [product, setProduct] = useState<Product | null | undefined>(undefined);
  const [settings, setSettings] = useState<PaymentSettings>(DEFAULT_PAYMENT_SETTINGS);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [qtyText, setQtyText] = useState('1');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', address: '', gstin: '', utr: '', note: '' });

  useEffect(() => {
    Promise.all([fetchProduct(productId), fetchPaymentSettings()])
      .then(([p, s]) => {
        setProduct(p);
        setSettings(s);
        if (p) setQtyText(String(p.minQuantity));
      })
      .catch(() => setFailed(true));
  }, [productId]);

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(`/checkout/${productId}`)}`);
    }
  }, [loading, user, productId, router]);

  useEffect(() => {
    if (!profile) return;
    setForm((f) => ({ ...f, name: f.name || profile.name, phone: f.phone || profile.phone || '' }));
  }, [profile]);

  if (failed || product === null || product?.inStock === false) {
    return (
      <Section>
        <div className="container max-w-xl">
          <EmptyState
            icon={<AlertCircle size={22} />}
            title={
              failed
                ? 'Checkout could not be loaded'
                : product
                  ? 'This product is out of stock'
                  : 'Product not found'
            }
            description={failed ? 'Please check your connection and refresh.' : undefined}
            action={<LinkButton href="/products">See all products</LinkButton>}
          />
        </div>
      </Section>
    );
  }
  if (loading || !product || !user) return <PageLoader label="Preparing checkout…" />;

  const quantity = /^\d+$/.test(qtyText) ? Number(qtyText) : 0;
  const validQty = quantity >= product.minQuantity && quantity <= 100000;
  const amount = validQty ? product.price * quantity : 0;
  const canPay = Boolean(settings.upiId || settings.qrImageUrl || settings.accountNumber);
  const upiLink =
    settings.upiId && amount
      ? `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(settings.accountName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(product.name.slice(0, 40))}`
      : '';

  const bind = (k: keyof typeof form) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !product) return;
    if (!validQty) return toast(`Minimum quantity is ${product.minQuantity}.`, 'error');
    if (!screenshotUrl) return toast('Please upload the payment screenshot.', 'error');

    setBusy(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        userEmail: user.email ?? '',
        productId: product.id,
        productName: product.name,
        unit: product.unit,
        unitPrice: product.price,
        quantity,
        amount,
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        gstin: form.gstin.trim().toUpperCase(),
        utr: form.utr.trim().toUpperCase(),
        screenshotUrl,
        note: form.note.trim(),
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      toast('Order placed. We will verify your payment and confirm it.', 'success');
      router.push('/dashboard');
    } catch {
      toast('Could not place the order. Refresh the page in case the price or stock changed.', 'error');
      setBusy(false);
    }
  }

  return (
    <>
      <PageHero
        title="Complete your purchase"
        subtitle="Choose the quantity, pay by UPI or bank transfer, then send us the payment reference."
        crumbs={[{ label: 'Products', href: '/products' }, { label: product.name }]}
      />
      <Section>
        <form onSubmit={submit} className="container grid items-start gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <section className="surface p-6 sm:p-7">
              <Step n={1} title="Quantity and delivery" />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field
                  label={`Quantity (${product.unit})`}
                  required
                  error={validQty ? undefined : `Enter a whole number, minimum ${product.minQuantity}.`}
                >
                  <Input
                    type="number"
                    min={product.minQuantity}
                    max={100000}
                    step={1}
                    value={qtyText}
                    onChange={(e) => setQtyText(e.target.value)}
                    required
                  />
                </Field>
                <Field label="Contact Name" required>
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
                <Field label="GSTIN (optional)">
                  <Input {...bind('gstin')} maxLength={15} className="uppercase" />
                </Field>
                <Field label="Delivery Address" required className="sm:col-span-2">
                  <Textarea
                    {...bind('address')}
                    required
                    minLength={5}
                    maxLength={600}
                    className="min-h-20"
                    placeholder="Full address with PIN code"
                    autoComplete="street-address"
                  />
                </Field>
              </div>
            </section>

            {canPay ? (
              <>
                <section className="surface p-6 sm:p-7">
                  <Step n={2} title={`Pay ${formatINR(amount)}`} />
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-600">{settings.instructions}</p>
                  <div className="mt-6 grid gap-6 sm:grid-cols-[200px_1fr]">
                    <div className="rounded-2xl border border-slate-200 bg-white p-3">
                      <div className="relative grid aspect-square place-items-center overflow-hidden rounded-xl bg-slate-50">
                        {settings.qrImageUrl ? (
                          <Image src={settings.qrImageUrl} alt="UPI payment QR code" fill sizes="200px" className="object-contain" />
                        ) : (
                          <QrCode size={30} className="text-slate-400" />
                        )}
                      </div>
                    </div>
                    <dl className="space-y-3 text-[14px]">
                      {[
                        ['UPI ID', settings.upiId],
                        ['Payee', settings.accountName],
                        ['Bank', settings.bankName],
                        ['Account number', settings.accountNumber],
                        ['IFSC', settings.ifsc],
                      ]
                        .filter(([, v]) => v)
                        .map(([k, v]) => (
                          <div
                            key={k}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-2.5"
                          >
                            <div className="min-w-0">
                              <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{k}</dt>
                              <dd className="truncate font-semibold text-slate-900">{v}</dd>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                navigator.clipboard
                                  ?.writeText(v)
                                  .then(() => toast('Copied.', 'success'))
                                  .catch(() => undefined)
                              }
                              aria-label={`Copy ${k}`}
                              className="shrink-0 rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-brand-600"
                            >
                              <Copy size={15} />
                            </button>
                          </div>
                        ))}
                      {upiLink && (
                        <a
                          href={upiLink}
                          className="flex items-center justify-center gap-2 rounded-xl bg-ink-900 px-4 py-3 text-[13.5px] font-semibold text-white sm:hidden"
                        >
                          <Smartphone size={16} /> Open UPI app
                        </a>
                      )}
                    </dl>
                  </div>
                </section>

                <section className="surface p-6 sm:p-7">
                  <Step n={3} title="Send your payment proof" />
                  <div className="mt-6 space-y-5">
                    <Field label="UTR / Transaction Reference" required hint="Shown in your payment app after the payment succeeds.">
                      <Input
                        {...bind('utr')}
                        required
                        minLength={6}
                        maxLength={40}
                        className="font-mono uppercase tracking-wide"
                      />
                    </Field>
                    <FileUpload
                      kind="payment-proof"
                      accept="image/*"
                      label="Payment screenshot *"
                      hint="PNG or JPG, max 10 MB"
                      maxMb={10}
                      value={screenshotUrl}
                      onUploaded={(r) => setScreenshotUrl(r.url)}
                      onClear={() => setScreenshotUrl('')}
                    />
                    <Field label="Note (optional)">
                      <Textarea {...bind('note')} maxLength={1000} className="min-h-20" />
                    </Field>
                  </div>
                  <Button type="submit" loading={busy} size="lg" className="mt-6 w-full">
                    Place order
                  </Button>
                  <p className="mt-3 flex items-start gap-2 text-[12.5px] leading-relaxed text-slate-500">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-brand-600" />
                    We never ask for your UPI PIN, OTP or card details.
                  </p>
                </section>
              </>
            ) : (
              <EmptyState
                icon={<QrCode size={22} />}
                title="Online payment is not open yet"
                description="Please do not send any money. Our payment details will appear here once they are set up."
              />
            )}
          </div>

          <aside className="surface p-6 lg:sticky lg:top-24">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Order summary</h3>
            <p className="mt-4 font-semibold text-slate-900">{product.name}</p>
            <p className="text-[13px] text-slate-500">
              {product.category}
              {product.size && ` · ${product.size}`}
            </p>
            <dl className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-[14px] text-slate-600">
              <div className="flex justify-between">
                <dt>Price per {product.unit}</dt>
                <dd>{formatINR(product.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Quantity</dt>
                <dd>{validQty ? quantity : '—'}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-slate-900">
                <dt className="font-semibold">Total</dt>
                <dd className="font-display text-lg font-extrabold">{formatINR(amount)}</dd>
              </div>
            </dl>
          </aside>
        </form>
      </Section>
    </>
  );
}
