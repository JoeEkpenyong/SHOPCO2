
import { useState } from "react";
import Button from "../components/Button";

function ProductDetails() {
  const [quantity, setQuantity] = useState(1);

  const product = {
    name: "Classic White T-Shirt",
    price: 25000,
    description: "A comfortable everyday T-shirt.",
    image: "https://placehold.co/700x800/f0f0f0/111111?text=White+T-Shirt",
  };

  return (
    <main className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2">

      <div className="overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full max-h-[650px] w-full object-cover"
        />
      </div>

      <div>

        <h1 className="text-4xl font-black">
          {product.name}
        </h1>

        <p className="mt-5 text-3xl font-bold">
          ₦{product.price.toLocaleString()}
        </p>

        <p className="mt-6 text-gray-600">
          {product.description}
        </p>

        <h3 className="mb-4 mt-8 font-bold">
          Select Quantity
        </h3>

        <div className="mb-8 flex items-center gap-6">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="rounded-full bg-gray-100 px-5 py-3"
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() => setQuantity(quantity + 1)}
            className="rounded-full bg-gray-100 px-5 py-3"
          >
            +
          </button>
        </div>

        <Button>Add to Cart</Button>

      </div>

    </main>
  );
}

export default ProductDetails;
