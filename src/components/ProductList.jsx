import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  cart,
  onBuy,
  onSell,
  canBuy,
  canSell,
}) {
  return (
    <section className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          qty={cart[p.id] || 0}
          onBuy={() => onBuy(p)}
          onSell={() => onSell(p)}
          canBuy={canBuy(p)}
          canSell={canSell(p)}
        />
      ))}
    </section>
  );
}
