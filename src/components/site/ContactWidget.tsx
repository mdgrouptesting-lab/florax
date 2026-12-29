'use client';

import { useEffect, useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CalendarCheck, CheckCircle2, Send, X } from 'lucide-react';
import { db } from '@/lib/firebase';
import { ENQUIRY_EVENT } from '@/lib/enquiry';
import { fetchWhatsApp } from '@/lib/queries';
import { whatsappLink } from '@/lib/whatsapp';
import { Button, Field, Input, Select, Textarea } from '@/components/ui';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const AREAS = ['Home / building', 'Farm / irrigation', 'Factory / industrial', 'Government / infrastructure', 'Shop / resale', 'Other'];
const ASSISTANCE = ['Choosing the right pipe', 'Price or bulk quote', 'Site visit', 'Installation guidance', 'Dealership', 'Help with an order', 'Other'];
const MEETINGS = ['Phone call', 'WhatsApp', 'Video meeting', 'Visit to my site'];
const TIMES = ['Any time', 'Morning', 'Afternoon', 'Evening'];

const EMPTY = {
  name: '',
  phone: '',
  city: '',
  state: '',
  area: '',
  assistance: '',
  meeting: '',
  preferredDate: '',
  preferredTime: TIMES[0],
  message: '',
};

const whatsappButton =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#0b7a43] font-semibold text-white transition hover:bg-[#086236]';

/** Bottom-right buttons on every public page: book a consultation, or open WhatsApp. */
export function ContactWidget() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [whatsapp, setWhatsapp] = useState('');
  const [form, setForm] = useState(EMPTY);
  const [today, setToday] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    fetchWhatsApp().then(setWhatsapp).catch(() => undefined);
  }, []);

  useEffect(() => {
    const onEnquiry = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      if (message) setForm((f) => ({ ...f, assistance: ASSISTANCE[1], message }));
      open();
    };
    window.addEventListener(ENQUIRY_EVENT, onEnquiry);
    return () => window.removeEventListener(ENQUIRY_EVENT, onEnquiry);
  }, []);

  const bind = (k: keyof typeof EMPTY) => ({
    value: form[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value })),
  });

  function open() {
    setToday(new Date().toLocaleDateString('en-CA')); // yyyy-mm-dd in local time
    setSummary('');
    setError('');
    dialogRef.current?.showModal();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const clean = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()])) as typeof EMPTY;
      await addDoc(collection(db, 'bookings'), { ...clean, status: 'new', createdAt: serverTimestamp() });
      setSummary(
        [
          `Hello FlowRax, I am ${clean.name} from ${clean.city}, ${clean.state}.`,
          `I need help with: ${clean.assistance} (${clean.area}).`,
          `Preferred: ${clean.meeting}, ${clean.preferredDate}, ${clean.preferredTime}.`,
          clean.message,
        ]
          .filter(Boolean)
          .join('\n'),
      );
      setForm(EMPTY);
    } catch {
      setError('Could not send your request. Please check your details and try again.');
    } finally {
      setBusy(false);
    }
  }

  const options = (list: string[]) => [
    <option key="" value="">
      Select
    </option>,
    ...list.map((o) => <option key={o}>{o}</option>),
  ];

  return (
    <>
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={open}
          className="flex h-14 items-center gap-2 rounded-full border border-brand-200 bg-white px-5 text-[14px] font-bold text-brand-800 shadow-lift transition hover:bg-brand-50"
        >
          <CalendarCheck size={19} /> Book a consultation
        </button>
        {whatsapp && (
          <a
            href={whatsappLink(whatsapp, 'Hello FlowRax, I would like to know more about your pipes.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className={`${whatsappButton} h-14 w-14 shadow-lift`}
          >
            <WhatsAppIcon size={28} />
          </a>
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="fixed inset-auto bottom-0 right-0 m-0 max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-white text-slate-900 shadow-lift backdrop:bg-ink-950/50 sm:bottom-6 sm:right-6 sm:w-[460px] sm:rounded-3xl"
      >
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="booking-title" className="text-[22px] font-bold tracking-tight">
                Book a consultation
              </h2>
              <p className="mt-1 text-[14px] text-slate-600">Tell us what you need and our team will contact you.</p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialogRef.current?.close()}
              className="-mr-2 -mt-1 rounded-full p-2 text-slate-600 transition hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          {summary ? (
            <div role="status" className="py-8 text-center">
              <CheckCircle2 size={42} className="mx-auto text-brand-600" />
              <p className="mt-4 text-[18px] font-bold">Request received</p>
              <p className="mt-1.5 text-[14px] text-slate-600">We will contact you to confirm the time.</p>
              {whatsapp && (
                <a
                  href={whatsappLink(whatsapp, summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${whatsappButton} mt-6 h-12 px-6 text-[14px]`}
                >
                  <WhatsAppIcon /> Also send it on WhatsApp
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" required>
                <Input {...bind('name')} required maxLength={120} autoComplete="name" />
              </Field>
              <Field label="Phone number" required>
                <Input
                  {...bind('phone')}
                  type="tel"
                  required
                  pattern="[+0-9 \-]{10,16}"
                  title="Enter a valid phone number"
                  autoComplete="tel"
                />
              </Field>
              <Field label="City / district" required>
                <Input {...bind('city')} required maxLength={120} />
              </Field>
              <Field label="State" required>
                <Input {...bind('state')} required maxLength={120} />
              </Field>
              <Field label="Where will you use the pipes?" required className="sm:col-span-2">
                <Select {...bind('area')} required>
                  {options(AREAS)}
                </Select>
              </Field>
              <Field label="What help do you need?" required className="sm:col-span-2">
                <Select {...bind('assistance')} required>
                  {options(ASSISTANCE)}
                </Select>
              </Field>
              <Field label="How should we meet?" required className="sm:col-span-2">
                <Select {...bind('meeting')} required>
                  {options(MEETINGS)}
                </Select>
              </Field>
              <Field label="Preferred date" required>
                <Input {...bind('preferredDate')} type="date" required min={today} />
              </Field>
              <Field label="Preferred time" required>
                <Select {...bind('preferredTime')} required>
                  {TIMES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </Select>
              </Field>
              <Field label="Your requirement" className="sm:col-span-2">
                <Textarea {...bind('message')} maxLength={1000} className="min-h-20" placeholder="Pipe size, quantity, site details…" />
              </Field>
              {error && (
                <p role="alert" className="text-[14px] font-medium text-red-700 sm:col-span-2">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" loading={busy} className="sm:col-span-2">
                {!busy && <Send size={16} />} Send request
              </Button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
