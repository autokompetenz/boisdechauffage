import { useEffect, useState } from 'react';
import { AdminOrdersPage } from './components/AdminOrdersPage';
import { CartDrawer } from './components/CartDrawer';
import { CatalogPage } from './components/CatalogPage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LegalSection } from './components/LegalSection';
import { Navbar } from './components/Navbar';
import { EssencesPage } from './components/EssencesPage';
import { FaqPage } from './components/FaqPage';
import { ContactPage } from './components/ContactPage';
import { CgvPage, ConfidentialitePage, MentionsLegalesPage, RetractionPage } from './components/LegalPages';
import { LieferungPage } from './components/LivraisonPage';
import { OrderTrackingPage } from './components/OrderTrackingPage';
import { ZahlungPage } from './components/PaiementPage';
import { ProductModal } from './components/ProductModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrustSection } from './components/TrustSection';
import { PromoVideoSection } from './components/PromoVideoSection';
import { ShopStepsSection } from './components/ShopStepsSection';
import { CategoryShopSection } from './components/CategoryShopSection';
import { FaqSection } from './components/FaqSection';
import { LogisticsSection } from './components/LogisticsSection';
import { HomeCatalogSection } from './components/HomeCatalogSection';
import { BedarfRechnerSection } from './components/BedarfRechnerSection';
import { Seo } from './components/Seo';
import {
  FREE_SHIPPING_THRESHOLD_EUR,
  PRODUCTS,
  applyDiscount,
  getShippingQuote,
  getUnitPrice,
} from './data/products';
import {
  CartItem,
  CustomerDetails,
  EuropeanSpeciesRow,
  OrderRecord,
  PaymentSettings,
  Product,
  PromoSettings,
  WoodLength,
} from './types/shop';

const CART_STORAGE_KEY = 'brennholz_schneble_cart_v1';
const ORDERS_STORAGE_KEY = 'brennholz_schneble_orders_v1';

const PAGE_ROUTES = new Set(['', 'catalogue', 'essences', 'livraison', 'paiement', 'faq', 'suivi', 'admin', 'contact', 'mentions-legales', 'cgv', 'confidentialite', 'retractation']);

function getRoutePath() {
  const p = window.location.pathname.replace(/\/+$/, '') || '/';
  return p;
}

export default function App() {
  const [route, setRoute] = useState(getRoutePath());
  useEffect(() => {
    const onPop = () => setRoute(getRoutePath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const path = route.replace(/^\//, '');
    if (PAGE_ROUTES.has(path)) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    // home anchor fallback
    requestAnimationFrame(() => {
      const el = document.getElementById(path);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [route]);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedOrders, setSavedOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalState, setModalState] = useState<{
    product: Product | null;
    length: WoodLength;
  }>({ product: null, length: '33 cm' });

  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings | undefined>(undefined);
  const [promoSettings, setPromoSettings] = useState<PromoSettings | undefined>(undefined);
  const [customProducts, setCustomProducts] = useState<Product[]>([]);
  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((d) => {
        if (d?.payment) setPaymentSettings(d.payment);
        if (d?.promo) setPromoSettings(d.promo);
        if (Array.isArray(d?.customProducts)) setCustomProducts(d.customProducts as Product[]);
      })
      .catch(() => {});
  }, []);

  const allProducts = [...PRODUCTS, ...customProducts.filter((p) => !PRODUCTS.some((b) => b.id === p.id))];

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(savedOrders));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedOrders]);

  const handleAddToCart = (product: Product, length: WoodLength, quantity: number) => {
    const key = `${product.id}__${length}`;
    const unitPriceEur = getUnitPrice(product, length);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          speciesLabel: product.speciesLabel,
          unitLabel: product.unitLabel,
          length,
          unitPriceEur,
          quantity,
          image: product.image || product.images?.[0] || '',
        },
      ];
    });
    window.dispatchEvent(new CustomEvent('bs:add-to-cart', { detail: { name: product.name, qty: quantity } }));
  };

  const handleAddEuropeanSpecies = (row: EuropeanSpeciesRow) => {
    if (row.pricePerStereEur === null) return;

    if (row.linkedProductId) {
      const linked = allProducts.find((p) => p.id === row.linkedProductId);
      if (linked) {
        handleAddToCart(linked, linked.defaultLength, 1);
        return;
      }
    }

    const length: WoodLength = '33 cm';
    const key = `euro-${row.id}__${length}`;
    const fallbackImage = (allProducts[0] || PRODUCTS[0])?.image || 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80';
    const discounted = applyDiscount(row.pricePerStereEur as number);

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: `euro-${row.id}`,
          name: `${row.species} Européen (${row.group})`,
          speciesLabel: `${row.botanicalName} · ${row.density}`,
          unitLabel: 'pro Ster',
          length,
          unitPriceEur: discounted,
          quantity: 1,
          image: fallbackImage,
        },
      ];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCreateOrder = async (customer: CustomerDetails): Promise<OrderRecord> => {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer, items: cartItems }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data?.order) {
      throw new Error(data?.error || 'Bestellung konnte nicht erstellt werden. Bitte erneut versuchen.');
    }

    const newOrder = data.order as OrderRecord;
    setSavedOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    return newOrder;
  };

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (route === '/admin') {
    return (
      <>
        <Seo route={route} />
        <AdminOrdersPage />
      </>
    );
  }

  if (route === '/suivi') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1">
          <OrderTrackingPage />
        </main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />
        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          savedOrders={savedOrders}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCreateOrder={handleCreateOrder}
          paymentSettings={paymentSettings}
        />
      </div>
    );
  }


  if (route === '/essences') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1">
          <EssencesPage onAddToCart={handleAddToCart} onAddEuropeanSpecies={handleAddEuropeanSpecies} />
        </main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />
        <ProductModal product={modalState.product} initialLength={modalState.length} onClose={() => setModalState({ product: null, length: '33 cm' })} onAddToCart={handleAddToCart} />
        <CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} />
      </div>
    );
  }

  if (route === '/livraison') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1">
          <LieferungPage onOpenCart={() => setIsCartOpen(true)} />
        </main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />
        <CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} />
      </div>
    );
  }

  if (route === '/paiement') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1">
          <ZahlungPage onOpenCart={() => setIsCartOpen(true)} />
        </main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />
        <CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} />
      </div>
    );
  }

  if (route === '/contact') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1"><ContactPage /></main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />
        <CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} />
      </div>
    );
  }
  if (route === '/mentions-legales') {
    return (<div className="flex min-h-screen flex-col bg-white text-slate-900"><Seo route={route} /><Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} /><main className="flex-1"><MentionsLegalesPage /></main><Footer onOpenCart={() => setIsCartOpen(true)} /><CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} /></div>);
  }
  if (route === '/cgv') {
    return (<div className="flex min-h-screen flex-col bg-white text-slate-900"><Seo route={route} /><Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} /><main className="flex-1"><CgvPage /></main><Footer onOpenCart={() => setIsCartOpen(true)} /><CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} /></div>);
  }
  if (route === '/confidentialite') {
    return (<div className="flex min-h-screen flex-col bg-white text-slate-900"><Seo route={route} /><Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} /><main className="flex-1"><ConfidentialitePage /></main><Footer onOpenCart={() => setIsCartOpen(true)} /><CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} /></div>);
  }
  if (route === '/retractation') {
    return (<div className="flex min-h-screen flex-col bg-white text-slate-900"><Seo route={route} /><Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} /><main className="flex-1"><RetractionPage /></main><Footer onOpenCart={() => setIsCartOpen(true)} /><CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} /></div>);
  }
  if (route === '/faq') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1">
          <FaqPage />
        </main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />
        <CartDrawer isOpen={isCartOpen} items={cartItems} savedOrders={savedOrders} onClose={() => setIsCartOpen(false)} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCreateOrder={handleCreateOrder} paymentSettings={paymentSettings} />
      </div>
    );
  }

  if (route === '/catalogue') {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Seo route={route} />
        <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />
        <main className="flex-1">
          <CatalogPage
            products={allProducts}
            onAddToCart={handleAddToCart}
            onAddEuropeanSpecies={handleAddEuropeanSpecies}
            onSelectProduct={(product, length) => setModalState({ product, length })}
          />
        </main>
        <Footer onOpenCart={() => setIsCartOpen(true)} />

        <ProductModal
          product={modalState.product}
          initialLength={modalState.length}
          onClose={() => setModalState({ product: null, length: '33 cm' })}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          savedOrders={savedOrders}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCreateOrder={handleCreateOrder}
          paymentSettings={paymentSettings}
        />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Seo route={route} />
      <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <CategoryShopSection products={allProducts} />
        <HomeCatalogSection products={allProducts} onAddToCart={handleAddToCart} onSelectProduct={(product, length) => setModalState({ product, length })} />
        <BedarfRechnerSection products={allProducts} onAddToCart={handleAddToCart} />
        <ShopStepsSection />
        <LogisticsSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <Footer onOpenCart={() => setIsCartOpen(true)} />

      <ProductModal
        product={modalState.product}
        initialLength={modalState.length}
        onClose={() => setModalState({ product: null, length: '33 cm' })}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        savedOrders={savedOrders}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCreateOrder={handleCreateOrder}
        paymentSettings={paymentSettings}
      />
    </div>
  );
}
