import { useMemo, useState } from "react";
import ProductList from "./components/ProductList";
import Receipt from "./components/Receipt";
import { PRODUCTS } from "./data/products";
import { toDollars } from "./utils/money";
import "./index.css";

const INITIAL_BALANCE_CENTS = 100_000_000_000 * 100; // 100B$

export default function App() {
  // bakiye ve sepet durumları
  const [balance, setBalance] = useState(INITIAL_BALANCE_CENTS);
  const [cart, setCart] = useState({}); // { [productId]: quantity }

  // Toplam harcama (receipt için)
  const totalSpent = useMemo(() => {
    return PRODUCTS.reduce((sum, p) => sum + (cart[p.id] || 0) * p.price, 0);
  }, [cart]);

  // Buton durumları
  const canBuy = (p) => balance >= p.price;
  const canSell = (p) => (cart[p.id] || 0) > 0;

  // İşlemler
  const handleBuy = (p) => {
    if (!canBuy(p)) return;
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    setBalance((b) => b - p.price);
  };

  const handleSell = (p) => {
    if (!canSell(p)) return;
    setCart((c) => {
      const nextQty = (c[p.id] || 0) - 1;
      const next = { ...c };
      if (nextQty <= 0) delete next[p.id];
      else next[p.id] = nextQty;
      return next;
    });
    setBalance((b) => b + p.price);
  };

  return (
    <div className="app">
      <header className="balance-bar">
        <h1>{toDollars(balance)}</h1>
      </header>

      <ProductList
        products={PRODUCTS}
        cart={cart}
        onBuy={handleBuy}
        onSell={handleSell}
        canBuy={canBuy}
        canSell={canSell}
      />

      <Receipt products={PRODUCTS} cart={cart} totalSpent={totalSpent} />
    </div>
  );
}
