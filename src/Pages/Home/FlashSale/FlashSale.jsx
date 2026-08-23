import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../Components/Navbar/Cart/cartSlice";

import FlashWatch from "../../../assets/FlashWatch.webp";
import SmartWatch from "../../../assets/SmartWatch.webp";
import GamingMouse from "../../../assets/GamingMouse.webp";
import BluetoothSpeaker from "../../../assets/BluetoothSpeaker.webp";

export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({});
  const dispatch = useDispatch();

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 49.99,
      oldPrice: 89.99,
      images: [FlashWatch],
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 79.99,
      oldPrice: 129.99,
      images: [SmartWatch],
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: 29.99,
      oldPrice: 59.99,
      images: [GamingMouse],
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 39.99,
      oldPrice: 69.99,
      images: [BluetoothSpeaker],
    },
  ];

  useEffect(() => {
    const target = new Date();
    target.setHours(target.getHours() + 5);

    const interval = setInterval(() => {
      const now = new Date();
      const difference = target - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ expired: true });
      } else {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Flash Sale</h2>
          <div className="mt-4 md:mt-0 text-lg font-semibold text-red-600">
            {timeLeft.expired ? (
              "Sale Ended"
            ) : (
              <span>
                Ends in:{" "}
                {timeLeft.hours?.toString().padStart(2, "0")}:
                {timeLeft.minutes?.toString().padStart(2, "0")}:
                {timeLeft.seconds?.toString().padStart(2, "0")}
              </span>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-slate-900 font-bold text-xl">
                    ${product.price}
                  </span>
                  <span className="text-gray-400 line-through">
                    ${product.oldPrice}
                  </span>
                </div>
                <button
                  onClick={() => handleAdd(product)}
                  className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
