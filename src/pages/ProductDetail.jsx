import { useState } from "react";
import { Link, useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Gradient Graphic T-shirt", price: 14500, oldPrice: 18000, category: "Casual", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85", description: "A relaxed everyday tee with a bold graphic finish. Made from soft, breathable cotton for comfort that lasts all day.", color: "White" },
  { id: 2, name: "Checked Shirt", price: 18000, oldPrice: 22000, category: "Formal", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85", description: "A timeless checked shirt that brings a smart, easy finish to your everyday wardrobe.", color: "Red" },
  { id: 3, name: "Skinny Fit Jeans", price: 24000, oldPrice: 30000, category: "Casual", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=85", description: "A modern slim silhouette with a comfortable feel and versatile blue denim wash.", color: "Blue" },
  { id: 4, name: "Sleeve Striped T-shirt", price: 16000, oldPrice: 20000, category: "Casual", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=1000&q=85", description: "A soft striped tee that is easy to pair with your favourite casual pieces.", color: "Green" },
];

const money = (amount) => `₦${amount.toLocaleString("en-NG")}`;

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id)) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("Large");
  const [color, setColor] = useState(product.color);
  const [activeTab, setActiveTab] = useState("details");
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    const currentCart = JSON.parse(localStorage.getItem("shopco-cart") || "[]");
    const existing = currentCart.find((item) => item.id === product.id && item.size === size && item.color === color);
    const nextCart = existing
      ? currentCart.map((item) => item === existing ? { ...item, quantity: item.quantity + quantity } : item)
      : [...currentCart, { ...product, size, color, quantity }];
    localStorage.setItem("shopco-cart", JSON.stringify(nextCart));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <main className="mx-auto max-w-7xl px-5 pb-20 pt-8 sm:px-8">
      <p className="mb-7 text-sm text-gray-500"><Link to="/">Home</Link><span className="px-2">›</span><Link to="/shop">Shop</Link><span className="px-2">›</span><span className="text-black">{product.name}</span></p>
      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <div className="grid gap-3 sm:grid-cols-[100px_minmax(0,1fr)]">
          <div className="order-2 grid grid-cols-3 gap-3 sm:order-1 sm:grid-cols-1">
            {[product.image, product.image, product.image].map((image, index) => <button key={index} className={`overflow-hidden rounded-2xl bg-[#f0f0f0] ${index === 0 ? "ring-2 ring-black" : ""}`}><img src={image} alt={`${product.name} view ${index + 1}`} className="h-24 w-full object-cover sm:h-32" /></button>)}
          </div>
          <div className="order-1 overflow-hidden rounded-2xl bg-[#f0f0f0] sm:order-2"><img src={product.image} alt={product.name} className="h-full min-h-[360px] max-h-[620px] w-full object-cover" /></div>
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase leading-tight sm:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm"><span className="tracking-wide text-amber-500">★★★★★</span><span>4.5/5</span></div>
          <div className="mt-4 flex items-center gap-3"><p className="text-3xl font-bold">{money(product.price)}</p><p className="text-xl text-gray-400 line-through">{money(product.oldPrice)}</p><span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-500">-20%</span></div>
          <p className="mt-5 border-b border-gray-200 pb-6 text-sm leading-7 text-gray-600">{product.description}</p>
          <div className="border-b border-gray-200 py-5"><h2 className="mb-4 text-sm text-gray-500">Select Colors</h2><div className="flex gap-3">{[{ name: "White", color: "#f4f4f4" }, { name: "Black", color: "#171717" }, { name: "Olive", color: "#64734b" }, { name: "Blue", color: "#243d63" }].map((item) => <button key={item.name} title={item.name} onClick={() => setColor(item.name)} className={`flex h-10 w-10 items-center justify-center rounded-full border ${color === item.name ? "border-black ring-2 ring-gray-300" : "border-gray-200"}`} style={{ backgroundColor: item.color }}>{color === item.name && <span className={item.name === "White" ? "text-black" : "text-white"}>✓</span>}</button>)}</div></div>
          <div className="border-b border-gray-200 py-5"><h2 className="mb-4 text-sm text-gray-500">Choose Size</h2><div className="flex flex-wrap gap-2">{["Small", "Medium", "Large", "XL"].map((item) => <button key={item} onClick={() => setSize(item)} className={`rounded-full px-5 py-3 text-sm ${size === item ? "bg-black text-white" : "bg-[#f0f0f0] text-gray-600"}`}>{item}</button>)}</div></div>
          <div className="flex flex-wrap gap-3 pt-6"><div className="flex items-center rounded-full bg-[#f0f0f0] px-4"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-2 py-3 text-xl">−</button><span className="min-w-8 text-center">{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)} className="px-2 py-3 text-xl">+</button></div><button onClick={addToCart} className="min-w-[180px] flex-1 rounded-full bg-black px-6 py-4 text-sm font-medium text-white hover:bg-gray-800">{added ? "Added to Cart ✓" : "Add to Cart"}</button></div>
          {added && <p className="mt-3 text-sm text-green-700">Your item has been added. <Link to="/cart" className="font-semibold underline">View cart</Link></p>}
        </div>
      </div>

      <section className="mt-20">
        <div className="grid grid-cols-3 border-b border-gray-200 text-center text-sm sm:text-base">{[{ id: "details", label: "Product Details" }, { id: "reviews", label: "Rating & Reviews" }, { id: "faqs", label: "FAQs" }].map((tab) => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`border-b-2 py-4 ${activeTab === tab.id ? "border-black font-semibold" : "border-transparent text-gray-500"}`}>{tab.label}</button>)}</div>
        {activeTab === "details" && <div className="py-8"><h2 className="text-xl font-bold">Product details</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">{product.description} Designed to be a versatile addition to your wardrobe.</p></div>}
        {activeTab === "reviews" && <div className="grid gap-4 py-8 sm:grid-cols-2"><article className="rounded-2xl border border-gray-200 p-5"><p className="text-amber-500">★★★★★</p><h3 className="mt-2 font-semibold">Great quality!</h3><p className="mt-2 text-sm leading-6 text-gray-600">The fit is comfortable and the material feels great. Would recommend.</p><p className="mt-3 text-xs text-gray-400">Verified customer</p></article><article className="rounded-2xl border border-gray-200 p-5"><p className="text-amber-500">★★★★★</p><h3 className="mt-2 font-semibold">Just what I wanted</h3><p className="mt-2 text-sm leading-6 text-gray-600">Looks just like the pictures and arrived in good condition.</p><p className="mt-3 text-xs text-gray-400">Verified customer</p></article></div>}
        {activeTab === "faqs" && <div className="space-y-4 py-8"><details className="border-b border-gray-200 pb-4"><summary className="cursor-pointer font-semibold">How do I choose the right size?</summary><p className="mt-3 text-sm text-gray-600">Use the size options above and choose the fit you normally wear.</p></details><details className="border-b border-gray-200 pb-4"><summary className="cursor-pointer font-semibold">Can I return this item?</summary><p className="mt-3 text-sm text-gray-600">Please review the store return policy before placing your order.</p></details></div>}
      </section>
      <section className="mt-10"><h2 className="mb-7 text-center text-3xl font-black uppercase sm:text-4xl">You might also like</h2><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => <Link key={item.id} to={`/product/${item.id}`}><img src={item.image} alt={item.name} className="aspect-[4/5] w-full rounded-2xl bg-[#f0f0f0] object-cover" /><h3 className="mt-3 text-sm font-semibold sm:text-base">{item.name}</h3><p className="mt-1 font-bold">{money(item.price)}</p></Link>)}</div></section>
    </main>
  );
}

export default ProductDetail;
