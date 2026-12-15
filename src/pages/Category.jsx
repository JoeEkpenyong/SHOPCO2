import { useState } from "react";
import ProductCard from "../components/ProductCards.jsx";

function Category() {
  const products = [
    { id: 1, name: "Classic White T-Shirt", price: 25000, category: "Casual", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85" },
    { id: 2, name: "Black Formal Shirt", price: 35000, category: "Formal", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=85" },
    { id: 3, name: "Party Outfit", price: 55000, category: "Party", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85" },
    { id: 4, name: "Gym Wear", price: 30000, category: "Gym", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=85" },
  ];

  const [category, setCategory] = useState("All");
  const filteredProducts = category === "All" ? products : products.filter((product) => product.category === category);

  return (
    <main className="mx-auto min-h-[50vh] max-w-7xl px-6 py-16">
      <h1 className="mb-8 text-4xl font-black">OUR PRODUCTS</h1>
      <div className="mb-10 flex flex-wrap gap-3">
        {["All", "Casual", "Formal", "Party", "Gym"].map((item) => (
          <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-6 py-3 ${category === item ? "bg-black text-white" : "bg-gray-100 text-black"}`}>
            {item}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </main>
  );
}

export default Category;
