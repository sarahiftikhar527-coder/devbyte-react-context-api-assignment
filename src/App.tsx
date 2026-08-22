import { useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import StateManagementSection from '@/components/StateManagementSection';
import StateFlowSection from '@/components/StateFlowSection';
import AssignmentCard from '@/components/AssignmentCard';
import About from '@/components/About';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false);

  const scrollToProducts = () => {
    document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-navy-950">
      <Navbar onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <Hero onExplore={scrollToProducts} onCartClick={() => setCartOpen(true)} />
        <Products />
        <StateManagementSection />
        <StateFlowSection />
        <AssignmentCard />
        <About />
      </main>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
