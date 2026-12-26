import { Badge } from '@/components/ui';
import type { OrderStatus } from '@/lib/types';

const META = {
  pending: { tone: 'amber', label: 'Payment being verified' },
  approved: { tone: 'brand', label: 'Confirmed' },
  rejected: { tone: 'red', label: 'Payment rejected' },
  dispatched: { tone: 'brand', label: 'Dispatched' },
  delivered: { tone: 'green', label: 'Delivered' },
} as const;

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Badge tone={META[status].tone}>{META[status].label}</Badge>;
}
