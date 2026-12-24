import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { EarningMethod } from '../data/earnSmartData';
import { MethodIcon } from './MethodIcon';

interface MethodModalProps {
  method: EarningMethod | null;
  onClose: () => void;
}

export function MethodModal({ method, onClose }: MethodModalProps) {
  useEffect(() => {
    if (!method) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [method, onClose]);

  if (!method) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03040a]/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="method-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/70 bg-[#0d1224] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 pb-5">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/25 to-violet-600/25 text-indigo-300">
              <MethodIcon name={method.iconName} className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-400">
                <span className="tabular-nums">{method.number}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                {method.categoryLabel}
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                Startup cost: {method.startupCost}
              </p>
              <h3
                id="method-modal-title"
                className="mt-1 text-2xl font-bold tracking-tight text-white"
              >
                {method.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-slate-300">
          <p className="text-[15px] leading-relaxed">{method.summary}</p>

          <div className="grid gap-6 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                How Income Is Earned
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{method.incomeModel}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                Realistic Timeline
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-white tabular-nums">
                  {method.timeToFirstDollar}
                </span>{' '}
                — {method.realisticOutcome}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
              First 3 Beginner Steps
            </h4>
            <ol className="mt-3 space-y-3">
              {method.beginnerSteps.map((step, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-0.5 shrink-0 font-semibold text-violet-300 tabular-nums">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-6 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                Recommended Free Tools
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {method.freeTools.join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-violet-300">
                Common Mistake to Avoid
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{method.commonMistake}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/90 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Back to all methods
          </button>
          <a
            href="#guide"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span>Open Beginner Roadmap</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
