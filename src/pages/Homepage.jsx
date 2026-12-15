import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCards.jsx";

function Homepage() {
  const newArrivals = [
    { id: 1, name: "Classic White T-Shirt", price: 25000, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85" },
    { id: 2, name: "Black Casual Shirt", price: 35000, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85" },
    { id: 3, name: "Blue Denim Jeans", price: 45000, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=85" },
    { id: 4, name: "Classic Jacket", price: 65000, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=85" },
  ];

  const topSelling = [
    { id: 5, name: "Casual Striped Shirt", price: 42000, image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=700&q=85" },
    { id: 6, name: "Relaxed Fit Trousers", price: 52000, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=700&q=85" },
    { id: 7, name: "Everyday Hoodie", price: 48000, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85" },
    { id: 8, name: "Smart Casual Outfit", price: 72000, image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=85" },
  ];

  const reviews = [
    { name: "Sarah M.", review: "The quality is excellent and the fit is exactly what I wanted. Shopping here was easy.", },
    { name: "Alex K.", review: "Great styles, comfortable fabrics and a smooth shopping experience. I'll definitely shop again.", },
    { name: "James L.", review: "I found exactly what I was looking for. The pieces look even better in person.", },
  ];

  return (
    <main className="w-full overflow-hidden">
      <section className="bg-[#f2f0f1] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="max-w-2xl text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              FIND CLOTHES THAT MATCH YOUR STYLE
            </h1>
            <p className="mt-6 max-w-xl leading-7 text-gray-600">
              Browse through our diverse range of carefully crafted garments,
              designed to bring out your individuality and make you feel confident.
            </p>
            <Link to="/shop" className="mt-8 inline-flex rounded-full bg-black px-12 py-4 font-semibold text-white transition hover:bg-gray-800">
              Shop Now
            </Link>
            <div className="mt-12 flex flex-wrap gap-8">
              <div><p className="text-3xl font-bold">200+</p><p className="text-sm text-gray-600">International Brands</p></div>
              <div><p className="text-3xl font-bold">2,000+</p><p className="text-sm text-gray-600">High-Quality Products</p></div>
              <div><p className="text-3xl font-bold">30,000+</p><p className="text-sm text-gray-600">Happy Customers</p></div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1100&q=90"
              alt="Fashion model wearing a modern outfit"
              className="h-[420px] w-full rounded-2xl object-cover object-top sm:h-[560px]"
            />
            <span className="absolute right-2 top-10 text-5xl font-light sm:-right-5 sm:text-7xl">✳</span>
            <span className="absolute bottom-16 left-2 text-4xl font-light sm:-left-5 sm:text-6xl">✳</span>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-5 text-2xl font-bold tracking-wide sm:justify-between sm:text-3xl">
          <span>VERSACE</span><span>ZARA</span><span>GUCCI</span><span>PRADA</span><span>Calvin Klein</span>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-4xl font-black sm:text-5xl">NEW ARRIVALS</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {newArrivals.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/shop" className="inline-block rounded-full border border-gray-300 px-14 py-3 font-medium hover:bg-black hover:text-white">View All</Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:pb-20">
        <div className="mx-auto max-w-7xl border-t border-gray-200 pt-16">
          <h2 className="mb-10 text-center text-4xl font-black sm:text-5xl">TOP SELLING</h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {topSelling.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/shop" className="inline-block rounded-full border border-gray-300 px-14 py-3 font-medium hover:bg-black hover:text-white">View All</Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#f0f0f0] px-5 py-12 sm:px-12">
          <h2 className="mb-10 text-center text-4xl font-black sm:text-5xl">BROWSE BY DRESS STYLE</h2>
          <div className="grid gap-5 md:grid-cols-5">
            <Link to="/shop?category=Casual" className="relative h-52 overflow-hidden rounded-2xl bg-white md:col-span-2">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85" alt="Casual fashion" className="h-full w-full object-cover" />
              <span className="absolute left-6 top-5 text-3xl font-bold">Casual</span>
            </Link>
            <Link to="/shop?category=Formal" className="relative h-52 overflow-hidden rounded-2xl bg-white md:col-span-3">
              <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1100&q=85" alt="Formal fashion" className="h-full w-full object-cover" />
              <span className="absolute left-6 top-5 text-3xl font-bold">Formal</span>
            </Link>
            <Link to="/shop?category=Party" className="relative h-52 overflow-hidden rounded-2xl bg-white md:col-span-3">
              <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85" alt="Party fashion" className="h-full w-full object-cover" />
              <span className="absolute left-6 top-5 text-3xl font-bold">Party</span>
            </Link>
            <Link to="/shop?category=Gym" className="relative h-52 overflow-hidden rounded-2xl bg-white md:col-span-2">
              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85" alt="Gym clothing" className="h-full w-full object-cover" />
              <span className="absolute left-6 top-5 text-3xl font-bold">Gym</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-4xl font-black sm:text-5xl">OUR HAPPY CUSTOMERS</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((item) => (
              <article key={item.name} className="rounded-2xl border border-gray-200 p-6">
                <p className="text-xl tracking-widest text-amber-500">★★★★★</p>
                <h3 className="mt-3 font-bold">{item.name} <span className="text-green-600">✓</span></h3>
                <p className="mt-3 leading-7 text-gray-600">"{item.review}"</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl bg-black px-6 py-10 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-xl text-3xl font-black sm:text-4xl">STAY UPTO DATE ABOUT OUR LATEST OFFERS</h2>
          <form className="flex w-full max-w-md flex-col gap-3">
            <input type="email" placeholder="Enter your email address" aria-label="Email address" className="rounded-full px-5 py-4 text-black outline-none" />
            <button type="button" className="rounded-full bg-white px-6 py-4 font-semibold text-black hover:bg-gray-200">Subscribe to Newsletter</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Homepage;
