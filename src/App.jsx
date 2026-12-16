import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import Homepage from "./pages/Homepage.jsx";
import Category from "./pages/Category.jsx";
import ProductDetail, { products } from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";

function PageMetadata() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const productId = Number(path.split("/")[2]);
    const product = path.startsWith("/product/") ? products.find((item) => item.id === productId) : null;
    const page = path === "/"
      ? {
          title: "SHOP.CO | Find Clothes That Match Your Style",
          description: "Discover stylish clothing at SHOP.CO. Explore new arrivals, everyday essentials and fashion picks made to match your style."
        }
      : path === "/shop"
      ? {
          title: "Shop Clothing & New Arrivals | SHOP.CO",
          description: "Browse the SHOP.CO collection, discover clothing styles and find pieces for your everyday wardrobe."
        }
      : path.startsWith("/product/")
      ? {
          title: product ? `${product.name} | SHOP.CO` : "Product Details | SHOP.CO",
          description: product ? product.description : "Explore product details, available sizes, colours, customer reviews and more at SHOP.CO."
        }
      : path === "/cart"
      ? {
          title: "Shopping Cart | SHOP.CO",
          description: "Review the items in your SHOP.CO shopping cart before checkout."
        }
      : {
          title: "SHOP.CO | Fashion for Your Style",
          description: "Explore clothing and fashion at SHOP.CO."
        };

    document.title = page.title;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("name", "description", page.description);
    setMeta("name", "robots", path === "/cart" ? "noindex, nofollow" : "index, follow");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "SHOP.CO");
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", window.location.origin + path);
    setMeta("property", "og:image", window.location.origin + "/assets/images/b26fea69ccfd8aa5825862cdb9604a4fb4930464.jpg");
    setMeta("name", "twitter:image", window.location.origin + "/assets/images/b26fea69ccfd8aa5825862cdb9604a4fb4930464.jpg");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + path;
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <PageMetadata />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-black focus:px-5 focus:py-3 focus:text-white">Skip to main content</a>
      <Header />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/shop" element={<Category />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<Homepage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
