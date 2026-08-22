import { ArrowRight, ShoppingBag } from 'lucide-react';

type HeroProps = {
  onExplore: () => void;
  onCartClick: () => void;
};

export default function Hero({ onExplore, onCartClick }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden border-b border-gray-200 dark:border-navy-800">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
            React Context API
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl dark:text-white">
            State Management Made Simple
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-600 dark:text-navy-300">
            Manage application-wide state with React Context API and useContext.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button type="button" onClick={onExplore} className="btn-primary w-full sm:w-auto">
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </button>
            <button type="button" onClick={onCartClick} className="btn-secondary w-full sm:w-auto">
              <ShoppingBag className="h-4 w-4" />
              View Cart
            </button>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Contexts', value: '3' },
            { label: 'Products', value: '6' },
            { label: 'Hooks', value: '2' },
          ].map((stat) => (
            <div key={stat.label} className="card p-6 text-center">
              <p className="text-3xl font-bold text-brand-600">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-navy-500 dark:text-navy-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
