import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

type EngagementType =
  | 'Staff / Principal Role'
  | 'Architecture Advisory'
  | 'Full-Stack Build';

const ENGAGEMENT_OPTIONS: EngagementType[] = [
  'Staff / Principal Role',
  'Architecture Advisory',
  'Full-Stack Build',
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [engagement, setEngagement] = useState<EngagementType>('Staff / Principal Role');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError('Please complete your name, email address, and project context.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setBrief('');
    setSubmitted(false);
    setError('');
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 border-t border-slate-200 bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono text-[#2563EB] font-medium">
                {PROFILE.availability}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Start an engineering conversation
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed max-w-md">
                Open to staff full-stack leadership, distributed systems
                architecture reviews, and zero-to-one web platform builds in
                2027.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="space-y-1">
                <span className="block text-xs font-mono text-slate-500">
                  Direct Email
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-base font-semibold text-slate-900 hover:text-[#2563EB] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[36px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2 text-sm font-medium text-slate-700">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <span className="text-slate-400 font-mono text-xs">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 space-y-4">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Inquiry recorded for {name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                  Thank you for reaching out regarding{' '}
                  <span className="font-medium text-slate-900">{engagement}</span>.
                  For immediate follow-up, you can also email{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[#2563EB] underline underline-offset-4"
                  >
                    {PROFILE.email}
                  </a>{' '}
                  directly.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer min-h-[40px]"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-slate-700">
                    Engagement Scope
                  </span>
                  <div className="flex flex-wrap gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit">
                    {ENGAGEMENT_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setEngagement(option)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                          engagement === option
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    System Context & Timeline
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your architecture goals, team stage, or target timeline..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 resize-y"
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-600">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-slate-500">
                    Typical reply within 1 business day
                  </span>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
