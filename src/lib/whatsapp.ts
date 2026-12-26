/** Digits only, with 91 added to a 10-digit Indian number. '' when it is not a phone number. */
export function whatsappNumber(input: string): string {
  const digits = input.replace(/\D/g, '').replace(/^0+/, '');
  if (digits.length === 10) return `91${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? digits : '';
}

export function whatsappLink(number: string, message?: string): string {
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
