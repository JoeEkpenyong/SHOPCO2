import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

const money = (amount) => "$" + amount.toLocaleString("en-US");

function Cart() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("shopco-cart");
    const existingItems = saved === null ? [] : JSON.parse(saved);
    if (existingItems.length > 0) return existingItems;

    return [
      {
        id: 1,
        name: "Gradient Graphic T-shirt",
        price: 14500,
        image: "/assets/images/image 7.png",
        size: "Large",
        color: "White",
        quantity: 1,
      },
      {
        id: 5,
        name: "Checkered Shirt",
        price: 22000,
        image: "/assets/images/image 7-1.png",
        size: "Medium",
        color: "Red",
        quantity: 1,
      },
      {
        id: 4,
        name: "Skinny Fit Jeans",
        price: 16000,
        image: "/assets/images/image 10.png",
        size: "Large",
        color: "Blue",
        quantity: 1,
      },
    ];
  });
  const [promo, setPromo] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");

  useEffect(() => { localStorage.setItem("shopco-cart", JSON.stringify(items)); }, [items]);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const delivery = items.length ? 1500 : 0;
  const total = subtotal - discount + delivery;

  const changeQuantity = (id, size, color, amount) => setItems((current) => current.map((item) =>
    item.id === id && item.size === size && item.color === color ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
  ));
  const removeItem = (id, size, color) => setItems((current) => current.filter((item) => !(item.id === id && item.size === size && item.color === color)));
  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "SHOP20") { setDiscountApplied(true); setPromoMessage("20% discount applied."); }
    else { setDiscountApplied(false); setPromoMessage("Enter a valid code. Try SHOP20."); }
  };

  return (
    <main id="main-content" className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8">
      <nav aria-label="Breadcrumb" className="mb-7 text-sm text-gray-500"><Link to="/" className="hover:text-black">Home</Link><span aria-hidden="true" className="px-2">›</span><span aria-current="page" className="text-black">Cart</span></nav>
      <h1 className="mb-7 text-4xl font-black uppercase tracking-tight sm:text-5xl">Your Cart</h1>
      {items.length === 0 ? <div className="rounded-2xl border border-gray-200 px-6 py-16 text-center"><h2 className="text-2xl font-bold">Your cart is empty</h2><p className="mt-2 text-gray-500">Looks like you haven't added anything yet.</p><Link to="/shop" className="mt-6 inline-flex rounded-full bg-black px-8 py-4 text-sm text-white">Continue Shopping</Link></div> :
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(340px,1fr)]">
          <section className="rounded-2xl border border-gray-200 px-5 sm:px-6">
            {items.map((item, index) => <article key={`${item.id}-${item.size}-${item.color}`} className={`flex gap-4 py-5 sm:gap-5 ${index < items.length - 1 ? "border-b border-gray-200" : ""}`}>
              <Link to={`/product/${item.id}`} className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f0f0f0] sm:h-32 sm:w-28"><img src={item.image} alt={item.name} className="h-full w-full object-cover" /></Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row">
                <div className="min-w-0"><h2 className="pr-2 text-base font-semibold sm:text-lg">{item.name}</h2><p className="mt-1 text-xs text-gray-600">Size: <span className="text-gray-400">{item.size || "Large"}</span></p><p className="mt-1 text-xs text-gray-600">Color: <span className="text-gray-400">{item.color || "White"}</span></p><p className="mt-3 text-xl font-bold">{money(item.price)}</p></div>
                <div className="flex items-end justify-between sm:flex-col sm:items-end"><button type="button" aria-label={`Remove ${item.name} from cart`} onClick={() => removeItem(item.id, item.size, item.color)} aria-label={`Remove ${item.name}`} className="inline-flex items-center justify-center"><img src="/assets/vectors/Vector%20(delete).svg" alt="" aria-hidden="true" className="h-5 w-[18px]" /></button><div className="flex items-center rounded-full bg-[#f0f0f0] px-3 py-2"><button onClick={() => changeQuantity(item.id, item.size, item.color, -1)} aria-label={`Decrease quantity for ${item.name}`} className="px-2 text-lg">−</button><span className="min-w-6 text-center text-sm">{item.quantity}</span><button onClick={() => changeQuantity(item.id, item.size, item.color, 1)} aria-label={`Increase quantity for ${item.name}`} className="px-2 text-lg">+</button></div></div>
              </div>
            </article>)}
          </section>
          <aside className="rounded-2xl border border-gray-200 p-5 sm:p-6">
            <h2 className="mb-6 text-2xl font-bold">Order Summary</h2>
            <div className="space-y-4 text-sm sm:text-base"><div className="flex justify-between"><span className="text-gray-500">Subtotal</span><strong>{money(subtotal)}</strong></div><div className="flex justify-between"><span className="text-gray-500">Discount {discountApplied ? "(−20%)" : ""}</span><strong className={discount ? "text-red-500" : ""}>{discount ? `−${money(discount)}` : money(0)}</strong></div><div className="flex justify-between"><span className="text-gray-500">Delivery Fee</span><strong>{money(delivery)}</strong></div></div>
            <div className="my-5 border-t border-gray-200" /><div className="flex justify-between text-lg"><span>Total</span><strong className="text-xl">{money(total)}</strong></div>
            <div className="mt-6 flex gap-2"><label className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-[#f0f0f0] px-4"><span className="sr-only">Promo code</span><img src="/assets/vectors/Vector%20(tag).svg" alt="" aria-hidden="true" className="h-[21px] w-[21px] shrink-0" /><input value={promo} onChange={(event) => setPromo(event.target.value)} placeholder="Add promo code" className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-gray-400" /></label><button type="button" onClick={applyPromo} className="rounded-full bg-black px-6 text-sm text-white">Apply</button></div>
            {promoMessage && <p role="status" aria-live="polite" className={`mt-2 text-xs ${discountApplied ? "text-green-700" : "text-red-500"}`}>{promoMessage}</p>}
            <button onClick={() => alert("Checkout will be available soon.")} className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-medium text-white hover:bg-gray-800">Go to Checkout <span className="text-xl">→</span></button>
          </aside>
        </div>
      }
    </main>
  );
}

export default Cart;
