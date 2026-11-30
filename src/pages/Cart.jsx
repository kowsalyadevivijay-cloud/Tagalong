import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import useCart from "../hooks/useCart";
import QuantityStepper from "../components/QuantityStepper";
import Receipt from "../components/Receipt";
import { BagIcon, TrashIcon } from "../components/icons";
import { confetti } from "../utils/celebrate";
import formatPrice from "../utils/formatPrice";
import titleCase from "../utils/titleCase";

export default function Cart() {
  const { cart, totals, removeFromCart, clearCart } = useCart();

  const [order, setOrder] = useState(null);

  const [removingId, setRemovingId] = useState(null);

  function handlePlaceOrder() {
    setOrder({
      items: cart,
      totals: totals,
      number: "TG-" + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    });
    clearCart();
    window.scrollTo(0, 0);
    confetti();
    toast.success("Order placed! Enjoy your picks");
  }

  function handleRemove(id) {
    setRemovingId(id);
    setTimeout(() => {
      removeFromCart(id);
      setRemovingId(null);
      toast("Removed from cart");
    }, 250);
  }

  if (order) {
    return (
      <div className="mx-auto max-w-md px-5 py-10">
        <h1 className="text-3xl font-extrabold">Order placed</h1>
        <p className="mt-2 text-muted">
          Thanks for shopping with Tagalong! Your order summary is shown below.
        </p>

        <div className="mt-8">
          <Receipt items={order.items} totals={order.totals} paid orderNumber={order.number} orderDate={order.date} />
        </div>

        <Link to="/" className="btn-copper mt-8 inline-block rounded-full px-7 py-3 text-sm font-bold">
          Keep shopping
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-md px-5 py-16 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-paper-deep text-cocoa">
          <BagIcon className="h-12 w-12" />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold">Your cart is empty</h1>
        <p className="mt-2 text-muted">Add something you like and it will show up here with its total.</p>
        <Link to="/" className="btn-copper mt-6 inline-block rounded-full px-7 py-3 font-bold">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-4xl font-extrabold tracking-tight">Your cart</h1>
        <button onClick={clearCart} className="text-sm font-bold text-muted underline underline-offset-4 hover:text-berry">
          Empty cart
        </button>
      </div>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_24rem]">
        <ul className="divide-y-2 divide-dashed divide-cocoa/15 rounded-3xl bg-paper px-5 shadow-[0_10px_24px_-14px_rgb(60_35_20_/_0.4)] sm:px-7">
          {cart.map((item) => (
            <li
              key={item.id}
              className={`grid grid-cols-[84px_1fr] gap-4 py-6 sm:grid-cols-[96px_1fr_auto] ${item.id === removingId ? "animate-slide-out" : ""}`}
            >
              <Link to={`/product/${item.id}`} className="grid h-24 place-items-center rounded-2xl bg-white p-2">
                <img src={item.image} alt="" className="max-h-full max-w-full object-contain" />
              </Link>

              <div className="min-w-0">
                <h2 className="line-clamp-2 text-lg font-bold leading-snug">
                  <Link to={`/product/${item.id}`} className="hover:underline">
                    {item.title}
                  </Link>
                </h2>
                <p className="mt-0.5 text-sm text-muted">{titleCase(item.category)}</p>
                <p className="mt-1 text-sm font-semibold">{formatPrice(item.price)} each</p>
                <div className="mt-3">
                  <QuantityStepper item={item} />
                </div>
              </div>

              <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end">
                <p className="text-2xl font-extrabold text-cocoa">{formatPrice(item.price * item.quantity)}</p>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="flex items-center gap-1.5 rounded-full border-2 border-berry px-4 py-2 text-sm font-bold text-berry transition hover:bg-berry hover:text-white active:scale-95"
                >
                  <TrashIcon />
                  Remove from Cart
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-24">
          <Receipt items={cart} totals={totals}>
            <button
              onClick={handlePlaceOrder}
              className="btn-copper mt-6 w-full rounded-full py-3.5 font-sans text-base font-bold transition active:scale-[0.98]"
            >
              Place order
            </button>
          </Receipt>
        </aside>
      </div>
    </div>
  );
}
