import React, { useState } from 'react';
import {
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Handshake,
  Mail,
  Send,
  Trophy,
} from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/siteConfig';
import type { ContactInquiryPayload } from '../types/content';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<ContactInquiryPayload>({
    name: '',
    email: '',
    organization: '',
    inquiryType: siteConfig.contact.inquiryTypes[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitted-api' | 'submitted-mailto' | 'error'
  >('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please include a brief summary of your inquiry (15+ characters).';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.businessEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API restricted
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();

    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitState('submitted-api');
        setForm({
          name: '',
          email: '',
          organization: '',
          inquiryType: siteConfig.contact.inquiryTypes[0],
          message: '',
        });
      } catch {
        setSubmitState('error');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Open formatted mailto draft when no backend endpoint is configured
    const subject = encodeURIComponent(
      `[TN29LIVE ${form.inquiryType}] Inquiry from ${form.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOrganization / Channel: ${
        form.organization || 'N/A'
      }\nInquiry Type: ${form.inquiryType}\n\nMessage:\n${form.message}`,
    );
    window.location.href = `mailto:${siteConfig.contact.businessEmail}?subject=${subject}&body=${body}`;
    setSubmitState('submitted-mailto');
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={siteConfig.contact.eyebrow}
              title={siteConfig.contact.heading}
              description={siteConfig.contact.description}
            />

            <div className="gsap-stagger-group mt-8 space-y-4">
              <div className="gsap-stagger-item glass-panel flex items-start gap-4 rounded-2xl p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/30">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-white">
                    Business Enquiries
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Sponsored segments, dedicated game showcases, and hardware or peripheral reviews.
                  </p>
                </div>
              </div>

              <div className="gsap-stagger-item glass-panel flex items-start gap-4 rounded-2xl p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/30">
                  <Handshake className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-white">
                    Creator Collaborations
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Co-op campaign runs, multiplayer horror nights, and cross-channel gaming events.
                  </p>
                </div>
              </div>

              <div className="gsap-stagger-item glass-panel flex items-start gap-4 rounded-2xl p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-fuchsia-500/15 text-fuchsia-400 border border-fuchsia-500/30">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-white">
                    Gaming Partnerships
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Publisher early-access previews, tournament broadcasts, and streaming tool integrations.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Business Email Box */}
            <div className="gsap-reveal glass-panel mt-6 rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-hud inline-flex items-center gap-2 text-xs text-slate-400 uppercase">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  Business Contact
                </span>
                {siteConfig.contact.isPlaceholderEmail && (
                  <span className="font-mono-hud rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] text-amber-200">
                    Editable in siteConfig.ts
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${siteConfig.contact.businessEmail}`}
                  className="font-heading text-lg font-bold text-white hover:text-cyan-300 transition-colors"
                >
                  {siteConfig.contact.businessEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono-hud inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 hover:border-purple-400/50 hover:text-white cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="gsap-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl border border-purple-500/25 p-6 sm:p-8 shadow-[0_0_50px_rgba(59,130,246,0.12)]"
            >
              <div className="mb-6">
                <span className="font-mono-hud text-xs tracking-wider text-purple-300 uppercase">
                  Direct Dispatch
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold text-white">
                  SEND AN INQUIRY
                </h3>
              </div>

              {/* Inquiry Type Pills */}
              <div className="mb-6">
                <label className="font-mono-hud mb-2.5 block text-xs text-slate-400 uppercase">
                  Inquiry Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.contact.inquiryTypes.map((type) => {
                    const active = form.inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, inquiryType: type }))}
                        className={`font-heading rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_16px_rgba(168,85,247,0.4)]'
                            : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-purple-400/40 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-hud mb-2 block text-xs text-slate-300 uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, name: e.target.value }));
                      if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-[#06060b]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-hud mb-2 block text-xs text-slate-300 uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, email: e.target.value }));
                      if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
                    }}
                    placeholder="you@studio.com"
                    className="w-full rounded-xl border border-white/15 bg-[#06060b]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-org"
                  className="font-mono-hud mb-2 block text-xs text-slate-300 uppercase"
                >
                  Brand / Studio / Channel (Optional)
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={form.organization}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, organization: e.target.value }))
                  }
                  placeholder="Company, game publisher, or creator handle"
                  className="w-full rounded-xl border border-white/15 bg-[#06060b]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-hud mb-2 block text-xs text-slate-300 uppercase"
                >
                  Project Details / Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, message: e.target.value }));
                    if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
                  }}
                  placeholder="Share campaign goals, timeline, game title, or collaboration idea..."
                  className="w-full resize-none rounded-xl border border-white/15 bg-[#06060b]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-purple-400 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  className="font-heading gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase shadow-[0_0_28px_rgba(168,85,247,0.4)] hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Inquiry'}
                </MagneticButton>

                <span className="font-mono-hud text-[11px] text-slate-400">
                  {import.meta.env.VITE_CONTACT_ENDPOINT
                    ? 'Direct API Endpoint Active'
                    : 'Opens pre-filled email draft via mailto:'}
                </span>
              </div>

              {submitState === 'submitted-api' && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span>Your inquiry has been submitted. TN29LIVE will respond shortly.</span>
                </div>
              )}

              {submitState === 'submitted-mailto' && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-3 text-sm text-blue-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-400" />
                  <span>
                    Email draft opened for <strong>{siteConfig.contact.businessEmail}</strong>. Configure <code className="text-purple-300">VITE_CONTACT_ENDPOINT</code> in <code className="text-purple-300">.env</code> for silent background form submission.
                  </span>
                </div>
              )}

              {submitState === 'error' && (
                <div className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  Could not reach the configured contact endpoint. Please email{' '}
                  <a
                    href={`mailto:${siteConfig.contact.businessEmail}`}
                    className="underline"
                  >
                    {siteConfig.contact.businessEmail}
                  </a>{' '}
                  directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
