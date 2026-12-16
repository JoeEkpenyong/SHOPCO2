function SocialIcon({ label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black transition hover:bg-black hover:text-white"
    >
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f0f0f0] px-5 pb-8 pt-14 text-black sm:px-8 md:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-xs">
            <a href="/" className="font-sans text-3xl font-black tracking-tight">SHOP.CO</a>
            <p className="mt-5 text-sm leading-6 text-black/60">
              We have clothes that suit your style and which you’re proud to wear.
              From women to men, find pieces that make every day feel like your own.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon label="X">
                <img src="/assets/vectors/Vector (5).svg" alt="" aria-hidden="true" className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon label="Facebook">
                <img src="/assets/vectors/Vector (16).svg" alt="" aria-hidden="true" className="h-4 w-4 brightness-0" />
              </SocialIcon>
              <SocialIcon label="Instagram">
                <img src="/assets/vectors/logo-instagram 1.svg" alt="" aria-hidden="true" className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon label="GitHub">
                <img src="/assets/vectors/Vector (148).svg" alt="" aria-hidden="true" className="h-4 w-4" />
              </SocialIcon>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em]">Company</h3>
            <ul className="space-y-4 text-sm text-black/60">
              <li><a className="transition hover:text-black" href="#">About</a></li>
              <li><a className="transition hover:text-black" href="#">Features</a></li>
              <li><a className="transition hover:text-black" href="#">Works</a></li>
              <li><a className="transition hover:text-black" href="#">Career</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em]">Help</h3>
            <ul className="space-y-4 text-sm text-black/60">
              <li><a className="transition hover:text-black" href="#">Customer Support</a></li>
              <li><a className="transition hover:text-black" href="#">Delivery Details</a></li>
              <li><a className="transition hover:text-black" href="#">Terms &amp; Conditions</a></li>
              <li><a className="transition hover:text-black" href="#">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em]">FAQ</h3>
            <ul className="space-y-4 text-sm text-black/60">
              <li><a className="transition hover:text-black" href="#">Account</a></li>
              <li><a className="transition hover:text-black" href="#">Manage Deliveries</a></li>
              <li><a className="transition hover:text-black" href="#">Orders</a></li>
              <li><a className="transition hover:text-black" href="#">Payments</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em]">Resources</h3>
            <ul className="space-y-4 text-sm text-black/60">
              <li><a className="transition hover:text-black" href="#">Free eBooks</a></li>
              <li><a className="transition hover:text-black" href="#">Development Tutorial</a></li>
              <li><a className="transition hover:text-black" href="#">How to - Blog</a></li>
              <li><a className="transition hover:text-black" href="#">YouTube Playlist</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-black/10 pt-6 text-center sm:mt-14 sm:flex-row sm:text-left">
          <p className="text-xs text-black/60">SHOP.CO © 2000-2026, All Rights Reserved</p>
          <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Accepted payment methods">
            <span className="flex h-8 min-w-[48px] items-center justify-center rounded-md border border-black/10 bg-white px-2"><img src="/assets/vectors/Visa.svg" alt="Visa" className="h-3 w-auto" /></span>
            <span className="flex h-8 min-w-[48px] items-center justify-center rounded-md border border-black/10 bg-white px-2">
              <span className="-mr-1 h-4 w-4 rounded-full bg-[#eb001b]" />
              <span className="h-4 w-4 rounded-full bg-[#f79e1b]/90" />
            </span>
            <span className="cursor-default flex h-8 min-w-[58px] items-center justify-center rounded-md border border-black/10 bg-white px-2"><img src="/assets/vectors/Paypal.svg" alt="PayPal" className="h-4 w-auto" /></span>
            <span className="cursor-default flex h-8 min-w-[58px] items-center justify-center rounded-md border border-black/10 bg-white px-2"><img src="/assets/vectors/ Pay.svg" alt="Apple Pay" className="h-4 w-auto" /></span>
            <span className="cursor-default flex h-8 min-w-[62px] items-center justify-center rounded-md border border-black/10 bg-white px-2"><img src="/assets/vectors/G Pay.svg" alt="Google Pay" className="h-4 w-auto" /></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
