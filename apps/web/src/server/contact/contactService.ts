import crypto from 'crypto';
import type { DurableStore } from '../storage/durableStore';
import type { DurableContactQuery } from '../storage/durableTypes';

export interface ContactSubmitInput {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactSubmitInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const CONTACT_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  emailMax: 180,
  subjectMin: 2,
  subjectMax: 200,
  messageMin: 5,
  messageMax: 4000,
} as const;

export function validateContactInput(
  raw: Record<string, unknown> | null | undefined
): { valid: true; data: ContactSubmitInput } | { valid: false; message: string; fieldErrors: ContactFieldErrors } {
  const fullName = typeof raw?.fullName === 'string' ? raw.fullName.trim() : '';
  const email = typeof raw?.email === 'string' ? raw.email.trim().toLowerCase() : '';
  const subject = typeof raw?.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw?.message === 'string' ? raw.message.trim() : '';

  const fieldErrors: ContactFieldErrors = {};

  if (fullName.length < CONTACT_LIMITS.fullNameMin) {
    fieldErrors.fullName = 'Please enter your full name.';
  } else if (fullName.length > CONTACT_LIMITS.fullNameMax) {
    fieldErrors.fullName = `Full name must be at most ${CONTACT_LIMITS.fullNameMax} characters.`;
  }

  if (!email) {
    fieldErrors.email = 'Please enter your email address.';
  } else if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (subject.length < CONTACT_LIMITS.subjectMin) {
    fieldErrors.subject = 'Please enter a short subject.';
  } else if (subject.length > CONTACT_LIMITS.subjectMax) {
    fieldErrors.subject = `Subject must be at most ${CONTACT_LIMITS.subjectMax} characters.`;
  }

  if (message.length < CONTACT_LIMITS.messageMin) {
    fieldErrors.message = 'Please enter a message (at least 5 characters).';
  } else if (message.length > CONTACT_LIMITS.messageMax) {
    fieldErrors.message = `Message must be at most ${CONTACT_LIMITS.messageMax} characters.`;
  }

  const firstError = Object.values(fieldErrors)[0];
  if (firstError) {
    return { valid: false, message: firstError, fieldErrors };
  }

  return { valid: true, data: { fullName, email, subject, message } };
}

export async function submitContactQuery(params: {
  input: ContactSubmitInput;
  userId?: string;
  store: DurableStore;
  now?: number;
}): Promise<DurableContactQuery> {
  const now = params.now ?? Date.now();
  const id = `qry_${now}_${crypto.randomBytes(4).toString('hex')}`;
  const record: DurableContactQuery = {
    id,
    fullName: params.input.fullName,
    email: params.input.email,
    subject: params.input.subject,
    message: params.input.message,
    status: 'new',
    ...(params.userId ? { userId: params.userId } : {}),
    createdAt: now,
    updatedAt: now,
  };

  await params.store.withLock('contact_queries', () => {
    const state = params.store.getState();
    if (!state.contactQueries) state.contactQueries = {};
    state.contactQueries[id] = record;
  });

  return record;
}
