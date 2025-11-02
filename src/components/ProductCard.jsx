import { toDollars } from "../utils/money";

export default function ProductCard({
  product,
  qty,
  onBuy,
  onSell,
  canBuy,
  canSell,
}) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p className="price">{toDollars(product.price)}</p>

      <div className="actions">
        <button onClick={onSell} disabled={!canSell}>
          Sell
        </button>
        <input type="number" readOnly value={qty || 0} min="0" />
        <button onClick={onBuy} disabled={!canBuy}>
          Buy
        </button>
      </div>
    </div>
  );
}
