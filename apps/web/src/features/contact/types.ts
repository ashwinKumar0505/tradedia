export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface ContactSubmitResult {
  id: string;
  createdAt: number;
  fullName: string;
  email: string;
  message: string;
}
