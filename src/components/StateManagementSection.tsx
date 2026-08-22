import { Palette, ShoppingBag, Code2 } from 'lucide-react';

const cards = [
  {
    icon: Palette,
    title: 'Theme Context',
    description:
      'Provides the current theme (light or dark) and a toggle function to every component, without passing props down the tree.',
  },
  {
    icon: ShoppingBag,
    title: 'Cart Context',
    description:
      'Holds cart items and exposes add, remove, update, and clear operations plus derived totals to any component that needs them.',
  },
  {
    icon: Code2,
    title: 'useContext',
    description:
      'The hook that lets any component read and consume a Context value directly, eliminating prop drilling through intermediate layers.',
  },
];

export default function StateManagementSection() {
  return (
    <section className="border-y border-gray-200 bg-white py-20 dark:border-navy-800 dark:bg-navy-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
            Global State with React Context
          </h2>
          <p className="mt-4 text-base text-navy-600 dark:text-navy-300">
            Multiple components access the same global state without prop drilling. A Provider
            supplies the state once at the top of the tree, and any nested component reads it with
            useContext.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <div key={card.title} className="card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-900 dark:text-white">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-400">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
