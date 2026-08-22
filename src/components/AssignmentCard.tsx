import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, X } from 'lucide-react';

export default function AssignmentCard() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="card overflow-hidden">
          <div className="border-b border-gray-200 px-6 py-5 dark:border-navy-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  Assignment
                </p>
                <h2 className="mt-1 text-xl font-bold text-navy-900 dark:text-white">
                  State Management via React Context API
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                <Clock className="h-3.5 w-3.5" />
                Pending
              </span>
            </div>
          </div>

          <div className="px-6 py-5">
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-navy-600 dark:text-navy-300">
                <Calendar className="h-4 w-4 text-navy-400" />
                <span>Due: 2026-08-10</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy-600 dark:text-navy-300">
              Implement global application state such as dark/light themes and cart drawers using
              React Context and useContext hooks.
            </p>
            <div className="mt-6">
              <button type="button" onClick={() => setModalOpen(true)} className="btn-primary">
                Submit Work
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label="Assignment submission">
          <div
            className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-card-hover animate-fade-in dark:border-navy-700 dark:bg-navy-900">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-navy-400 transition-colors hover:bg-gray-100 dark:hover:bg-navy-800"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 dark:bg-green-950">
                <CheckCircle2 className="h-7 w-7 text-green-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-900 dark:text-white">
                Assignment submitted successfully.
              </h3>
              <p className="mt-2 text-sm text-navy-500 dark:text-navy-400">
                Your work has been recorded. You can close this window.
              </p>
              <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary mt-6">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
