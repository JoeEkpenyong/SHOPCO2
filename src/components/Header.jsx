import { Link } from "react-router-dom";

function ShopLink({ mobile = false }) {
  return (
    <Link
      to="/shop"
      className={`inline-flex items-center gap-1.5 transition-colors hover:text-gray-500 ${mobile ? "" : ""}`}
    >
      Shop
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5"
      >
        <path
          d="m4 6 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}

function Header() {
  return (
    <>
      <div className="bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
        Sign up and get 20% off your first order. Sign Up Now
      </div>

      <header className="border-b border-gray-100 bg-white px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center gap-6">
          <Link
            to="/"
            className="shopco-wordmark shrink-0 text-2xl font-extrabold tracking-tight text-black sm:text-3xl"
          >
            SHOP.CO
          </Link>

          <nav className="hidden shrink-0 items-center gap-6 text-sm text-black lg:flex xl:gap-8">
            <ShopLink />
            <Link to="/shop?category=sale" className="transition-colors hover:text-gray-500">
              On Sale
            </Link>
            <Link to="/shop?sort=newest" className="transition-colors hover:text-gray-500">
              New Arrivals
            </Link>
            <Link to="/shop?category=brands" className="transition-colors hover:text-gray-500">
              Brands
            </Link>
          </nav>

          <label className="hidden min-w-0 flex-1 items-center gap-3 rounded-full bg-[#F0F0F0] px-4 py-3 lg:flex">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-gray-500">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Search for products..."
              className="w-full bg-transparent text-sm text-black outline-none placeholder:text-gray-500"
            />
          </label>

          <div className="ml-auto flex shrink-0 items-center gap-4 text-black">
            <Link to="/shop" aria-label="Search products" className="lg:hidden">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </Link>
            <Link to="/cart" aria-label="Shopping cart" className="transition-opacity hover:opacity-60">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.5L21 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="10" cy="20" r="1" fill="currentColor" />
                <circle cx="18" cy="20" r="1" fill="currentColor" />
              </svg>
            </Link>
            <Link to="/account" aria-label="My account" className="transition-opacity hover:opacity-60">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M5 20c.8-3.1 3.3-5 7-5s6.2 1.9 7 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </Link>
          </div>
        </div>

        <nav className="mx-auto mt-4 flex max-w-7xl items-center justify-center gap-6 text-sm text-black lg:hidden">
          <ShopLink mobile />
          <Link to="/shop?category=sale" className="hover:text-gray-500">On Sale</Link>
          <Link to="/shop?sort=newest" className="hover:text-gray-500">New Arrivals</Link>
          <Link to="/shop?category=brands" className="hover:text-gray-500">Brands</Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
