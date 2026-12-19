import { useState } from 'react';
import type { FormEvent, RefObject } from 'react';
import { AlertCircle, ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

const TOPICS = ['Project inquiry', 'Advisory & review', 'Writing / speaking', 'General hello'];

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmissionReceipt {
  id: string;
  submittedAt: string;
  name: string;
}

interface ContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  topic: TOPICS[0],
  message: '',
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please include a short note (at least 10 characters).';
  }
  return errors;
}

export function ContactSection({ nameInputRef }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          topic: form.topic,
          message: form.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
        id?: string;
        submittedAt?: string;
      } | null;

      if (!response.ok) {
        throw new Error(data?.error || 'Could not send your message right now.');
      }

      setReceipt({
        id: data?.id || 'MSG-LOCAL',
        submittedAt: data?.submittedAt || new Date().toISOString(),
        name: form.name.trim(),
      });
      setForm(INITIAL_FORM);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to send message. Please try again or email directly.';
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#232329] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct contact info */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f4f5] md:text-4xl">
                Get in touch
              </h2>
              <p className="max-w-md text-sm leading-[1.7] text-[#a8a8b3] md:text-[15px]">
                Have a product idea, engineering role, or essay you want to discuss? Send a note below or reach out directly.
              </p>
              <p className="text-xs text-[#8e8e9a]">{PROFILE.responseTime}</p>
            </div>

            <div className="space-y-8 border-t border-[#232329] pt-8">
              <div className="space-y-2">
                <p className="text-xs text-[#8e8e9a]">Direct email</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-display text-lg font-medium text-[#f4f4f5] transition-colors hover:text-[#e5a93b]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#232329] px-2.5 text-xs text-[#a8a8b3] transition-colors hover:border-[#32323b] hover:text-[#f4f4f5] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#e5a93b]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-[#8e8e9a]">Elsewhere</p>
                <ul className="space-y-2">
                  {PROFILE.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-[#d4d4d8] transition-colors hover:text-[#e5a93b]"
                      >
                        <span>{social.label}</span>
                        <span className="text-[#8e8e9a]">· {social.handle}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#8e8e9a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5a93b]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#232329] bg-[#111114] p-6 md:p-9">
              {receipt ? (
                <div className="flex flex-col items-start gap-5 py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#e5a93b]/40 bg-[#e5a93b]/10 text-[#e5a93b]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-[#f4f4f5]">
                      Message received
                    </h3>
                    <p className="max-w-md text-sm leading-relaxed text-[#a8a8b3]">
                      Thank you, {receipt.name}. Your note has been logged and I will respond to your email shortly.
                    </p>
                    <p className="font-mono tabular-nums text-xs text-[#8e8e9a]">
                      Reference {receipt.id}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-10 items-center rounded-md border border-[#32323b] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#e5a93b] hover:text-[#e5a93b] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#d4d4d8]">
                        Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, name: event.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="h-11 w-full rounded-md border border-[#232329] bg-[#09090b] px-3.5 text-sm text-[#f4f4f5] placeholder:text-[#71717a] transition-colors focus:border-[#e5a93b] focus:outline-none"
                      />
                      {errors.name ? (
                        <p id="contact-name-error" className="flex items-center gap-1.5 text-xs text-[#fca5a5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#d4d4d8]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) => {
                          setForm((prev) => ({ ...prev, email: event.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="h-11 w-full rounded-md border border-[#232329] bg-[#09090b] px-3.5 text-sm text-[#f4f4f5] placeholder:text-[#71717a] transition-colors focus:border-[#e5a93b] focus:outline-none"
                      />
                      {errors.email ? (
                        <p id="contact-email-error" className="flex items-center gap-1.5 text-xs text-[#fca5a5]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-topic" className="block text-xs font-medium text-[#d4d4d8]">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={form.topic}
                      onChange={(event) => setForm((prev) => ({ ...prev, topic: event.target.value }))}
                      className="h-11 w-full rounded-md border border-[#232329] bg-[#09090b] px-3.5 text-sm text-[#f4f4f5] transition-colors focus:border-[#e5a93b] focus:outline-none"
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic} className="bg-[#09090b] text-[#f4f4f5]">
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#d4d4d8]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, message: event.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me a little about your project, timeline, or question..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="w-full resize-y rounded-md border border-[#232329] bg-[#09090b] px-3.5 py-3 text-sm leading-relaxed text-[#f4f4f5] placeholder:text-[#71717a] transition-colors focus:border-[#e5a93b] focus:outline-none"
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="flex items-center gap-1.5 text-xs text-[#fca5a5]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  {serverError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-md border border-[#7f1d1d] bg-[#450a0a]/40 px-4 py-3 text-xs text-[#fecaca]"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#f4f4f5] px-6 py-2.5 text-sm font-semibold text-[#09090b] transition-colors duration-150 hover:bg-[#e5a93b] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {submitting ? 'Sending...' : 'Send message'}
                    </button>
                    <p className="text-xs text-[#8e8e9a]">
                      No spam, no newsletters—just a direct reply.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
