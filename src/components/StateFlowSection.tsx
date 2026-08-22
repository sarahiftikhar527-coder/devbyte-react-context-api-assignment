import { ArrowDown, Layers, Database, Code2, Boxes, RefreshCw } from 'lucide-react';

const steps = [
  { icon: Layers, label: 'Provider', detail: 'Wraps the app and supplies context value' },
  { icon: Database, label: 'Context', detail: 'Holds the shared state container' },
  { icon: Code2, label: 'useContext', detail: 'Reads state inside any component' },
  { icon: Boxes, label: 'Components', detail: 'Render UI from the shared state' },
  { icon: RefreshCw, label: 'Global State Updates', detail: 'Changes propagate to all consumers' },
];

export default function StateFlowSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
          State Flow
        </h2>
        <p className="mt-4 text-base text-navy-600 dark:text-navy-300">
          How data moves from a single Provider down to individual components and back as global
          state updates.
        </p>
      </div>

      <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center">
        {steps.map((step, index) => (
          <div key={step.label} className="flex flex-col items-center">
            <div className="card flex w-full max-w-md items-center gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
                <step.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-semibold text-navy-900 dark:text-white">{step.label}</p>
                <p className="text-sm text-navy-500 dark:text-navy-400">{step.detail}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <ArrowDown className="my-3 h-6 w-6 text-navy-300 dark:text-navy-600" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
