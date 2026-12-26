/** Turns a Firebase Auth error into something a customer can act on. */
export function authErrorMessage(err: unknown): string {
  const code = (err as { code?: string })?.code ?? '';
  if (/invalid-credential|wrong-password|user-not-found/.test(code)) return 'Incorrect email or password.';
  if (code.includes('email-already-in-use')) return 'An account already exists for that email. Please log in.';
  if (code.includes('weak-password')) return 'Please choose a stronger password (at least 6 characters).';
  if (code.includes('too-many-requests')) return 'Too many attempts. Please wait a few minutes and try again.';
  if (code.includes('invalid-email')) return 'That email address does not look valid.';
  if (code.includes('network')) return 'Network problem. Check your connection and try again.';
  if (/configuration-not-found|operation-not-allowed/.test(code)) return 'Sign-in is not switched on yet. Please try again later.';
  return 'Something went wrong. Please try again.';
}

/** Only follow ?next= to a page on this site. */
export function safeNext(next: string | null): string | null {
  return next && /^\/(?![/\\])/.test(next) ? next : null;
}
