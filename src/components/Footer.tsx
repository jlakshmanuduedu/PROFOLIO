import {Github, Linkedin, Mail, MessageCircle, Phone} from 'lucide-react';
import type {ContactData, FooterData} from '../types/portfolio';
import {
  getSafeExternalUrl,
  getSafeMailtoUrl,
  getSafeTelUrl,
  getSafeWhatsAppUrl,
} from '../utils/urlSafety';
import AqzoraXLogo from './AqzoraXLogo';

interface FooterProps {
  name: string;
  footer: FooterData;
  contact: ContactData;
}

export default function Footer({name, footer, contact}: FooterProps) {
  const safeMailto = getSafeMailtoUrl(contact.email);
  const safePhone = getSafeTelUrl(contact.phone);
  const safeLinkedIn = getSafeExternalUrl(contact.linkedin);
  const safeGitHub = getSafeExternalUrl(contact.github);
  const safeWhatsApp = getSafeWhatsAppUrl(contact.whatsapp || contact.phone);

  return (
    <footer className="no-print border-t border-slate-800/80 bg-[#040814] py-12">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <p className="font-display text-base font-bold text-slate-50">{name}</p>
          <p className="mt-1 text-sm text-slate-400">{footer.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://aqzorax.online/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="AqzoraX Website"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-800 px-3 text-xs font-semibold text-violet-200 transition-colors hover:border-blue-400/50 hover:text-white"
          >
            <AqzoraXLogo className="h-4 w-4" />
            <span>AqzoraX</span>
          </a>
          {safeLinkedIn && (
            <a
              href={safeLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {safeGitHub && (
            <a
              href={safeGitHub}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {safeWhatsApp && (
            <a
              href={safeWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          )}
          {safePhone && (
            <a
              href={safePhone}
              aria-label="Call Phone"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
          )}
          {safeMailto && (
            <a
              href={safeMailto}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-900 px-6 pt-6 text-xs text-slate-500">
        © {footer.year} {footer.copyrightName}. All rights reserved.
      </div>
    </footer>
  );
}
