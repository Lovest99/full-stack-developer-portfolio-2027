import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TypewriterText } from '../components/TypewriterText';

type ConversationTrack =
  | 'For Teams · Hire Bright'
  | 'For Founders · Build Together';

interface ContactPageProps {
  onOpenCV: () => void;
}

const CONTACT_TYPING = ['work.', 'ship.', 'scale.'];

export function ContactPage({ onOpenCV }: ContactPageProps) {
  const [track, setTrack] = useState<ConversationTrack>(
    'For Teams · Hire Bright'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [prepared, setPrepared] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nSubject: [${track}] Portfolio enquiry from ${name}\n\nName: ${name}\nEmail: ${email}\nTrack: ${track}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        'Please complete your name, email address, and what you would like to discuss.'
      );
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setPrepared(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${track}] Portfolio enquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTrack: ${track}\n\n${message}`
  )}`;

  return (
    <div>
      {/* Obsidian Header + Dual Track Cards */}
      <section className="py-14 sm:py-16 bg-[#090C11] text-slate-100 obsidian-grid border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#38BDF8]">
              CONTACT / NEXT CONVERSATION
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient-dark">
                Tell me what needs to{' '}
              </span>
              <span className="font-serif italic font-normal">
                <TypewriterText
                  phrases={CONTACT_TYPING}
                  className="heading-gradient-accent"
                />
              </span>
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              A role with real technical ownership? A product that needs a
              thoughtful build? Share the context and the next decision.
            </p>
          </header>

          {/* Dual Track Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href={PROFILE.hiringMailto}
              className="group p-6 rounded-2xl bg-[#0D1117] border border-slate-800 hover:border-[#38BDF8]/70 transition-all duration-150 hover:-translate-y-0.5 flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#38BDF8]">
                  01. FOR TEAMS · HIRE BRIGHT
                </div>
                <h2 className="font-display text-xl font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                  Engineering leadership &amp; hands-on product delivery
                </h2>
                <p className="text-sm text-slate-400">
                  Open a pre-addressed email for senior/lead engineering roles.
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#38BDF8] shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.founderWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group p-6 rounded-2xl bg-[#0D1117] border border-slate-800 hover:border-[#34D399]/70 transition-all duration-150 hover:-translate-y-0.5 flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#34D399]">
                  02. FOR FOUNDERS · WHATSAPP
                </div>
                <h2 className="font-display text-xl font-bold text-white group-hover:text-[#6EE7B7] transition-colors">
                  Build with Bright
                </h2>
                <p className="text-sm text-slate-400">
                  Start a conversation about your product and its first useful
                  release.
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#34D399] shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Crisp Slate-White Main Form + Direct Channels */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] text-[#090C11]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
              {prepared ? (
                <div className="py-6 space-y-5">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-display text-xl font-bold text-[#090C11]">
                      Email draft prepared for {PROFILE.name}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Your note regarding{' '}
                      <span className="font-semibold text-[#090C11]">
                        {track}
                      </span>{' '}
                      is ready. Launch your mail app, copy the formatted draft
                      for webmail, or message directly on WhatsApp.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors min-h-[42px]"
                    >
                      <span>Open in Mail App</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#090C11] bg-slate-100 border border-slate-200 hover:bg-slate-200 rounded-lg transition-colors min-h-[42px] cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>Draft copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy message text</span>
                        </>
                      )}
                    </button>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#090C11] bg-white border border-slate-200 hover:border-[#090C11] rounded-lg transition-colors min-h-[42px]"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setPrepared(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#090C11] cursor-pointer"
                    >
                      Reset form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#2563EB] font-semibold">
                      01. SEND THE CONTEXT
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#090C11]">
                      Start the conversation.
                    </h2>
                    <p className="text-xs text-slate-600">
                      Three fields. Your email app opens with the message ready
                      so you can review it before sending.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-lg w-fit">
                    {(
                      [
                        'For Teams · Hire Bright',
                        'For Founders · Build Together',
                      ] as ConversationTrack[]
                    ).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setTrack(option)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                          track === option
                            ? 'bg-[#090C11] text-white shadow-xs'
                            : 'text-slate-600 hover:text-[#090C11]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Ncube"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-[#090C11] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-[#090C11] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      What would you like to discuss?
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share the role, the product, or the engineering problem..."
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-[#090C11] placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 resize-y"
                      required
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                  >
                    <span>Prepare email</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#2563EB] font-semibold">
                  DIRECT CONTACT
                </div>
                <h2 className="font-display text-xl font-bold text-[#090C11]">
                  Good work starts with a conversation.
                </h2>
              </div>

              <div className="space-y-4 text-sm border-t border-slate-200 pt-5">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-slate-500">EMAIL</div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-semibold text-[#090C11] hover:text-[#2563EB]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-slate-100 border border-slate-200 rounded-md hover:bg-slate-200 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check
                            className="w-3 h-3 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-slate-500">
                    WHATSAPP
                  </div>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#090C11] hover:text-[#2563EB] tabular-nums"
                  >
                    <span>{PROFILE.whatsappNumber}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-mono text-slate-500">
                    LINKEDIN
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#090C11] hover:text-[#2563EB]"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-200">
                  <div className="text-xs font-mono text-slate-500">
                    CURRICULUM VITAE
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PROFILE.cvPdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] rounded-lg transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download public CV</span>
                    </a>
                    <button
                      type="button"
                      onClick={onOpenCV}
                      className="text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Inspect in browser
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                Based in Bulawayo, Zimbabwe. Open to global remote
                opportunities.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
