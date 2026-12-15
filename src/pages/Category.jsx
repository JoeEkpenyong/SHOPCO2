
import { useState } from "react";
import ProductCard from "../components/ProductCard";

function Shop() {
  const products = [
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 25000,
      category: "Casual",
      image: "https://placehold.co/500x600/f0f0f0/111111?text=White+T-Shirt",
    },
    {
      id: 2,
      name: "Black Formal Shirt",
      price: 35000,
      category: "Formal",
      image: "https://placehold.co/500x600/e5e5e5/111111?text=Formal+Shirt",
    },
    {
      id: 3,
      name: "Party Outfit",
      price: 55000,
      category: "Party",
      image: "https://placehold.co/500x600/dedede/111111?text=Party+Outfit",
    },
    {
      id: 4,
      name: "Gym Wear",
      price: 30000,
      category: "Gym",
      image: "https://placehold.co/500x600/eeeeee/111111?text=Gym+Wear",
    },
  ];

  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">

      <h1 className="mb-8 text-4xl font-black">
        OUR PRODUCTS
      </h1>

      <div className="mb-10 flex flex-wrap gap-3">
        {["All", "Casual", "Formal", "Party", "Gym"].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-6 py-3 ${
              category === item
                ? "bg-black text-white"
                : "bg-gray-100 text-black"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </main>
  );
}

export default Shop;
