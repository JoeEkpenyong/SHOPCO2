import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#f0f0f0] px-5 pb-8 pt-16 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="text-3xl font-black">SHOP.CO</Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-gray-600">
            We have clothes that suit your style and which you're proud to wear. From women to men.
          </p>
          <div className="mt-6 flex gap-3 text-sm font-semibold">
            <a href="https://www.instagram.com/" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white">ig</a>
            <a href="https://www.facebook.com/" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white">f</a>
            <a href="https://www.x.com/" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white">𝕏</a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold tracking-widest">COMPANY</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li><a href="#about">About</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#works">Works</a></li>
            <li><a href="#careers">Career</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold tracking-widest">HELP</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li><a href="#support">Customer Support</a></li>
            <li><a href="#delivery">Delivery Details</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold tracking-widest">FAQ</h3>
          <ul className="space-y-3 text-sm text-gray-600">
            <li><a href="#account">Account</a></li>
            <li><a href="#orders">Manage Deliveries</a></li>
            <li><a href="#payments">Orders</a></li>
            <li><a href="#payments">Payments</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-gray-300 pt-6 text-center text-sm text-gray-600 sm:flex-row">
        <p>SHOP.CO © 2026. All Rights Reserved.</p>
        <div className="flex flex-wrap justify-center gap-2 font-bold">
          <span className="rounded bg-white px-3 py-2 text-blue-900">VISA</span>
          <span className="rounded bg-white px-3 py-2 text-blue-700">mastercard</span>
          <span className="rounded bg-white px-3 py-2 text-blue-800">PayPal</span>
          <span className="rounded bg-white px-3 py-2 text-blue-900">Pay</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
