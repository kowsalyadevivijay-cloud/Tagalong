import toast from "react-hot-toast";
import useCart from "../hooks/useCart";
import flyToCart from "../utils/flyToCart";
import { sparkle } from "../utils/celebrate";

const addMessages = ["Added to cart", "Nice pick! Added to cart", "Bagged it! Added to cart", "Great choice! Added to cart"];

export default function AddToCartButton({ product, variant = "card", className = "" }) {
  const { isInCart, addToCart, removeFromCart } = useCart();
  const inCart = isInCart(product.id);

  function handleClick(event) {
    if (inCart) {
      removeFromCart(product.id);
      toast("Removed from cart");
    } else {
      addToCart(product);
      flyToCart(event.currentTarget, product.image);
      sparkle(event.currentTarget);
      toast.success(addMessages[Math.floor(Math.random() * addMessages.length)]);
    }
  }

  let label = inCart ? "Remove from Cart" : "Add to Cart";
  if (variant === "quick") {
    label = inCart ? "REMOVE" : "QUICK ADD";
  }

  let size = "px-2.5 py-2 text-[0.78rem]";
  if (variant === "quick") size = "px-2 py-1.5 text-[0.65rem] tracking-wider";
  if (variant === "large") size = "px-7 py-3 text-base";

  const color = inCart
    ? "border-2 border-berry text-berry hover:bg-berry hover:text-white"
    : "btn-copper border-2 border-transparent";

  return (
    <button
      onClick={handleClick}
      className={`rounded-full font-bold transition active:scale-95 ${size} ${color} ${className}`}
    >
      {label}
    </button>
  );
}
