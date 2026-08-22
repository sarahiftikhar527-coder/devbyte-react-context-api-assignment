import { CheckCircle2 } from 'lucide-react';

const points = ['React', 'Context API', 'Global State', 'Reusable Components', 'Responsive UI'];

export default function About() {
  return (
    <section id="about" className="border-y border-gray-200 bg-white py-20 dark:border-navy-800 dark:bg-navy-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
              About DevByte
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
              A modern software development company
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-600 dark:text-navy-300">
              DevByte builds premium digital products with a focus on clean architecture, thoughtful
              interfaces, and maintainable code. This project demonstrates how global state can be
              managed across an entire application using only React's built-in Context API — no
              external state libraries required.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600 dark:text-navy-300">
              Every component here reads shared state through context, from the theme applied
              across the whole page to the cart drawer that updates instantly as products are added.
            </p>
          </div>

          <div className="card p-8">
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white">
              What this project demonstrates
            </h3>
            <ul className="mt-5 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
                  <span className="text-sm font-medium text-navy-700 dark:text-navy-200">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
