import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="flex items-center justify-center bg-black px-10 py-2 text-center text-xs text-white sm:text-sm">
        <span>Sign up and get 20% off to your first order. <Link to="/shop" className="font-semibold underline underline-offset-2">Sign Up Now</Link></span>
      </div>
      <header className="border-b border-gray-200 bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center gap-6">
          <Link to="/" className="shrink-0 text-3xl font-black tracking-tight sm:text-4xl">SHOP.CO</Link>
          <nav className="hidden shrink-0 items-center gap-6 text-sm lg:flex">
            <Link to="/shop" className="flex items-center gap-1 hover:text-gray-500">Shop <span>⌄</span></Link>
            <Link to="/shop?sort=sale" className="hover:text-gray-500">On Sale</Link>
            <Link to="/shop?category=Casual" className="hover:text-gray-500">New Arrivals</Link>
            <Link to="/shop" className="hover:text-gray-500">Brands</Link>
          </nav>
          <form action="/shop" className="hidden min-w-0 flex-1 md:block">
            <label className="flex items-center gap-3 rounded-full bg-[#f0f0f0] px-5 py-3 text-gray-500">
              <span aria-hidden="true" className="text-xl">⌕</span>
              <input name="search" type="search" placeholder="Search for products..." className="w-full bg-transparent text-sm text-black outline-none placeholder:text-gray-400" />
            </label>
          </form>
          <div className="ml-auto flex shrink-0 items-center gap-4 text-2xl">
            <Link to="/cart" aria-label="Shopping cart" className="hover:opacity-60">🛒</Link>
            <Link to="/shop" aria-label="My account" className="text-xl hover:opacity-60">◎</Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
