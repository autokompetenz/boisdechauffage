import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { WoodGuideAndPayment } from './components/WoodGuideAndPayment';
import {
  FREE_SHIPPING_THRESHOLD_EUR,
  PRODUCTS,
  STANDARD_SHIPPING_EUR,
  getUnitPrice,
} from './data/products';
import {
  CartItem,
  CustomerDetails,
  EuropeanSpeciesRow,
  OrderRecord,
  Product,
  WoodLength,
} from './types/shop';

const CART_STORAGE_KEY = 'foret_foyer_cart_v1';
const ORDERS_STORAGE_KEY = 'foret_foyer_orders_v1';

export default function App() {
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
          image: product.image,
        },
      ];
    });
  };

  const handleAddEuropeanSpecies = (row: EuropeanSpeciesRow) => {
    if (row.pricePerStereEur === null) return;

    if (row.linkedProductId) {
      const linked = PRODUCTS.find((p) => p.id === row.linkedProductId);
      if (linked) {
        handleAddToCart(linked, linked.defaultLength, 1);
        return;
      }
    }

    const length: WoodLength = '33 cm';
    const key = `euro-${row.id}__${length}`;
    const fallbackImage = PRODUCTS[0].image;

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
          unitLabel: 'par stère',
          length,
          unitPriceEur: row.pricePerStereEur as number,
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

  const handleCreateOrder = (customer: CustomerDetails): OrderRecord => {
    const subtotalEur = cartItems.reduce(
      (sum, item) => sum + item.unitPriceEur * item.quantity,
      0
    );
    const shippingEur =
      subtotalEur >= FREE_SHIPPING_THRESHOLD_EUR ? 0 : STANDARD_SHIPPING_EUR;
    const totalEur = subtotalEur + shippingEur;
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const reference = `FF-${new Date().getFullYear()}-${randomSuffix}`;

    const newOrder: OrderRecord = {
      reference,
      createdAtIso: new Date().toISOString(),
      customer,
      items: [...cartItems],
      subtotalEur,
      shippingEur,
      totalEur,
      paymentMethod: 'SEPA_IBAN',
      status: 'EN_ATTENTE_VIREMENT',
    };

    setSavedOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    return newOrder;
  };

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar cartCount={totalItemCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          onAddToCart={handleAddToCart}
          onSelectProduct={(product, length) => setModalState({ product, length })}
        />
        <WoodGuideAndPayment
          onAddToCart={handleAddToCart}
          onAddEuropeanSpecies={handleAddEuropeanSpecies}
          onOpenCart={() => setIsCartOpen(true)}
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
      />
    </div>
  );
}
