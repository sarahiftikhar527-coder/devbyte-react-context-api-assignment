import { Plus } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { notify } = useToast();

  const handleAdd = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
    notify(`${product.name} added to cart`);
  };

  return (
    <article className="card group flex flex-col overflow-hidden hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-navy-800">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy-700 shadow-card dark:bg-navy-900/95 dark:text-navy-200">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold text-navy-900 dark:text-white">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500 dark:text-navy-400">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-navy-900 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          <button type="button" onClick={handleAdd} className="btn-primary px-3.5 py-2">
            <Plus className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
