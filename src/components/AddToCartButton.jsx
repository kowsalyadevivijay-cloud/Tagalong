import toast from "react-hot-toast";
import useCart from "../hooks/useCart";
import flyToCart from "../utils/flyToCart";
import { BagIcon, TrashIcon } from "./icons";

export default function AddToCartButton({ product, variant = "card", className = "" }) {
  const { isInCart, addToCart, removeFromCart } = useCart();
  const alreadyInCart = isInCart(product.id);

  function handleButtonClick(event) {
    if (alreadyInCart) {
      removeFromCart(product.id);
      toast("Removed from cart");
      return;
    }

    addToCart(product);
    flyToCart(event.currentTarget, product.image);
    toast.success("Added to cart");
  }

  let buttonText = "Add to Cart";
  if (variant === "quick") {
    buttonText = alreadyInCart ? "REMOVE" : "QUICK ADD";
  } else if (alreadyInCart) {
    buttonText = "Remove from Cart";
  }

  let sizeClasses = "h-9 w-full px-3 text-[0.76rem]";
  if (variant === "quick") {
    sizeClasses = "px-2 py-1.5 text-[0.65rem] tracking-wider";
  } else if (variant === "large") {
    sizeClasses = "px-7 py-3 text-base";
  }

  const stateClasses = alreadyInCart
    ? "border-2 border-berry bg-berry/5 text-berry hover:bg-berry hover:text-white"
    : "btn-copper border-2 border-transparent hover:-translate-y-0.5 hover:shadow-md";

  return (
    <button
      type="button"
      onClick={handleButtonClick}
      className={`group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-bold transition-all duration-200 active:scale-95 ${sizeClasses} ${stateClasses} ${className}`}
    >
      {variant !== "quick" && alreadyInCart && <TrashIcon className="h-3.5 w-3.5 shrink-0" />}
      {variant !== "quick" && !alreadyInCart && (
        <BagIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
      )}
      <span>{buttonText}</span>
    </button>
  );
}