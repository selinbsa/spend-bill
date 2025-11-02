import { toDollars } from "../utils/money";

export default function Receipt({ products, cart, totalSpent }) {
  const lines = products
    .filter((p) => (cart[p.id] || 0) > 0)
    .map((p) => ({
      id: p.id,
      name: p.name,
      qty: cart[p.id],
      lineTotal: (cart[p.id] || 0) * p.price,
    }));

  if (lines.length === 0) return null;

  return (
    <section className="receipt">
      <h2>Your Receipt</h2>
      <ul>
        {lines.map((l) => (
          <li key={l.id}>
            <span className="left">
              {l.name} <em>x{l.qty}</em>
            </span>
            <span className="right">{toDollars(l.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <hr />
      <div className="total">
        <span>TOTAL</span>
        <strong>{toDollars(totalSpent)}</strong>
      </div>
    </section>
  );
}
