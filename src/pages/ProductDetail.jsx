import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export const products = [
  {
    id: 1,
    name: "Gradient Graphic T-shirt",
    price: 14500,
    oldPrice: 18000,
    rating: 4.5,
    reviews: 120,
    category: "Casual",
    image: "/assets/images/image 7.png",
    description: "A relaxed everyday tee with a bold graphic finish. Made from soft, breathable cotton for comfort that lasts all day.",
    color: "White",
  },
  {
    id: 2,
    name: "Checked Shirt",
    price: 18000,
    oldPrice: 22000,
    rating: 4.5,
    reviews: 48,
    category: "Formal",
    image: "/assets/images/image 9.png",
    description: "A timeless checked shirt that brings a smart, easy finish to your everyday wardrobe.",
    color: "Red",
  },
  {
    id: 3,
    name: "Skinny Fit Jeans",
    price: 24000,
    oldPrice: 30000,
    rating: 3.5,
    reviews: 65,
    category: "Casual",
    image: "/assets/images/image 8.png",
    description: "A modern slim silhouette with a comfortable feel and versatile blue denim wash.",
    color: "Blue",
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    price: 16000,
    oldPrice: 20000,
    rating: 4.5,
    reviews: 55,
    category: "Casual",
    image: "/assets/images/image 10.png",
    description: "A soft striped tee that is easy to pair with your favourite casual pieces.",
    color: "Green",
  },
  {
    id: 5,
    name: "Vertical Striped Shirt",
    price: 21200,
    oldPrice: 23200,
    rating: 5,
    reviews: 45,
    category: "Casual",
    image: "/assets/images/image 7-1.png",
    description: "A smart vertical striped shirt with a clean, modern fit.",
    color: "Blue",
  },
  {
    id: 6,
    name: "Courage Graphic T-shirt",
    price: 14500,
    oldPrice: 18000,
    rating: 4,
    reviews: 32,
    category: "Casual",
    image: "/assets/images/image 8-1.png",
    description: "A comfortable graphic T-shirt with a relaxed fit and a distinctive everyday look.",
    color: "Olive",
  },
  {
    id: 7,
    name: "Loose Fit Bermuda Shorts",
    price: 8000,
    rating: 3.5,
    reviews: 21,
    category: "Casual",
    image: "/assets/images/image 9-1.png",
    description: "Easy-going shorts designed for relaxed days and effortless styling.",
    color: "Black",
  },
  {
    id: 8,
    name: "Faded Skinny Jeans",
    price: 21000,
    rating: 4.5,
    reviews: 37,
    category: "Casual",
    image: "/assets/images/image 10-1.png",
    description: "Classic skinny jeans with a faded wash and a comfortable everyday fit.",
    color: "Blue",
  },
];

const reviews = [
  {
    name: "Alex K.",
    date: "August 14, 2026",
    title: "Great quality and fit",
    body: "The fabric feels really good and the fit is just right. It looks even better in person. Definitely worth it!",
  },
  {
    name: "Sarah M.",
    date: "August 12, 2026",
    title: "Really comfortable",
    body: "I love the material and the way this T-shirt sits. The colour is exactly what I expected.",
  },
  {
    name: "James L.",
    date: "August 10, 2026",
    title: "Good value",
    body: "A great addition to my everyday wardrobe. The quality is impressive for the price.",
  },
  {
    name: "Emily R.",
    date: "August 8, 2026",
    title: "Would recommend",
    body: "The product matches the pictures and arrived in good condition. I would happily order again.",
  },
];

const money = (amount) => "$" + amount.toLocaleString("en-US");

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id)) || products[5];
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("Large");
  const [color, setColor] = useState(product.color);
  const [activeImage, setActiveImage] = useState(product.image);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("details");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [id]);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [added, setAdded] = useState(false);

  const gallery = [product.image, product.image, product.image];
  const addToCart = () => {
    const currentCart = JSON.parse(localStorage.getItem("shopco-cart") || "[]");
    const existing = currentCart.find(
      (item) => item.id === product.id && item.size === size && item.color === color
    );
    const nextCart = existing
      ? currentCart.map((item) =>
          item === existing ? { ...item, quantity: item.quantity + quantity } : item
        )
      : [...currentCart, { ...product, size, color, quantity }];
    localStorage.setItem("shopco-cart", JSON.stringify(nextCart));
    setAdded(true);
  };

  return (
    <main id="main-content" className="mx-auto max-w-7xl px-5 pb-20 pt-6 sm:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-black/50">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-black">Shop</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-black">{product.category}</Link>
        <span>/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <section className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="grid items-stretch gap-3 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-3 lg:gap-4">
          <div className="order-2 grid grid-cols-3 gap-3 sm:order-1 sm:grid-cols-1 sm:grid-rows-3 sm:gap-5">
            {gallery.map((image, index) => (
              <button
                key={index}
                type="button"
                onClick={() => { setActiveImage(image); setActiveImageIndex(index); }}
                aria-label={`Show product image ${index + 1}`}
                className={`aspect-square w-full overflow-hidden rounded-2xl bg-[#f0f0f0] p-2 transition sm:aspect-[3/4] sm:p-2.5 ${activeImageIndex === index ? "ring-2 ring-black" : "hover:ring-1 hover:ring-black/30"}`}
              >
                <img src={image} alt="" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
          <div className="order-1 flex aspect-[0.87/1] min-h-[390px] items-center justify-center overflow-hidden rounded-2xl bg-[#f0f0f0] p-5 sm:order-2 sm:min-h-[560px] sm:p-7 lg:p-8">
            <img src={activeImage} alt={product.name} className="h-full max-h-[620px] w-full object-contain" />
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="font-display text-3xl uppercase leading-[1.08] sm:text-4xl lg:text-[40px]">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="tracking-[0.12em] text-[#f0b400]" aria-label={`${product.rating} out of 5 stars`}>★★★★★</span>
            <span>{product.rating}/5</span>
            <span className="text-black/40">({product.reviews} Reviews)</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold">{money(product.price)}</span>
            {product.oldPrice && <span className="text-2xl font-bold text-black/30 line-through">{money(product.oldPrice)}</span>}
            {product.oldPrice && <span className="rounded-full bg-[#ffebeb] px-3 py-1 text-xs font-medium text-[#ff3333]">-{Math.round((1 - product.price / product.oldPrice) * 100)}%</span>}
          </div>
          <p className="mt-5 border-b border-black/10 pb-6 text-sm leading-7 text-black/60">{product.description}</p>

          <div className="border-b border-black/10 py-5">
            <h2 className="mb-4 text-sm text-black/60">Select Colors</h2>
            <div className="flex gap-3">
              {[{ name: "Olive", color: "#4F4631" }, { name: "Forest Green", color: "#314F4A" }, { name: "Navy", color: "#31344F" }].map((item) => (
                <button key={item.name} type="button" title={item.name} aria-label={item.name} aria-pressed={color === item.name} onClick={() => setColor(item.name)} className={`flex h-10 w-10 items-center justify-center rounded-full border border-black/10 ${color === item.name ? "ring-2 ring-black ring-offset-2" : ""}`} style={{ backgroundColor: item.color }}>
                  {color === item.name && <span className={item.name === "White" ? "text-black" : "text-white"}>✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="border-b border-black/10 py-5">
            <h2 className="mb-4 text-sm text-black/60">Choose Size</h2>
            <div className="flex flex-wrap gap-2">
              {["Small", "Medium", "Large", "X-Large"].map((item) => (
                <button key={item} type="button" aria-pressed={size === item} onClick={() => setSize(item)} className={`rounded-full px-5 py-3 text-sm transition ${size === item ? "bg-black text-white" : "bg-[#f0f0f0] text-black/60 hover:bg-[#e5e5e5]"}`}>{item}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <div className="flex h-14 shrink-0 items-center rounded-full bg-[#f0f0f0] px-4">
              <button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="px-2 text-2xl">−</button>
              <output aria-live="polite" aria-label="Selected quantity" className="min-w-8 text-center text-sm font-medium">{quantity}</output>
              <button type="button" aria-label={`Increase quantity of ${product.name}`} onClick={() => setQuantity((value) => value + 1)} className="px-2 text-2xl">+</button>
            </div>
            <button type="button" onClick={addToCart} className="h-14 flex-1 rounded-full bg-black px-5 text-sm font-semibold text-white transition hover:bg-black/80">
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
          </div>
          {added && <p className="mt-3 text-sm text-green-700">Added to your cart. <Link to="/cart" className="font-semibold underline">View cart</Link></p>}
        </div>
      </section>

      <section className="mt-16 sm:mt-24">
        <div role="tablist" aria-label="Product information" onKeyDown={(event) => { const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]')); const current = tabs.indexOf(document.activeElement); let next = current; if (event.key === "ArrowRight") next = (current + 1) % tabs.length; else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length; else if (event.key === "Home") next = 0; else if (event.key === "End") next = tabs.length - 1; else return; event.preventDefault(); tabs[next].focus(); tabs[next].click(); }} className="grid grid-cols-3 border-b border-black/10 text-center">
          {[
            { id: "details", label: "Product Details" },
            { id: "reviews", label: "Rating & Reviews" },
            { id: "faqs", label: "FAQs" },
          ].map((tab) => (
            <button key={tab.id} id={`tab-${tab.id}`} role="tab" aria-selected={activeTab === tab.id} aria-controls={`panel-${tab.id}`} tabIndex={activeTab === tab.id ? 0 : -1} type="button" onClick={() => setActiveTab(tab.id)} className={`border-b-2 px-1 py-4 text-sm sm:text-base ${activeTab === tab.id ? "border-black font-medium text-black" : "border-transparent text-black/50"}`}>{tab.label}</button>
          ))}
        </div>

        {activeTab === "details" && (
          <div id="panel-details" role="tabpanel" aria-labelledby="tab-details" tabIndex={0} className="py-8">
            <h2 className="text-xl font-bold">Product details</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-black/60">{product.description} Designed to be a versatile addition to your wardrobe.</p>
          </div>
        )}
        {activeTab === "reviews" && (
          <div id="panel-reviews" role="tabpanel" aria-labelledby="tab-reviews" tabIndex={0} className="py-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold">All Reviews <span className="text-sm font-normal text-black/40">({product.reviews})</span></h2>
              <span className="text-xs text-black/50 sm:text-sm">Latest <span className="ml-1">⌄</span></span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(showAllReviews ? reviews : reviews.slice(0, 2)).map((review) => (
                <article key={review.name} className="rounded-2xl border border-black/10 p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="tracking-[0.12em] text-[#f0b400]">★★★★★</span>
                    <span className="text-xl leading-none text-black/30">•••</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <h3 className="font-normal">{review.name}</h3>
                    <img src="/assets/vectors/Vector (13).svg" alt="Verified customer" className="h-4 w-4" />
                  </div>
                  <p className="mt-2 font-normal">{review.title}</p>
                  <p className="mt-2 text-sm leading-6 text-black/60">“{review.body}”</p>
                  <p className="mt-4 text-xs font-normal text-black/40">Posted on {review.date}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button type="button" onClick={() => setShowAllReviews((value) => !value)} className="rounded-full border border-black/10 px-8 py-3 text-sm font-medium transition hover:bg-black hover:text-white">
                {showAllReviews ? "Show Less" : "Load More Reviews"}
              </button>
            </div>
          </div>
        )}
        {activeTab === "faqs" && (
          <div id="panel-faqs" role="tabpanel" aria-labelledby="tab-faqs" tabIndex={0} className="space-y-4 py-8">
            <details className="border-b border-black/10 pb-4"><summary className="cursor-pointer font-semibold">How do I choose the right size?</summary><p className="mt-3 text-sm leading-6 text-black/60">Use the size options above and choose the fit you normally wear. If you are between sizes, consider choosing the larger size.</p></details>
            <details className="border-b border-black/10 pb-4"><summary className="cursor-pointer font-semibold">Can I return this item?</summary><p className="mt-3 text-sm leading-6 text-black/60">Please review the store return policy before placing your order.</p></details>
            <details className="border-b border-black/10 pb-4"><summary className="cursor-pointer font-semibold">How should I care for this item?</summary><p className="mt-3 text-sm leading-6 text-black/60">Follow the care instructions on the garment label to keep it looking its best.</p></details>
          </div>
        )}
      </section>

      <section className="mt-16 border-t border-black/10 pt-12 sm:mt-20 sm:pt-16">
        <h2 className="mb-8 text-center font-display text-3xl uppercase sm:text-4xl">You Might Also Like</h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={{ ...item, currency: "$", originalPrice: item.oldPrice, discount: item.oldPrice ? Math.round((1 - item.price / item.oldPrice) * 100) : 0 }} />
          ))}
        </div>
      </section>

      <section className="relative z-10 mt-16 grid gap-6 rounded-[20px] bg-black px-6 py-8 text-white sm:mt-20 sm:grid-cols-2 sm:items-center sm:px-12 sm:py-10">
        <h2 className="font-display text-3xl uppercase leading-tight sm:text-4xl">
          STAY UP TO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
          <label className="flex h-12 items-center gap-3 rounded-full bg-white px-4 text-black">
            <span className="sr-only">Email address</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-black/40">
              <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
              <path d="m5 7 7 6 7-6" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <input type="email" required placeholder="Enter your email address" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-black/40" />
          </label>
          <button type="submit" className="h-12 rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/85">
            Subscribe to Newsletter
          </button>
        </form>
      </section>
    </main>
  );
}

export default ProductDetail;
