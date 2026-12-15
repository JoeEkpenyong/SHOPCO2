
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="block">

      <div className="overflow-hidden rounded-2xl bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition hover:scale-105"
        />
      </div>

      <h3 className="mt-3 font-bold">
        {product.name}
      </h3>

      <p className="mt-2 font-bold">
        ₦{product.price.toLocaleString()}
      </p>

    </Link>
  );
}

export default ProductCard;
