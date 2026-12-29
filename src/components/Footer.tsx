import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { SOCIAL_LINKS, SocialLink } from '../data/noirData';

const STORAGE_KEY = 'noir_transmission_email';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeSocial, setActiveSocial] = useState<SocialLink | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setSubmittedEmail(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('ENTER A VALID EMAIL ADDRESS.');
      return;
    }

    setError(null);
    setSubmittedEmail(trimmed);
    setEmail('');

    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage access errors
    }
  };

  const handleResetSubscription = () => {
    setSubmittedEmail(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  const handleCopyHandle = async (social: SocialLink) => {
    try {
      await navigator.clipboard.writeText(social.url);
    } catch {
      // Fallback ignored if clipboard denied
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="py-gutter-2xl px-gutter-lg md:px-page-margin bg-surface">
      <div className="max-w-screen-2xl mx-auto flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-end pb-gutter-2xl border-b border-outline-variant">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-primary uppercase">
              DISPATCHES // PRIVATE LIST
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              JOIN THE TRANSMISSION
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
              Receive direct notice on vinyl pressings, unannounced London performances, and film screenings.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col sm:flex-row items-stretch sm:items-end gap-gutter-md"
            >
              <div className="flex-1">
                <label className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm text-on-surface-variant uppercase">
                    EMAIL ADDRESS
                  </span>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    required
                    placeholder="ENTER YOUR EMAIL"
                    inputMode="email"
                    className="w-full bg-surface-container-low border border-outline text-on-surface placeholder:text-on-surface-variant font-label text-label-lg px-gutter-md py-gutter-md rounded-none focus:outline-none focus:border-primary focus:ring-0 transition-colors duration-state-change"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-gutter-xl py-gutter-md bg-primary text-on-primary font-label text-label-lg uppercase tracking-widest rounded-none whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
              >
                SUBSCRIBE
              </button>
            </form>

            {error && (
              <p
                role="alert"
                className="font-label text-label-sm text-error uppercase mt-gutter-sm"
              >
                {error}
              </p>
            )}

            {submittedEmail && (
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm mt-gutter-sm">
                <p
                  role="status"
                  className="font-label text-label-sm text-primary uppercase"
                >
                  TRANSMISSION CONFIRMED. YOU ARE ON THE LIST.
                </p>
                <button
                  type="button"
                  onClick={handleResetSubscription}
                  className="font-label text-[11px] text-on-surface-variant hover:text-on-surface uppercase underline underline-offset-4 cursor-pointer"
                >
                  CHANGE
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Optional Social Channel Preview Strip */}
        {activeSocial && (
          <div className="border border-outline-variant bg-surface-container-low p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-md">
                <span className="font-label text-label-sm text-primary uppercase">
                  {activeSocial.label} // {activeSocial.handle}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                {activeSocial.note}
              </p>
            </div>
            <div className="flex items-center gap-gutter-md shrink-0">
              <button
                type="button"
                onClick={() => handleCopyHandle(activeSocial)}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm border border-outline text-on-surface font-label text-label-sm uppercase hover:border-primary hover:text-primary transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY LINK'}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSocial(null)}
                aria-label="Close channel info"
                className="p-gutter-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-xl">
            {SOCIAL_LINKS.map((social) => {
              const isSelected = activeSocial?.label === social.label;
              return (
                <button
                  key={social.label}
                  type="button"
                  onClick={() => {
                    setCopied(false);
                    setActiveSocial(isSelected ? null : social);
                  }}
                  className={`font-label text-label-lg uppercase transition-colors duration-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'text-primary'
                      : 'text-on-surface hover:text-primary'
                  }`}
                >
                  {social.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              © 2026 NOIR // INDEPENDENT RECORDING
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
