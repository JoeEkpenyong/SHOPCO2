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
            <a href="/" className="shopco-wordmark text-3xl font-black tracking-tight">SHOP.CO</a>
            <p className="mt-5 text-sm leading-6 text-black/60">
              We have clothes that suit your style and which you’re proud to wear.
              From women to men, find pieces that make every day feel like your own.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialIcon label="X">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.4 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Facebook">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.5c-.9-.1-1.8-.2-2.8-.2-2.8 0-4.7 1.7-4.7 4.9v2.3H6.6V13h3.1v9h3.8Z" />
                </svg>
              </SocialIcon>
              <SocialIcon label="Instagram">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </SocialIcon>
              <SocialIcon label="GitHub">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 2.2 3.7 1.6.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3.1 1.1a10.7 10.7 0 0 1 5.6 0c2.1-1.4 3.1-1.1 3.1-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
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
            <span className="flex h-8 min-w-[48px] items-center justify-center rounded-md border border-black/10 bg-white px-2 text-sm font-black italic text-[#1434cb]">VISA</span>
            <span className="flex h-8 min-w-[48px] items-center justify-center rounded-md border border-black/10 bg-white px-2">
              <span className="-mr-1 h-4 w-4 rounded-full bg-[#eb001b]" />
              <span className="h-4 w-4 rounded-full bg-[#f79e1b]/90" />
            </span>
            <span className="flex h-8 min-w-[58px] items-center justify-center rounded-md border border-black/10 bg-white px-2 text-xs font-bold italic text-[#003087]">PayPal</span>
            <span className="flex h-8 min-w-[58px] items-center justify-center rounded-md border border-black/10 bg-white px-2 text-xs font-semibold">Pay</span>
            <span className="flex h-8 min-w-[62px] items-center justify-center rounded-md border border-black/10 bg-white px-2 text-xs font-semibold"><span className="mr-1 text-base font-bold text-[#4285f4]">G</span>Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
