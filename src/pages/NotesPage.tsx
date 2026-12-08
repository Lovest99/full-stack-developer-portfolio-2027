import { ArrowRight } from 'lucide-react';
import { FIELD_NOTES } from '../data/portfolio';
import { TypewriterText } from '../components/TypewriterText';

interface NotesPageProps {
  onNavigate: (to: string) => void;
}

const NOTES_TYPING = ['pixels.', 'decisions.', 'boundaries.'];

export function NotesPage({ onNavigate }: NotesPageProps) {
  return (
    <div>
      {/* Obsidian Header */}
      <section className="py-14 sm:py-16 bg-[#090C11] text-slate-100 obsidian-grid border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-6">
          <header className="space-y-4 max-w-2xl">
            <p className="text-xs font-mono text-[#38BDF8]">
              FIELD NOTES / PUBLIC DECISIONS · {FIELD_NOTES.length} NOTES
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight [text-wrap:balance]">
              <span className="heading-gradient-dark">
                The decisions behind the{' '}
              </span>
              <span className="font-serif italic font-normal">
                <TypewriterText
                  phrases={NOTES_TYPING}
                  className="heading-gradient-accent"
                />
              </span>
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Short notes from work I can discuss publicly. Specific product and
              architecture choices, visible boundaries, and the live work beside
              each explanation.
            </p>
          </header>
        </div>
      </section>

      {/* Crisp Slate-White Field Notes */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] text-[#090C11]">
        <div className="max-w-[1200px] mx-auto px-6 space-y-12">
          <div className="space-y-8">
            {FIELD_NOTES.map((note) => (
              <article
                key={note.id}
                id={note.id}
                className="p-7 sm:p-9 rounded-2xl bg-white border border-slate-200 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                      <span className="text-[#2563EB] font-semibold">
                        {note.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{note.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{note.readTime}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#090C11]">
                      {note.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {note.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(note.actionRoute)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#090C11] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
                  >
                    <span>{note.actionLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {note.sections.map((section) => (
                    <div key={section.heading} className="space-y-2">
                      <h3 className="font-display text-base font-bold text-[#090C11]">
                        {section.heading}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {section.body}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Further technical writing will follow when public code and
              repeatable measurements can support it.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="text-xs font-semibold text-[#2563EB] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
            >
              Talk through a problem →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
