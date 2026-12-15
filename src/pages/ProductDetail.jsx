import { useState } from "react";
import Button from "../components/Button.jsx";

function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const product = {
    name: "Classic White T-Shirt",
    price: 25000,
    description: "A comfortable everyday T-shirt, designed for an easy fit and everyday styling.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85",
  };

  return (
    <main className="mx-auto grid min-h-[55vh] max-w-7xl gap-12 px-6 py-16 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl bg-gray-100">
        <img src={product.image} alt={product.name} className="h-full max-h-[650px] w-full object-cover" />
      </div>
      <div>
        <h1 className="text-4xl font-black">{product.name}</h1>
        <p className="mt-5 text-3xl font-bold">₦{product.price.toLocaleString()}</p>
        <p className="mt-6 leading-7 text-gray-600">{product.description}</p>
        <h3 className="mb-4 mt-8 font-bold">Select Quantity</h3>
        <div className="mb-8 flex items-center gap-6">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="rounded-full bg-gray-100 px-5 py-3">-</button>
          <span>{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} className="rounded-full bg-gray-100 px-5 py-3">+</button>
        </div>
        <Button>Add to Cart</Button>
      </div>
    </main>
  );
}

export default ProductDetail;
