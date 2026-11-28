import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Pencil,
  Phone,
  Send,
} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import type {UITranslations} from '../i18n/translations';
import {submitPublicInquiry} from '../services/portfolioStore';
import type {ContactData} from '../types/portfolio';
import AqzoraXLogo from './AqzoraXLogo';
import {
  getSafeExternalUrl,
  getSafeMailtoUrl,
  getSafeTelUrl,
  getSafeWhatsAppUrl,
} from '../utils/urlSafety';

interface ContactSectionProps {
  contact: ContactData;
  t: UITranslations;
  canEdit: boolean;
  onEditContact: () => void;
}

export default function ContactSection({
  contact,
  t,
  canEdit,
  onEditContact,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Internship');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const safeMailto = getSafeMailtoUrl(contact.email);
  const safePhoneTel = getSafeTelUrl(contact.phone);
  const safeLinkedIn = getSafeExternalUrl(contact.linkedin);
  const safeGitHub = getSafeExternalUrl(contact.github);
  const safeWhatsApp = getSafeWhatsAppUrl(contact.whatsapp || contact.phone);
  const githubProjectsHref = safeGitHub
    ? `${safeGitHub.replace(/\/$/, '')}?tab=repositories`
    : '#projects';

  const handleCopyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (websiteHoneypot.trim().length > 0) {
      setSubmitStatus({type: 'error', text: 'Invalid submission detected.'});
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setSubmitStatus({type: 'error', text: 'Please enter your name (at least 2 characters).'});
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      setSubmitStatus({type: 'error', text: 'Please enter a valid email address.'});
      return;
    }
    if (trimmedSubject.length < 2) {
      setSubmitStatus({type: 'error', text: 'Please enter a short subject for your inquiry.'});
      return;
    }
    if (trimmedMessage.length < 10) {
      setSubmitStatus({
        type: 'error',
        text: 'Please include a message of at least 10 characters.',
      });
      return;
    }

    setSubmitting(true);

    try {
      await submitPublicInquiry({
        name: trimmedName,
        email: trimmedEmail,
        category,
        subject: trimmedSubject,
        message: trimmedMessage,
      });

      // Fire-and-forget optional webhook relay (if CONTACT_WEBHOOK_URL is configured on backend)
      fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          category,
          subject: trimmedSubject,
          message: trimmedMessage,
          website: websiteHoneypot,
        }),
      }).catch(() => {
        // Firestore persistence already succeeded
      });

      setSubmitStatus({
        type: 'success',
        text: 'Thank you for reaching out. Your inquiry has been received.',
      });
      setName('');
      setEmail('');
      setCategory('Internship');
      setSubject('');
      setMessage('');
      setWebsiteHoneypot('');
    } catch {
      setSubmitStatus({
        type: 'error',
        text: 'Unable to send your message right now. Please try again or email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="border-t border-slate-800/70 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-400">
              {t.sections.contactKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-4xl">
              {t.sections.contactTitle}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">{contact.availabilityNote}</p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={onEditContact}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-300 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Contact Details
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Professional Recruiter & Collaborator Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            {/* Phone & WhatsApp Card */}
            <div className="glass-panel rounded-2xl p-6 transition-colors hover:border-blue-500/35">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300 shrink-0">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Direct Phone &amp; WhatsApp</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-slate-50 tabular-nums">
                      {contact.phone || '+91 7386954519'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {safePhoneTel && (
                  <a
                    href={safePhoneTel}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call Me
                  </a>
                )}

                {safeWhatsApp && (
                  <a
                    href={safeWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/20 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>

            {/* GitHub Card (Rendered only when real GitHub URL is set, or in Admin edit mode) */}
            {(safeGitHub || canEdit) && (
              <div className="glass-panel rounded-2xl p-6 transition-colors hover:border-blue-500/35">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-[#0A132A] text-slate-100 shrink-0">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">GitHub</p>
                      {safeGitHub ? (
                        <a
                          href={safeGitHub}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 truncate text-sm font-semibold text-slate-100 hover:text-blue-300"
                        >
                          <span className="truncate">{safeGitHub.replace(/^https?:\/\//, '')}</span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onEditContact}
                          className="mt-0.5 text-sm font-medium text-blue-300 hover:text-blue-200"
                        >
                          Add your GitHub profile URL
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {safeGitHub && (
                  <div className="mt-4">
                    <a
                      href={githubProjectsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700/80 bg-[#0D1833] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-blue-400 hover:text-white whitespace-nowrap"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      View GitHub Projects
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* AqzoraX Ecosystem Card */}
            <a
              href="https://aqzorax.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-panel flex items-center justify-between gap-3 rounded-2xl p-5 transition-colors hover:border-violet-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 shrink-0">
                  <AqzoraXLogo className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-violet-300">Founder Ecosystem</p>
                  <p className="truncate font-display text-sm font-semibold text-slate-100 group-hover:text-white">
                    AqzoraX — aqzorax.online
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300 shrink-0"
                aria-hidden="true"
              />
            </a>

            {/* LinkedIn & Email Card */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="divide-y divide-slate-800/80">
                {/* LinkedIn */}
                <div className="flex items-center justify-between gap-3 pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0A132A] text-blue-400 shrink-0">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">LinkedIn</p>
                      {safeLinkedIn ? (
                        <a
                          href={safeLinkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 truncate text-sm font-medium text-slate-100 hover:text-blue-300"
                        >
                          <span className="truncate">/in/jonnakuti-lakshmanudu</span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="text-sm text-slate-500">LinkedIn not listed</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-3 pt-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0A132A] text-violet-300 shrink-0">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      {safeMailto ? (
                        <a
                          href={safeMailto}
                          className="block truncate text-sm font-medium text-slate-100 hover:text-blue-300"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <p className="text-sm text-slate-500">Email not listed</p>
                      )}
                    </div>
                  </div>
                  {contact.email && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-md border border-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:border-blue-400 hover:text-white shrink-0"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-4 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                Base: <span className="text-slate-200">{contact.location}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Categorized Collaboration Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-slate-50">
                {t.contactForm.heading}
              </h3>
              <p className="mt-1 text-xs text-slate-400">{t.contactForm.subheading}</p>

              {/* Anti-spam honeypot field kept invisible to human users */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={websiteHoneypot}
                onChange={(e) => setWebsiteHoneypot(e.target.value)}
                className="hidden"
              />

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    {t.contactForm.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or collaborator name"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    {t.contactForm.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-category" className="block text-xs font-medium text-slate-300">
                    {t.contactForm.categoryLabel}
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3.5 py-2.5 text-sm text-slate-100 focus:border-blue-400 focus:outline-none"
                  >
                    <option value="Internship">{t.contactForm.categories.internship}</option>
                    <option value="Project collaboration">
                      {t.contactForm.categories.collaboration}
                    </option>
                    <option value="Hackathon">{t.contactForm.categories.hackathon}</option>
                    <option value="Startup partnership">{t.contactForm.categories.startup}</option>
                    <option value="Other opportunities">{t.contactForm.categories.other}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                    {t.contactForm.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    minLength={2}
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Brief title for your inquiry"
                    className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  {t.contactForm.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the internship, hackathon, startup partnership, or collaboration..."
                  className="mt-1.5 w-full rounded-lg border border-slate-700/80 bg-[#081024] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              {submitStatus && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                    submitStatus.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <span>{submitStatus.text}</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting ? t.contactForm.sending : t.contactForm.sendButton}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
