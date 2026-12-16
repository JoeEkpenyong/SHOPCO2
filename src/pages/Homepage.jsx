import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const newArrivals = [
  {
    id: 1,
    name: "T-shirt with Tape Details",
    price: 120, rating: 4.5, reviews: 120,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&auto=format&fit=crop&q=85",
  },
  {
    id: 2,
    name: "Skinny Fit Jeans",
    price: 240, originalPrice: 260, discount: 8, rating: 4.5, reviews: 65,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700&auto=format&fit=crop&q=85",
  },
  {
    id: 3,
    name: "Checkered Shirt",
    price: 180, rating: 4.5, reviews: 48,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&auto=format&fit=crop&q=85",
  },
  {
    id: 4,
    name: "Sleeve Striped T-shirt",
    price: 130, originalPrice: 160, discount: 19, rating: 4.5, reviews: 55,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=700&auto=format&fit=crop&q=85",
  },
];

const topSelling = [
  {
    id: 5,
    name: "Vertical Striped Shirt",
    price: 212, originalPrice: 232, discount: 9, rating: 5.0, reviews: 45,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700&auto=format&fit=crop&q=85",
  },
  {
    id: 6,
    name: "Courage Graphic T-shirt",
    price: 145, rating: 4.0, reviews: 32,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700&auto=format&fit=crop&q=85",
  },
  {
    id: 7,
    name: "Loose Fit Bermuda Shorts",
    price: 80, rating: 3.5, reviews: 21,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=700&auto=format&fit=crop&q=85",
  },
  {
    id: 8,
    name: "Faded Skinny Jeans",
    price: 210, originalPrice: 220, discount: 5, rating: 4.5, reviews: 37,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700&auto=format&fit=crop&q=85",
  },
];

const dressStyles = [
  {
    name: "Casual",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&auto=format&fit=crop&q=85",
    className: "md:col-span-1",
  },
  {
    name: "Formal",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=85",
    className: "md:col-span-2",
  },
  {
    name: "Party",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&auto=format&fit=crop&q=85",
    className: "md:col-span-2",
  },
  {
    name: "Gym",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&auto=format&fit=crop&q=85",
    className: "md:col-span-1",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    quote: "The quality and fit exceeded my expectations. SHOP.CO has quickly become my first stop for everyday outfits.",
  },
  {
    name: "Alex K.",
    quote: "Great styles, easy shopping, and pieces that are comfortable enough to wear all day. I love my new wardrobe.",
  },
  {
    name: "James L.",
    quote: "I found exactly what I was looking for. The designs are simple, stylish, and easy to combine.",
  },
];

function SectionHeading({ children }) {
  return (
    <h2 className="text-center text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
      {children}
    </h2>
  );
}

function ProductSection({ title, products }) {
  return (
    <section className="px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading>{title}</SectionHeading>
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex min-w-40 items-center justify-center rounded-full border border-black/15 px-10 py-3 text-sm font-semibold transition hover:bg-black hover:text-white"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}

function Homepage() {
  return (
    <main className="overflow-hidden bg-white text-black">
      {/* Hero */}
      <section className="bg-[#f2f0f1]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-12 sm:px-8 md:grid-cols-2 md:pt-16">
          <div className="pb-10 md:pb-16">
            <h1 className="max-w-2xl text-4xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              FIND CLOTHES THAT MATCH YOUR STYLE
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-black/60 sm:text-base">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of style.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex min-w-44 items-center justify-center rounded-full bg-black px-10 py-4 text-sm font-semibold text-white transition hover:bg-black/80"
            >
              Shop Now
            </Link>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold sm:text-3xl">200+</p>
                <p className="mt-1 text-xs text-black/60 sm:text-sm">International Brands</p>
              </div>
              <div className="border-x border-black/10 px-4">
                <p className="text-2xl font-bold sm:text-3xl">2,000+</p>
                <p className="mt-1 text-xs text-black/60 sm:text-sm">High-Quality Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold sm:text-3xl">30,000+</p>
                <p className="mt-1 text-xs text-black/60 sm:text-sm">Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="relative flex min-h-[360px] items-end justify-center sm:min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1100&auto=format&fit=crop&q=90"
              alt="Fashion models wearing contemporary outfits"
              className="h-[360px] w-full max-w-xl object-cover object-center sm:h-[520px]"
            />
            <span className="pointer-events-none absolute right-2 top-8 text-5xl font-light sm:right-6 sm:top-12 sm:text-7xl">✳</span>
            <span className="pointer-events-none absolute left-2 top-1/2 text-3xl font-light sm:left-6 sm:text-5xl">✧</span>
          </div>
        </div>
      </section>

      {/* Brand strip */}
      <section className="bg-black px-5 py-7 text-white sm:py-9">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:justify-between sm:gap-x-8">
          <span className="text-2xl font-black tracking-tight sm:text-3xl">VERSACE</span>
          <span className="text-2xl font-bold tracking-tight sm:text-3xl">ZARA</span>
          <span className="text-2xl font-black italic sm:text-3xl">GUCCI</span>
          <span className="text-xl font-bold tracking-[0.18em] sm:text-2xl">PRADA</span>
          <span className="text-2xl font-black sm:text-3xl">Calvin Klein</span>
        </div>
      </section>

      <ProductSection title="NEW ARRIVALS" products={newArrivals} />
      <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="border-t border-black/10" /></div>
      <ProductSection title="TOP SELLING" products={topSelling} />

      {/* Dress styles */}
      <section className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-[#f0f0f0] px-5 py-12 sm:px-10 md:px-16">
          <SectionHeading>BROWSE BY DRESS STYLE</SectionHeading>
          <div className="mt-10 grid auto-rows-[190px] gap-4 sm:auto-rows-[230px] md:grid-cols-3">
            {dressStyles.map((style) => (
              <Link
                key={style.name}
                to="/shop"
                className={`group relative overflow-hidden rounded-2xl bg-white ${style.className}`}
              >
                <img
                  src={style.image}
                  alt={`${style.name} fashion style`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-6 top-5 text-2xl font-bold sm:text-3xl">
                  {style.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading>OUR HAPPY CUSTOMERS</SectionHeading>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-2xl border border-black/10 p-6 sm:p-8">
                <div className="text-lg tracking-[0.15em] text-amber-500" aria-label="5 out of 5 stars">★★★★★</div>
                <div className="mt-3 flex items-center gap-2">
                  <h3 className="font-bold">{testimonial.name}</h3>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">✓</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-black/60">“{testimonial.quote}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter banner */}
      <section className="px-5 pb-0 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-7 rounded-2xl bg-black px-6 py-8 text-white sm:px-10 md:grid-cols-2 md:items-center md:px-14 md:py-10">
          <h2 className="max-w-xl text-3xl font-black leading-tight sm:text-4xl">
            STAY UP TO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="w-full">
            <label htmlFor="home-newsletter-email" className="sr-only">Enter your email address</label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="home-newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-full bg-white px-5 py-3 text-sm text-black outline-none placeholder:text-black/40"
              />
              <button
                type="button"
                className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
              >
                Subscribe to Newsletter
              </button>
            </div>
            <p className="mt-3 text-xs text-white/60">Get updates on new arrivals and special offers.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Homepage;
