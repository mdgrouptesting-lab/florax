import type { Metadata } from 'next';
import { Checkout } from '@/components/site/Checkout';

export const metadata: Metadata = { title: 'Checkout', robots: { index: false } };

export default async function CheckoutPage({ params }: { params: Promise<{ productId: string }> }) {
  const { productId } = await params;
  return <Checkout productId={productId} />;
}
