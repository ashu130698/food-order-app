import { MenuList } from "./components/MenuList";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutForm } from "./components/CheckoutForm";
import { OrderStatus } from "./components/OrderStatus";
import { useCart } from "./hooks/useCart";
import { useState } from "react";

export default function App() {
  const cart = useCart();
  const [lastOrder, setLastOrder] = useState(null);

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <span className="section-kicker">Order Management</span>
          <h1>Food delivery checkout</h1>
          <p>Browse the menu, build a cart, enter delivery details, and track the order status.</p>
        </div>
        <div className="header-total">
          <span>Cart total</span>
          <strong>${cart.subtotal.toFixed(2)}</strong>
        </div>
      </header>

      <div className="workspace-grid">
        <div className="menu-column">
          <MenuList onAddItem={cart.addItem} />
        </div>
        <div className="side-column">
          <CartDrawer
            itemCount={cart.itemCount}
            items={cart.items}
            onDecrement={cart.decrementItem}
            onIncrement={cart.incrementItem}
            onRemove={cart.removeItem}
            subtotal={cart.subtotal}
          />
          <CheckoutForm
            cartItems={cart.items}
            onClearCart={cart.clearCart}
            onOrderPlaced={setLastOrder}
          />
          <OrderStatus order={lastOrder} />
        </div>
      </div>
    </main>
  );
}
