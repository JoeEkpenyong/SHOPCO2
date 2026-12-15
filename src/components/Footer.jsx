import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="relative mt-20 bg-[#f0f0f0] px-5 pb-8 pt-28 sm:px-8">
      <div className="absolute left-1/2 top-0 grid w-[calc(100%-2.5rem)] max-w-7xl -translate-x-1/2 -translate-y-1/2 gap-6 rounded-2xl bg-black px-7 py-8 text-white sm:px-12 lg:grid-cols-2 lg:items-center lg:px-14 lg:py-10">
        <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl">Stay up to date about<br className="hidden sm:block" /> our latest offers</h2>
        <form onSubmit={(event) => { event.preventDefault(); alert("Thanks for subscribing!"); }} className="flex flex-col gap-3">
          <label className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-gray-400"><span>✉</span><input type="email" required placeholder="Enter your email address" className="w-full bg-transparent text-sm text-black outline-none placeholder:text-gray-400" /></label>
          <button type="submit" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:bg-gray-200">Subscribe to Newsletter</button>
        </form>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Link to="/" className="text-3xl font-black">SHOP.CO</Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-gray-600">We have clothes that suit your style and which you're proud to wear. From women to men.</p>
          <div className="mt-6 flex gap-3 text-sm font-semibold">
            <a href="https://www.x.com/" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white">𝕏</a>
            <a href="https://www.facebook.com/" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white">f</a>
            <a href="https://www.instagram.com/" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white">◎</a>
            <a href="https://github.com/" aria-label="GitHub" className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white">⌘</a>
          </div>
        </div>
        <div><h3 className="mb-5 text-sm font-bold tracking-[0.2em]">COMPANY</h3><ul className="space-y-3 text-sm text-gray-600"><li><a href="#about">About</a></li><li><a href="#features">Features</a></li><li><a href="#works">Works</a></li><li><a href="#careers">Career</a></li></ul></div>
        <div><h3 className="mb-5 text-sm font-bold tracking-[0.2em]">HELP</h3><ul className="space-y-3 text-sm text-gray-600"><li><a href="#support">Customer Support</a></li><li><a href="#delivery">Delivery Details</a></li><li><a href="#terms">Terms & Conditions</a></li><li><a href="#privacy">Privacy Policy</a></li></ul></div>
        <div><h3 className="mb-5 text-sm font-bold tracking-[0.2em]">FAQ</h3><ul className="space-y-3 text-sm text-gray-600"><li><a href="#account">Account</a></li><li><a href="#deliveries">Manage Deliveries</a></li><li><a href="#orders">Orders</a></li><li><a href="#payments">Payments</a></li></ul></div>
        <div><h3 className="mb-5 text-sm font-bold tracking-[0.2em]">RESOURCES</h3><ul className="space-y-3 text-sm text-gray-600"><li><a href="#ebooks">Free eBooks</a></li><li><a href="#tutorials">Development Tutorial</a></li><li><a href="#blog">How-to Blog</a></li><li><a href="#youtube">YouTube Playlist</a></li></ul></div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-5 border-t border-gray-300 pt-6 text-center text-sm text-gray-600 sm:flex-row">
        <p>SHOP.CO © 2026. All Rights Reserved.</p>
        <div className="flex flex-wrap justify-center gap-2 font-bold"><span className="rounded bg-white px-3 py-2 text-blue-900">VISA</span><span className="rounded bg-white px-3 py-2 text-blue-700">mastercard</span><span className="rounded bg-white px-3 py-2 text-blue-800">PayPal</span><span className="rounded bg-white px-3 py-2 text-black">Pay</span><span className="rounded bg-white px-3 py-2 text-blue-700">G Pay</span></div>
      </div>
    </footer>
  );
}

export default Footer;
