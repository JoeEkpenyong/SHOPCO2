import { Link } from "react-router-dom";

const footerGroups = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    links: ["Free eBooks", "Development Tutorial", "How-to Blog", "YouTube Playlist"],
  },
];

const paymentMethods = ["VISA", "Mastercard", "PayPal", " Pay", "G Pay"];

function Footer() {
  return (
    <footer className="mt-20 bg-[#f0f0f0] px-5 pb-8 pt-16 text-black sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 border-b border-black/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(4,1fr)] lg:gap-8">
        <div className="max-w-xs">
          <Link to="/" className="text-3xl font-black tracking-tight">SHOP.CO</Link>
          <p className="mt-5 text-sm leading-7 text-black/60">
            We have clothes that suit your style and which you're proud to wear.
            From women to men, find the pieces that make you feel confident.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { label: "X", name: "X social profile" },
              { label: "f", name: "Facebook profile" },
              { label: "◎", name: "Instagram profile" },
              { label: "▶", name: "YouTube channel" },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-sm font-bold transition hover:bg-black hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-5 text-sm font-bold tracking-[0.16em]">{group.title}</h3>
            <ul className="space-y-4">
              {group.links.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-black/60 transition hover:text-black">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-black/60">
          SHOP.CO © 2000–2026, All Rights Reserved
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2" aria-label="Accepted payment methods">
          {paymentMethods.map((method) => (
            <span
              key={method}
              className="flex h-7 min-w-12 items-center justify-center rounded-md border border-black/10 bg-white px-2 text-[10px] font-extrabold italic text-[#183b70] shadow-sm"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
