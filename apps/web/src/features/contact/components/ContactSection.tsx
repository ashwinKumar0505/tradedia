import React, { useEffect, useState } from 'react';
import { auth } from '../../../lib/firebase';
import { ContactApiError, submitContactForm } from '../services/contactApi';
import type { ContactFieldErrors, ContactFormValues, ContactSubmitResult } from '../types';
import { ContactFormCard } from './ContactFormCard';
import { ContactInfoSidebar } from './ContactInfoSidebar';
import { ContactSuccessCard } from './ContactSuccessCard';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY_FORM: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function validateClientForm(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 2) {
    errors.subject = 'Please enter a short subject.';
  }
  if (values.message.trim().length < 5) {
    errors.message = 'Please enter a message (at least 5 characters).';
  }
  return errors;
}

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<ContactSubmitResult | null>(null);

  useEffect(() => {
    const current = auth?.currentUser;
    if (!current) return;
    setValues((prev) => ({
      ...prev,
      fullName: prev.fullName || current.displayName || '',
      email: prev.email || current.email || '',
    }));
  }, []);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateClientForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError(null);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});
    try {
      const result = await submitContactForm(values);
      setSubmission(result);
    } catch (err) {
      if (err instanceof ContactApiError && err.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setFieldErrors(err.fieldErrors);
      } else {
        setSubmitError(
          err instanceof Error
            ? err.message
            : 'Unable to send your message right now. Please try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendAnother = () => {
    const current = auth?.currentUser;
    setSubmission(null);
    setFieldErrors({});
    setSubmitError(null);
    setValues({
      fullName: current?.displayName || '',
      email: current?.email || '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-6 items-start">
      {submission ? (
        <ContactSuccessCard submission={submission} onSendAnother={handleSendAnother} />
      ) : (
        <ContactFormCard
          values={values}
          fieldErrors={fieldErrors}
          submitError={submitError}
          submitting={submitting}
          onChange={handleFieldChange}
          onSubmit={(e) => void handleSubmit(e)}
        />
      )}
      <ContactInfoSidebar />
    </div>
  );
};
