'use client';

import type { ComponentProps } from 'react';
import { Button } from '@/components/ui';
import { openEnquiry } from '@/lib/enquiry';

export function EnquiryButton({ message, ...props }: { message?: string } & Omit<ComponentProps<typeof Button>, 'onClick' | 'type'>) {
  return <Button {...props} type="button" onClick={() => openEnquiry(message)} />;
}
