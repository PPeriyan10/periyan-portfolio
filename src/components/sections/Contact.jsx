import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../../data/personal';
import MagneticEffect from '../effects/MagneticEffect';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ reducedMotion }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Periyan,\n\n${form.message || ''}\n\nBest,\n${form.name || ''}`
  )}`;

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...reveal}>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            08 // Contact
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s Connect &amp; Build Together
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Open to Data Science, Machine Learning, AI Engineering internships, entry-level roles,
            and collaborative research projects.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Links + Closing Note */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white">Direct Channels</h3>

              <div className="mt-4 space-y-3">
                {/* Email Card */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-sky-300" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase text-slate-400">
                        Email (Editable)
                      </p>
                      <p className="truncate text-sm text-slate-200">{personalInfo.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub */}
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 transition hover:border-sky-400/50 hover:bg-sky-500/5"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-sky-300" />
                    <div>
                      <p className="font-mono text-[10px] uppercase text-slate-400">GitHub</p>
                      <p className="text-sm text-slate-200">{personalInfo.githubHandle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-sky-300">Open →</span>
                </a>

                {/* LinkedIn */}
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 transition hover:border-sky-400/50 hover:bg-sky-500/5"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-sky-300" />
                    <div>
                      <p className="font-mono text-[10px] uppercase text-slate-400">LinkedIn</p>
                      <p className="text-sm text-slate-200">{personalInfo.linkedinHandle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-sky-300">Open →</span>
                </a>

                {/* Naukri Placeholder */}
                {personalInfo.naukriUrl ? (
                  <a
                    href={personalInfo.naukriUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 transition hover:border-sky-400/50 hover:bg-sky-500/5"
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase className="h-4 w-4 text-amber-300" />
                      <div>
                        <p className="font-mono text-[10px] uppercase text-slate-400">Naukri</p>
                        <p className="text-sm text-slate-200">{personalInfo.naukriHandle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-amber-300">Open →</span>
                  </a>
                ) : (
                  <div
                    title="Add your Naukri profile URL in src/data/personal.js"
                    className="flex items-center justify-between rounded-xl border border-dashed border-slate-700/80 bg-slate-950/40 p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase className="h-4 w-4 text-amber-300/80" />
                      <div>
                        <p className="font-mono text-[10px] uppercase text-slate-400">Naukri</p>
                        <p className="text-sm text-slate-300">{personalInfo.naukriHandle}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-slate-700 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      Editable
                    </span>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/40 p-3.5">
                  <MapPin className="h-4 w-4 shrink-0 text-violet-300" />
                  <div>
                    <p className="font-mono text-[10px] uppercase text-slate-400">Location</p>
                    <p className="text-sm text-slate-200">{personalInfo.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Closing Message */}
            <div className="glass-card rounded-2xl border border-amber-400/20 p-6">
              <div className="flex items-center gap-2 text-amber-300">
                <Sparkles className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-wider">Closing Note</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {personalInfo.closingMessage}
              </p>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-white">Send a Message</h3>
            <p className="mt-1 text-xs text-slate-400">
              All fields are validated before sending. Connect a form endpoint (e.g. Formspree /
              EmailJS) or use the direct email draft option below.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Recruiter / Collaborator Name"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / AI Project Collaboration"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or opportunity..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-sky-400 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitted && (
                <div
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-xs text-emerald-200"
                  role="status"
                >
                  <p className="font-semibold">
                    Validation passed! Your message is ready to send.
                  </p>
                  <p className="mt-1 text-emerald-200/85">
                    Since this portfolio is currently a static frontend, click{' '}
                    <a
                      href={mailtoHref}
                      className="font-semibold underline hover:text-white"
                    >
                      Open in your email app
                    </a>{' '}
                    or wire an email service endpoint in{' '}
                    <code className="font-mono">Contact.jsx</code>.
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <MagneticEffect disabled={reducedMotion}>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.28)] transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    <span>Validate &amp; Send</span>
                  </button>
                </MagneticEffect>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:border-sky-400/50 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Email Draft</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
