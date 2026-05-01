import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { createOrder } from "../services/api";

const emptyForm = {
  name: "",
  address: "",
  phone: "",
};

function validateForm(form, cartItems) {
  if (cartItems.length === 0) {
    return "Add at least one item to your cart.";
  }

  if (!form.name.trim()) {
    return "Name is required.";
  }

  if (!form.address.trim()) {
    return "Address is required.";
  }

  if (!/^\d{10}$/.test(form.phone.trim())) {
    return "Phone number must be 10 digits.";
  }

  return "";
}

export function CheckoutForm({ cartItems, onOrderPlaced, onClearCart }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationError = validateForm(form, cartItems);

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const payload = {
        customer: {
          name: form.name.trim(),
          address: form.address.trim(),
          phone: form.phone.trim(),
        },
        items: cartItems.map(({ item, quantity }) => ({
          id: item.id,
          quantity,
        })),
      };
      const data = await createOrder(payload);
      onOrderPlaced(data.order);
      onClearCart();
      setForm(emptyForm);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit} noValidate>
      <div className="panel-heading">
        <div>
          <span className="section-kicker">Checkout</span>
          <h2>Delivery details</h2>
        </div>
      </div>

      <label>
        Name
        <input name="name" value={form.name} onChange={updateField} placeholder="Your name" />
      </label>
      <label>
        Address
        <textarea name="address" value={form.address} onChange={updateField} placeholder="Delivery address" rows="3" />
      </label>
      <label>
        Phone number
        <input name="phone" value={form.phone} onChange={updateField} inputMode="numeric" placeholder="10-digit phone" />
      </label>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button className="primary-button" type="submit" disabled={isSubmitting}>
        <CheckCircle2 size={18} aria-hidden="true" />
        {isSubmitting ? "Placing order..." : "Place order"}
      </button>
    </form>
  );
}
