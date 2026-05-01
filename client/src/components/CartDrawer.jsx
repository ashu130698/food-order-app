import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

export function CartDrawer({
  itemCount,
  items,
  onDecrement,
  onIncrement,
  onRemove,
  subtotal,
}) {
  return (
    <aside className="cart-panel" aria-label="Cart">
      <div className="panel-heading">
        <div>
          <span className="section-kicker">Your cart</span>
          <h2>Order summary</h2>
        </div>
        <span className="cart-count" aria-label={`${itemCount} items in cart`}>
          <ShoppingCart size={18} aria-hidden="true" />
          {itemCount}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="empty-cart">Add items from the menu to begin checkout.</p>
      ) : (
        <div className="cart-list">
          {items.map(({ item, quantity }) => (
            <div className="cart-row" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span>${item.price.toFixed(2)} each</span>
              </div>
              <div className="quantity-controls" aria-label={`${item.name} quantity`}>
                <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => onDecrement(item.id)}>
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span>{quantity}</span>
                <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onIncrement(item.id)}>
                  <Plus size={16} aria-hidden="true" />
                </button>
                <button className="remove-button" type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}>
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="subtotal-row">
        <span>Subtotal</span>
        <strong>${subtotal.toFixed(2)}</strong>
      </div>
    </aside>
  );
}
