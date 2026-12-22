import { getStoredSessionToken, isJwtTokenExpired } from '../../../lib/authSession';
import { auth } from '../../../lib/firebase';
import type { ContactFieldErrors, ContactFormValues, ContactSubmitResult } from '../types';

export class ContactApiError extends Error {
  status: number;
  code: string;
  fieldErrors?: ContactFieldErrors;

  constructor(
    message: string,
    status: number,
    code = 'CONTACT_SUBMIT_ERROR',
    fieldErrors?: ContactFieldErrors
  ) {
    super(message);
    this.name = 'ContactApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

async function getOptionalAuthToken(): Promise<string | null> {
  const stored = getStoredSessionToken();
  if (stored && !isJwtTokenExpired(stored)) {
    return stored;
  }
  try {
    if (auth?.currentUser) {
      return await auth.currentUser.getIdToken(false);
    }
  } catch {
    // Guest submission does not require auth
  }
  return null;
}

export async function submitContactForm(values: ContactFormValues): Promise<ContactSubmitResult> {
  const token = await getOptionalAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch('/api/contact', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }),
  });

  const body = (await res.json().catch(() => ({}))) as {
    success?: boolean;
    code?: string;
    message?: string;
    fieldErrors?: ContactFieldErrors;
    query?: { id?: string; createdAt?: number };
  };

  if (!res.ok || !body.success || !body.query?.id) {
    throw new ContactApiError(
      body.message || 'Unable to send your message right now. Please try again.',
      res.status,
      body.code || 'CONTACT_SUBMIT_ERROR',
      body.fieldErrors
    );
  }

  return {
    id: body.query.id,
    createdAt: body.query.createdAt ?? Date.now(),
    fullName: values.fullName.trim(),
    email: values.email.trim().toLowerCase(),
    message:
      body.message ||
      'Your message has been sent. Please expect a reply within 24 to 48 hours.',
  };
}
