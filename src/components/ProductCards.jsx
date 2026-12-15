import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block min-w-0">
      <div className="overflow-hidden rounded-2xl bg-[#f0f0f0]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-56 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-72"
        />
      </div>

      <h3 className="mt-3 truncate font-bold sm:text-lg">{product.name}</h3>
      <div className="mt-1 flex items-center gap-2 text-sm">
        <span className="tracking-tight text-amber-500">★★★★★</span>
        <span className="text-gray-600">4.5/5</span>
      </div>
      <p className="mt-1 text-lg font-bold">₦{product.price.toLocaleString()}</p>
    </Link>
  );
}

export default ProductCard;
