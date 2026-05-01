import { useMemo, useReducer } from "react";

function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const item = action.item;
      const current = state[item.id];

      return {
        ...state,
        [item.id]: {
          item,
          quantity: current ? current.quantity + 1 : 1,
        },
      };
    }

    case "increment": {
      const current = state[action.id];
      if (!current) {
        return state;
      }

      return {
        ...state,
        [action.id]: { ...current, quantity: current.quantity + 1 },
      };
    }

    case "decrement": {
      const current = state[action.id];
      if (!current) {
        return state;
      }

      if (current.quantity === 1) {
        const nextState = { ...state };
        delete nextState[action.id];
        return nextState;
      }

      return {
        ...state,
        [action.id]: { ...current, quantity: current.quantity - 1 },
      };
    }

    case "remove": {
      const nextState = { ...state };
      delete nextState[action.id];
      return nextState;
    }

    case "clear":
      return {};

    default:
      return state;
  }
}

export function useCart() {
  const [state, dispatch] = useReducer(cartReducer, {});

  const items = useMemo(() => Object.values(state), [state]);
  const itemCount = useMemo(
    () => items.reduce((count, cartItem) => count + cartItem.quantity, 0),
    [items],
  );
  const subtotal = useMemo(
    () => items.reduce((sum, cartItem) => sum + cartItem.item.price * cartItem.quantity, 0),
    [items],
  );

  return {
    addItem: (item) => dispatch({ type: "add", item }),
    clearCart: () => dispatch({ type: "clear" }),
    decrementItem: (id) => dispatch({ type: "decrement", id }),
    incrementItem: (id) => dispatch({ type: "increment", id }),
    itemCount,
    items,
    removeItem: (id) => dispatch({ type: "remove", id }),
    subtotal,
  };
}
