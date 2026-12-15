
import Button from "../components/Button";

function Cart() {
  const cartItems = [
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 25000,
      quantity: 2,
    },
    {
      id: 2,
      name: "Blue Denim Jeans",
      price: 45000,
      quantity: 1,
    },
  ];

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">

      <h1 className="mb-10 text-4xl font-black">
        YOUR CART
      </h1>

      <div className="grid gap-10 md:grid-cols-3">

        <div className="space-y-6 md:col-span-2">

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl border p-6"
            >
              <div>
                <h2 className="font-bold">{item.name}</h2>
                <p className="mt-2 text-gray-500">
                  Quantity: {item.quantity}
                </p>
                <p className="mt-2 font-bold">
                  ₦{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            </div>
          ))}

        </div>

        <div className="h-fit rounded-2xl border p-6">

          <h2 className="mb-6 text-2xl font-bold">
            Order Summary
          </h2>

          <div className="mb-6 flex justify-between">
            <span>Total</span>
            <strong>₦{total.toLocaleString()}</strong>
          </div>

          <Button>Checkout</Button>

        </div>

      </div>

    </main>
  );
}

export default Cart;
