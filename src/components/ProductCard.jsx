import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const currency = product.currency || "$";

  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="aspect-square overflow-hidden rounded-2xl bg-[#f0f0f0] p-2 sm:p-3">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transition duration-300 hover:scale-105"
        />
      </div>

      <h3 className="mt-3 text-sm font-bold sm:text-base">
        {product.name}
      </h3>

      <div className="mt-2 flex items-center gap-1.5">
        <span className="text-sm tracking-[0.08em] text-amber-500" aria-label={`${product.rating || 4.5} out of 5 stars`}>
          ★★★★★
        </span>
        <span className="text-xs text-black/60">
          {product.rating || "4.5"}/5
        </span>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-lg font-bold">
          {currency}{product.price.toLocaleString()}
        </span>
        {product.originalPrice && (
          <>
            <span className="text-lg font-bold text-black/35 line-through">
              {currency}{product.originalPrice.toLocaleString()}
            </span>
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-600">
              -{product.discount}%
            </span>
          </>
        )}
      </div>
    </Link>
  );
}

export default ProductCard;
