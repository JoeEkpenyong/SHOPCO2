
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";

function Home() {
  const products = [
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 25000,
      image: "https://placehold.co/500x600/f0f0f0/111111?text=White+T-Shirt",
    },
    {
      id: 2,
      name: "Black Casual Shirt",
      price: 35000,
      image: "https://placehold.co/500x600/e5e5e5/111111?text=Black+Shirt",
    },
    {
      id: 3,
      name: "Blue Denim Jeans",
      price: 45000,
      image: "https://placehold.co/500x600/dedede/111111?text=Denim+Jeans",
    },
    {
      id: 4,
      name: "Classic Jacket",
      price: 65000,
      image: "https://placehold.co/500x600/eeeeee/111111?text=Jacket",
    },
  ];

  return (
    <main>

      <section className="bg-gray-100 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <h1 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">
            FIND CLOTHES THAT MATCH YOUR STYLE
          </h1>

          <p className="mt-6 max-w-xl text-gray-600">
            Discover fashion that reflects your personality
            and makes you feel confident.
          </p>

          <div className="mt-8">
            <Button>Shop Now</Button>
          </div>

        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">

          <h2 className="mb-10 text-center text-4xl font-black">
            NEW ARRIVALS
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

        </div>
      </section>

      <section className="bg-gray-100 px-6 py-16 text-center">
        <h2 className="text-4xl font-black">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-12 text-2xl font-bold">
            Casual
          </div>

          <div className="rounded-2xl bg-white p-12 text-2xl font-bold">
            Formal
          </div>

          <div className="rounded-2xl bg-white p-12 text-2xl font-bold">
            Party
          </div>

          <div className="rounded-2xl bg-white p-12 text-2xl font-bold">
            Gym
          </div>
        </div>
      </section>

    </main>
  );
}

export default Home;
