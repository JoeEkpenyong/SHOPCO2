import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";

const products = [
  { id: 1, name: "Gradient Graphic T-shirt", price: 14500, originalPrice: 18000, discount: 19, currency: "$", category: "Casual", rating: "4.5", image: "/assets/images/image 7.png", color: "White", sizes: ["Small", "Medium", "Large"], style: "T-shirts" },
  { id: 2, name: "Polo with Tipping Details", price: 18000, originalPrice: 22000, discount: 18, currency: "$", category: "Casual", rating: "4.7", image: "/assets/images/image 8.png", color: "Green", sizes: ["Medium", "Large", "XL"], style: "Polos" },
  { id: 3, name: "Black Striped T-shirt", price: 24000, originalPrice: 30000, discount: 20, currency: "$", category: "Casual", rating: "4.6", image: "/assets/images/image 9.png", color: "Black", sizes: ["Small", "Medium", "Large"], style: "T-shirts" },
  { id: 4, name: "Skinny Fit Jeans", price: 16000, originalPrice: 20000, discount: 20, currency: "$", category: "Casual", rating: "4.4", image: "/assets/images/image 10.png", color: "Blue", sizes: ["Small", "Medium", "XL"], style: "Jeans" },
  { id: 5, name: "Checkered Shirt", price: 22000, originalPrice: 28000, discount: 21, currency: "$", category: "Casual", rating: "4.8", image: "/assets/images/image 7-1.png", color: "Red", sizes: ["Medium", "Large", "XL"], style: "Shirts" },
  { id: 6, name: "Sleeve Striped T-shirt", price: 35000, originalPrice: 42000, discount: 17, currency: "$", category: "Casual", rating: "4.9", image: "/assets/images/image 8-1.png", color: "Orange", sizes: ["Small", "Medium", "Large"], style: "T-shirts" },
  { id: 7, name: "Vertical Striped Shirt", price: 28000, originalPrice: 35000, discount: 20, currency: "$", category: "Casual", rating: "4.5", image: "/assets/images/image 9-1.png", color: "Blue", sizes: ["Medium", "Large", "XL"], style: "Shirts" },
  { id: 8, name: "Courage Graphic T-shirt", price: 32000, originalPrice: 40000, discount: 20, currency: "$", category: "Casual", rating: "4.6", image: "/assets/images/image 10-1.png", color: "Black", sizes: ["Small", "Large", "XL"], style: "T-shirts" },
];

const money = (amount) => `${amount.toLocaleString("en-US")}`;
const colorOptions = [
  { name: "Green", value: "#00C12B" }, { name: "Red", value: "#F50606" },
  { name: "Yellow", value: "#F5DD06" }, { name: "Orange", value: "#F57906" },
  { name: "Blue", value: "#063AF5" }, { name: "Purple", value: "#7D06F5" },
  { name: "Pink", value: "#F506A4" }, { name: "White", value: "#FFFFFF" },
  { name: "Black", value: "#000000" }, { name: "Brown", value: "#825D3A" },
];
const sizes = ["XX-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
const dressStyles = ["Casual", "Formal", "Party", "Gym"];

function SectionTitle({ children }) {
  return <h2 className="text-base font-bold text-black">{children}</h2>;
}

function Category() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "Casual";
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedStyles, setSelectedStyles] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const toggle = (value, values, setter) => setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      (category === "All" || product.category.toLowerCase() === category.toLowerCase()) &&
      product.price <= maxPrice &&
      (!selectedColors.length || selectedColors.includes(product.color)) &&
      (!selectedSizes.length || selectedSizes.some((size) => product.sizes.includes(size))) &&
      (!selectedStyles.length || selectedStyles.includes(product.category)) &&
      (!selectedCategories.length || selectedCategories.includes(product.style))
    );
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => Number(b.rating) - Number(a.rating));
    return result;
  }, [category, maxPrice, selectedColors, selectedSizes, selectedStyles, selectedCategories, sort]);

  const resetFilters = () => {
    setCategory("Casual"); setMaxPrice(50000); setSelectedColors([]);
    setSelectedSizes([]); setSelectedStyles([]); setSelectedCategories([]); setSort("popular");
  };

  return (
    <main id="main-content" className="mx-auto max-w-[1240px] px-4 pb-24 pt-6 sm:px-6 lg:px-0 lg:pt-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-black/50">
        <a href="/" className="hover:text-black">Home</a>
        <span>/</span><a href="/shop" className="hover:text-black">Casual</a>
      </nav>

      <div className="grid gap-5 lg:grid-cols-[295px_minmax(0,1fr)] lg:gap-5">
        <aside className="h-fit rounded-[20px] border border-black/10 px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between pb-5">
            <h2 className="text-xl font-bold">Filters</h2>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-black/40" fill="none"><path d="M4 7h16M7 12h10m-7 5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
          </div>

          <div className="border-t border-black/10 py-5">
            {categories.map((item) => <button key={item} type="button" aria-pressed={selectedCategories.includes(item)} onClick={() => toggle(item, selectedCategories, setSelectedCategories)} className="mb-4 flex w-full items-center justify-between text-left text-sm text-black/60 last:mb-0">{item}<span className={selectedCategories.includes(item) ? "font-bold text-black" : "text-2xl leading-4 text-black/30"}>{selectedCategories.includes(item) ? "✓" : "›"}</span></button>)}
          </div>

          <div className="border-t border-black/10 py-5">
            <div className="mb-5 flex items-center justify-between"><SectionTitle>Price</SectionTitle><span className="text-xs text-black/50">{money(maxPrice)}</span></div>
            <input aria-label="Maximum price" type="range" min="10000" max="50000" step="1000" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} className="h-1.5 w-full cursor-pointer accent-black"/>
            <div className="mt-3 flex justify-between text-xs text-black/50"><span>$10,000</span><span>$50,000</span></div>
          </div>

          <div className="border-t border-black/10 py-5">
            <SectionTitle>Colors</SectionTitle>
            <div className="mt-4 grid grid-cols-5 gap-x-2 gap-y-3">
              {colorOptions.map((color) => <button key={color.name} title={color.name} aria-label={color.name} aria-pressed={selectedColors.includes(color.name)} onClick={() => toggle(color.name, selectedColors, setSelectedColors)} className={`flex h-9 w-9 items-center justify-center rounded-full border border-black/10 ${selectedColors.includes(color.name) ? "ring-2 ring-black ring-offset-2" : ""}`} style={{ backgroundColor: color.value }}>{selectedColors.includes(color.name) && <span className={color.name === "White" || color.name === "Yellow" ? "text-black" : "text-white"}>✓</span>}</button>)}
            </div>
          </div>

          <div className="border-t border-black/10 py-5">
            <SectionTitle>Size</SectionTitle>
            <div className="mt-4 flex flex-wrap gap-2">
              {sizes.map((size) => <button key={size} type="button" aria-pressed={selectedSizes.includes(size)} onClick={() => toggle(size, selectedSizes, setSelectedSizes)} className={`rounded-full px-4 py-2.5 text-xs transition-colors ${selectedSizes.includes(size) ? "bg-black text-white" : "bg-[#F0F0F0] text-black/60 hover:bg-black hover:text-white"}`}>{size}</button>)}
            </div>
          </div>

          <div className="border-t border-black/10 py-5">
            <SectionTitle>Dress Style</SectionTitle>
            <div className="mt-4 space-y-4">
              {dressStyles.map((style) => <button key={style} type="button" aria-pressed={selectedStyles.includes(style)} onClick={() => toggle(style, selectedStyles, setSelectedStyles)} className={`flex w-full items-center justify-between text-sm ${selectedStyles.includes(style) ? "font-semibold text-black" : "text-black/60"}`}>{style}<span className="text-xl text-black/30">{selectedStyles.includes(style) ? "✓" : "›"}</span></button>)}
            </div>
          </div>
          <button onClick={resetFilters} className="w-full rounded-full bg-black py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-80">Apply Filter</button>
        </aside>

        <section className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-[32px] font-bold uppercase leading-none sm:text-[40px]">{category === "All" ? "Casual" : category}</h1>
            <div className="flex items-center gap-2 text-sm text-black/50">
              <span aria-live="polite" aria-atomic="true" className="hidden sm:inline">Showing {filteredProducts.length} of {products.length} Products</span>
              <span className="sm:hidden">{filteredProducts.length} Products</span>
              <label className="flex items-center gap-1.5">Sort by:
                <select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)} className="max-w-[130px] bg-transparent font-medium text-black outline-none">
                  <option value="popular">Most Popular</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="rating">Top Rated</option>
                </select>
              </label>
            </div>
          </div>

          {filteredProducts.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-5">
            {filteredProducts.map((product) => <ProductCard key={product.id} product={product}/>)}
          </div> : <div className="rounded-2xl bg-[#F0F0F0] px-6 py-16 text-center"><h2 className="text-xl font-bold">No products found</h2><p className="mt-2 text-sm text-black/50">Try adjusting your filters.</p><button onClick={resetFilters} className="mt-5 rounded-full bg-black px-7 py-3 text-sm text-white">Reset Filters</button></div>}

          <div className="mt-10 flex items-center justify-between border-t border-black/10 pt-5">
            <button className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-4 py-2.5 text-sm font-medium"><img src="/assets/vectors/Vector (17).svg" alt="" className="h-3 w-3"/>Previous</button>
            <div className="flex items-center gap-1.5"><button className="h-10 w-10 rounded-lg bg-black text-sm text-white">1</button><button className="h-10 w-10 rounded-lg text-sm text-black/50 hover:bg-[#F0F0F0]">2</button><button className="h-10 w-10 rounded-lg text-sm text-black/50 hover:bg-[#F0F0F0]">3</button><span className="px-1 text-black/40">...</span><button className="h-10 w-10 rounded-lg text-sm text-black/50 hover:bg-[#F0F0F0]">8</button></div>
            <button className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-4 py-2.5 text-sm font-medium">Next<img src="/assets/vectors/Vector (18).svg" alt="" className="h-3 w-3"/></button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Category;
