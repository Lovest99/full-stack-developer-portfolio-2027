import { useEffect } from 'react';
import { X } from 'lucide-react';
import { WritingItem } from '../data/portfolio';

interface ArticleModalProps {
  article: WritingItem | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
            <span>{article.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <header className="space-y-3 border-b border-slate-200 pb-6">
            <h2
              id="article-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]"
            >
              {article.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          <div className="space-y-6">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {section.heading}
                </h3>
                <p className="text-[15px] text-slate-600 leading-[1.7]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
