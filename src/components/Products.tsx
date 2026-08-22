import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Products() {
  return (
    <section id="products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-white">
          Featured Products
        </h2>
        <p className="mt-4 text-base text-navy-600 dark:text-navy-300">
          A curated collection of premium hardware. Add items to your cart — the state is managed
          globally through the Cart Context.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
