import { useState, useEffect } from "react";
import { CartContext } from "./CartContext";

const DISCOUNT_PERCENT = 10;
const MAX_QUANTITY = 10;

function getSavedCart() {
  try {
    const saved = localStorage.getItem("tagalong-cart");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(getSavedCart);

  useEffect(() => {
    localStorage.setItem("tagalong-cart", JSON.stringify(cart));
  }, [cart]);

  function isInCart(id) {
    return cart.some((item) => item.id === id);
  }

  function addToCart(product) {
    if (isInCart(product.id)) return;
    setCart((oldCart) => [...oldCart, { ...product, quantity: 1 }]);
  }

  function removeFromCart(id) {
    setCart((oldCart) => oldCart.filter((item) => item.id !== id));
  }

  function increaseQty(id) {
    setCart((oldCart) =>
      oldCart.map((item) => {
        if (item.id === id && item.quantity < MAX_QUANTITY) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      })
    );
  }

  function decreaseQty(id) {
    setCart((oldCart) =>
      oldCart.map((item) => {
        if (item.id === id && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      })
    );
  }

  function clearCart() {
    setCart([]);
  }

  let itemCount = 0;
  let subtotalCents = 0;
  cart.forEach((item) => {
    itemCount += item.quantity;
    subtotalCents += Math.round(item.price * 100) * item.quantity;
  });
  const discountCents = Math.round((subtotalCents * DISCOUNT_PERCENT) / 100);

  const totals = {
    itemCount: itemCount,
    subtotal: subtotalCents / 100,
    discount: discountCents / 100,
    total: (subtotalCents - discountCents) / 100,
  };

  const value = {
    cart,
    totals,
    isInCart,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
