import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import MagneticButton from './MagneticButton';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent'; message: string }
  | { state: 'unconfigured'; message: string }
  | { state: 'error'; message: string };

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = PROFILE.contact.formspreeEndpoint.trim();
    if (!endpoint) {
      setStatus({
        state: 'unconfigured',
        message:
          'No live form backend endpoint (VITE_FORMSPREE_ENDPOINT) is configured yet. Open your email client below to send directly to rahulroshan2306@gmail.com, or copy the formatted message.',
      });
      return;
    }

    setStatus({ state: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Email service returned HTTP ${response.status}.`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        state: 'sent',
        message: 'Your message was delivered successfully via the configured email service.',
      });
    } catch (err) {
      setStatus({
        state: 'error',
        message:
          err instanceof Error
            ? `Submission failed: ${err.message}`
            : 'Unable to send message right now. Please verify your email service configuration.',
      });
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard denied in restricted context
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 space-y-3"
        >
          <p className="text-xs font-semibold tracking-[0.22em] text-[#FF003C]">
            GET IN TOUCH
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Contact &amp; Collaboration
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
            Open to internships, data science collaborations, and web engineering projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Channels Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-5 rounded-3xl glass-panel p-6 sm:p-8"
          >
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Reach out directly via email, WhatsApp, or verified developer profiles.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Email */}
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="group interactive-card flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-[#FF003C]/65 hover:bg-[#FF003C]/10 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF003C]/35 bg-[#FF003C]/15 text-[#FF003C]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#A1A1AA]">
                      EMAIL
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      {PROFILE.contact.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#A1A1AA] group-hover:text-white shrink-0" />
              </a>

              {/* WhatsApp */}
              <a
                href={PROFILE.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-card flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-[#FF003C]/65 hover:bg-[#FF003C]/10 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF003C]/35 bg-[#FF003C]/15 text-[#FF003C]">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#A1A1AA]">
                      WHATSAPP
                    </p>
                    <p className="font-mono-tabular text-sm font-medium text-white truncate">
                      {PROFILE.contact.whatsapp}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#A1A1AA] group-hover:text-white shrink-0" />
              </a>

              {/* Verified GitHub */}
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-card flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-[#FF003C]/65 hover:bg-[#FF003C]/10 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF003C]/35 bg-[#FF003C]/15 text-[#FF003C]">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#A1A1AA]">
                      GITHUB
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      github.com/arahulroshan
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#A1A1AA] group-hover:text-white shrink-0" />
              </a>

              {/* Verified LinkedIn */}
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group interactive-card flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-[#FF003C]/65 hover:bg-[#FF003C]/10 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF003C]/35 bg-[#FF003C]/15 text-[#FF003C]">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-[#A1A1AA]">
                      LINKEDIN
                    </p>
                    <p className="text-sm font-medium text-white truncate">
                      linkedin.com/in/a-rahul-roshan23
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#A1A1AA] group-hover:text-white shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl glass-panel-red p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-[0.14em] text-white/85 mb-2"
                  >
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-[#070709] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-[#FF1744]'
                        : 'border-white/15 focus:border-[#FF003C]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF4D6D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-[0.14em] text-white/85 mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-[#070709] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-[#FF1744]'
                        : 'border-white/15 focus:border-[#FF003C]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF4D6D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-[0.14em] text-white/85 mb-2"
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Project inquiry or internship opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-[#070709] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors ${
                    errors.subject
                      ? 'border-[#FF1744]'
                      : 'border-white/15 focus:border-[#FF003C]'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF4D6D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-[0.14em] text-white/85 mb-2"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share details about your project or message..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-xl border bg-[#070709] px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors resize-y ${
                    errors.message
                      ? 'border-[#FF1744]'
                      : 'border-white/15 focus:border-[#FF003C]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF4D6D]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest Submission Feedback States */}
              {status.state === 'unconfigured' && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#FF003C]/45 bg-[#16070B]/90 p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 leading-relaxed">
                    <AlertCircle className="h-4 w-4 text-[#FF003C] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        Email Service Configuration Required
                      </p>
                      <p className="mt-1 text-[#D4D4D8]">{status.message}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF003C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#FF1744] transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-[#FF003C] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FF003C]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#FF003C]" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {status.state === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl border border-[#FF1744]/60 bg-[#FF1744]/10 p-4 text-xs sm:text-sm text-white"
                >
                  <AlertCircle className="h-4 w-4 text-[#FF1744] shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl border border-white/25 bg-white/[0.06] p-4 text-xs sm:text-sm text-white"
                >
                  <Check className="h-4 w-4 text-[#FF003C] shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="pt-1">
                <MagneticButton
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF003C] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.1em] text-white shadow-[0_0_24px_rgba(255,0,60,0.45)] hover:bg-[#FF1744] hover:shadow-[0_0_32px_rgba(255,23,68,0.68)] transition-all disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status.state === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
                  </span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
