import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCards.jsx";

const products = [
  { id: 1, name: "Gradient Graphic T-shirt", price: 14500, category: "Casual", rating: "4.5/5", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85", color: "White", sizes: ["Small", "Medium", "Large"] },
  { id: 2, name: "Checked Shirt", price: 18000, category: "Formal", rating: "4.7/5", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=85", color: "Red", sizes: ["Medium", "Large", "XL"] },
  { id: 3, name: "Skinny Fit Jeans", price: 24000, category: "Casual", rating: "4.6/5", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85", color: "Blue", sizes: ["Small", "Medium", "Large"] },
  { id: 4, name: "Sleeve Striped T-shirt", price: 16000, category: "Casual", rating: "4.4/5", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=800&q=85", color: "Green", sizes: ["Small", "Medium", "XL"] },
  { id: 5, name: "Black Formal Shirt", price: 22000, category: "Formal", rating: "4.8/5", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85", color: "Black", sizes: ["Medium", "Large", "XL"] },
  { id: 6, name: "Party Wear Dress", price: 35000, category: "Party", rating: "4.9/5", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85", color: "Pink", sizes: ["Small", "Medium", "Large"] },
  { id: 7, name: "Training Tracksuit", price: 28000, category: "Gym", rating: "4.5/5", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=85", color: "Black", sizes: ["Medium", "Large", "XL"] },
  { id: 8, name: "Relaxed Fit Hoodie", price: 32000, category: "Casual", rating: "4.6/5", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85", color: "Brown", sizes: ["Small", "Large", "XL"] },
];

const money = (amount) => `₦${amount.toLocaleString("en-NG")}`;

function Category() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      (category === "All" || product.category.toLowerCase() === category.toLowerCase()) &&
      product.price <= maxPrice &&
      (!selectedColors.length || selectedColors.includes(product.color)) &&
      (!selectedSizes.length || selectedSizes.some((size) => product.sizes.includes(size)))
    );
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => Number(b.rating.split("/")[0]) - Number(a.rating.split("/")[0]));
    return result;
  }, [category, maxPrice, selectedColors, selectedSizes, sort]);

  const toggleValue = (value, values, setter) => setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);

  return (
    <main className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8">
      <p className="mb-7 text-sm text-gray-500">Home <span className="px-2">›</span> Shop <span className="px-2">›</span> <span className="text-black">{category === "All" ? "All Products" : category}</span></p>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">{category === "All" ? "All Products" : category}</h1><p className="mt-2 text-sm text-gray-500">Discover pieces made for your everyday style.</p></div>
        <label className="flex items-center gap-2 text-sm text-gray-500">Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-full bg-[#f0f0f0] px-4 py-3 text-black outline-none">
            <option value="featured">Most popular</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option>
          </select>
        </label>
      </div>

      <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-gray-200 p-5">
          <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-bold">Filters</h2><span className="text-xl text-gray-400">☷</span></div>
          <div className="border-t border-gray-200 py-5">
            <h3 className="mb-4 font-semibold">Categories</h3>
            {["All", "Casual", "Formal", "Party", "Gym"].map((item) => <button key={item} onClick={() => setCategory(item)} className={`mb-3 flex w-full items-center justify-between text-left text-sm ${category === item ? "font-semibold text-black" : "text-gray-500"}`}>{item}<span>›</span></button>)}
          </div>
          <div className="border-t border-gray-200 py-5">
            <div className="mb-4 flex justify-between"><h3 className="font-semibold">Price</h3><span className="text-sm text-gray-500">{money(maxPrice)}</span></div>
            <input aria-label="Maximum price" type="range" min="10000" max="50000" step="1000" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="w-full accent-black" />
            <div className="mt-2 flex justify-between text-xs text-gray-400"><span>₦10,000</span><span>₦50,000</span></div>
          </div>
          <div className="border-t border-gray-200 py-5">
            <h3 className="mb-4 font-semibold">Colours</h3><div className="flex flex-wrap gap-3">
              {["Black", "White", "Red", "Blue", "Green", "Pink", "Brown"].map((color) => <button key={color} title={color} aria-label={color} onClick={() => toggleValue(color, selectedColors, setSelectedColors)} className={`h-8 w-8 rounded-full border-2 ${selectedColors.includes(color) ? "border-black ring-2 ring-gray-300" : "border-gray-200"}`} style={{ backgroundColor: color.toLowerCase() }} />)}
            </div>
          </div>
          <div className="border-t border-gray-200 py-5">
            <h3 className="mb-4 font-semibold">Size</h3><div className="flex flex-wrap gap-2">
              {["Small", "Medium", "Large", "XL"].map((size) => <button key={size} onClick={() => toggleValue(size, selectedSizes, setSelectedSizes)} className={`rounded-full px-4 py-2 text-xs ${selectedSizes.includes(size) ? "bg-black text-white" : "bg-[#f0f0f0] text-gray-600"}`}>{size}</button>)}
            </div>
          </div>
          <button onClick={() => { setCategory("All"); setMaxPrice(50000); setSelectedColors([]); setSelectedSizes([]); setSort("featured"); }} className="w-full rounded-full bg-black py-3 text-sm font-medium text-white">Reset filters</button>
        </aside>

        <section>
          <div className="mb-5 flex items-center justify-between"><p className="text-sm text-gray-500">Showing <strong className="text-black">{filteredProducts.length}</strong> products</p><span className="text-sm text-gray-500">Browse our collection</span></div>
          {filteredProducts.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="rounded-2xl bg-[#f7f7f7] px-6 py-16 text-center"><h2 className="text-xl font-bold">No products found</h2><p className="mt-2 text-sm text-gray-500">Try changing or resetting your filters.</p></div>}
          {filteredProducts.length > 0 && <div className="mt-12 flex justify-center border-t border-gray-200 pt-6"><button className="rounded-full border border-gray-300 px-6 py-3 text-sm">1 <span className="px-3 text-gray-300">|</span> 1</button></div>}
        </section>
      </div>
    </main>
  );
}

export default Category;
