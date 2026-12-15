import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="bg-black px-4 py-2 text-center text-xs text-white sm:text-sm">
        Sign up and get 20% off your first order. <Link to="/shop" className="font-semibold underline underline-offset-2">Shop Now</Link>
      </div>

      <header className="border-b border-gray-100 bg-white px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center gap-5">
          <Link to="/" className="shrink-0 text-3xl font-black tracking-tight">SHOP.CO</Link>

          <nav className="hidden items-center gap-6 text-sm lg:flex">
            <Link to="/shop" className="hover:text-gray-500">Shop</Link>
            <Link to="/shop?category=Casual" className="hover:text-gray-500">Casual</Link>
            <Link to="/shop?category=Formal" className="hover:text-gray-500">Formal</Link>
            <Link to="/shop?category=Party" className="hover:text-gray-500">Party</Link>
            <Link to="/shop?category=Gym" className="hover:text-gray-500">Gym</Link>
          </nav>

          <form action="/shop" className="hidden min-w-0 flex-1 md:block">
            <label className="flex items-center gap-3 rounded-full bg-[#f0f0f0] px-5 py-3 text-gray-500">
              <span aria-hidden="true">⌕</span>
              <input name="search" type="search" placeholder="Search for products..." className="w-full bg-transparent text-sm text-black outline-none placeholder:text-gray-500" />
            </label>
          </form>

          <div className="ml-auto flex shrink-0 items-center gap-4 text-xl">
            <Link to="/shop" aria-label="Search products" className="md:hidden">⌕</Link>
            <Link to="/cart" aria-label="Shopping cart">🛒</Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
