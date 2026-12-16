
function Footer() {
  return (
    <footer className="bg-gray-100 px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">

        <div>
          <h2 className="mb-4 text-3xl font-black">SHOP.CO</h2>
          <p className="text-sm text-gray-600">
            Find clothes that match your style.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Company</h3>
          <p className="mb-2 text-sm">About</p>
          <p className="mb-2 text-sm">Features</p>
          <p className="text-sm">Careers</p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">Help</h3>
          <p className="mb-2 text-sm">Customer Support</p>
          <p className="mb-2 text-sm">Delivery Details</p>
          <p className="text-sm">Privacy Policy</p>
        </div>

        <div>
          <h3 className="mb-4 font-bold">FAQ</h3>
          <p className="mb-2 text-sm">Account</p>
          <p className="mb-2 text-sm">Orders</p>
          <p className="text-sm">Payments</p>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-300 pt-6 text-sm text-gray-500">
        © 2026 SHOP.CO. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
