import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, cartCount, cartTotal } =
    useCart();
  const { notify } = useToast();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleClear = () => {
    clearCart();
    notify('Cart cleared');
  };

  const handleCheckout = () => {
    notify('Checkout is not part of this assignment demo');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div
        className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-card-hover animate-slide-in dark:bg-navy-900">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-navy-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-600" />
            <h2 className="text-lg font-semibold text-navy-900 dark:text-white">
              Your Cart
              {cartCount > 0 && (
                <span className="ml-2 text-sm font-normal text-navy-500 dark:text-navy-400">
                  ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-lg p-2 text-navy-500 transition-colors hover:bg-gray-100 dark:text-navy-300 dark:hover:bg-navy-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-navy-800">
              <ShoppingBag className="h-8 w-8 text-navy-400" />
            </div>
            <p className="mt-4 text-base font-semibold text-navy-800 dark:text-navy-100">
              Your cart is empty
            </p>
            <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">
              Add products from the catalog to see them here.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="space-y-4">
              {cart.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-lg border border-gray-200 object-cover dark:border-navy-700"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-navy-900 dark:text-white">{item.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded p-1 text-navy-400 transition-colors hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-sm text-navy-500 dark:text-navy-400">
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-lg border border-gray-200 dark:border-navy-700">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label={`Decrease ${item.name} quantity`}
                          className="rounded-l-lg px-2.5 py-1.5 text-navy-600 transition-colors hover:bg-gray-100 dark:text-navy-300 dark:hover:bg-navy-800"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold text-navy-900 dark:text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                          aria-label={`Increase ${item.name} quantity`}
                          className="rounded-r-lg px-2.5 py-1.5 text-navy-600 transition-colors hover:bg-gray-100 dark:text-navy-300 dark:hover:bg-navy-800"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-navy-900 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {cart.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-4 dark:border-navy-800">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-navy-500 dark:text-navy-400">Total</span>
              <span className="text-2xl font-bold text-navy-900 dark:text-white">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleCheckout}
                className="btn-primary flex-1"
              >
                Checkout
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="btn-secondary flex-1"
              >
                <Trash2 className="h-4 w-4" />
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
