
import { Link } from "react-router-dom";

function Header() {
  return (
    <>
      <div className="bg-black py-2 text-center text-sm text-white">
        Sign up and get 20% off your first order.
      </div>

      <header className="border-b border-gray-200 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <Link to="/" className="text-3xl font-black">
            SHOP.CO
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/product/1">Product</Link>
            <Link to="/cart">Cart</Link>
          </nav>

          <Link
            to="/cart"
            className="rounded-full bg-gray-100 px-5 py-2"
          >
            My Cart
          </Link>

        </div>
      </header>
    </>
  );
}

export default Header;
