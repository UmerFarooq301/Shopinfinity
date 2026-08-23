import React, { useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../Components/Navbar/Cart/cartSlice";

const BEST_SELLERS = [
  {
    id: 1,
    name: "Air Max Running Shoes",
    price: 89.99,
    images: [
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      "https://images.pexels.com/photos/3756042/pexels-photo-3756042.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    ],
  },
  {
    id: 2,
    name: "Leather Crossbody Bag",
    price: 119.99,
    images: [
      "https://images.pexels.com/photos/910155/pexels-photo-910155.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      "https://images.pexels.com/photos/1670770/pexels-photo-1670770.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    ],
  },
  {
    id: 3,
    name: "Slim Fit Denim Jeans",
    price: 69.99,
    images: [
      "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      "https://images.pexels.com/photos/1420879/pexels-photo-1420879.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    ],
  },
  {
    id: 4,
    name: "Wireless Earbuds Pro",
    price: 149.99,
    images: [
      "https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      "https://images.pexels.com/photos/5745189/pexels-photo-5745189.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    ],
  },
];

export default function BestSellers() {
  const dispatch = useDispatch();
  const [activeImages, setActiveImages] = useState(
    BEST_SELLERS.map(() => 0)
  );
  const [focusedIndex, setFocusedIndex] = useState(0);

  const handleImageError = useCallback((productIndex) => {
    setActiveImages((prev) => {
      const updated = [...prev];
      updated[productIndex] =
        (updated[productIndex] + 1) % BEST_SELLERS[productIndex].images.length;
      return updated;
    });
  }, []);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
          Best Sellers
        </h2>

        {/* Image Gallery */}
        <div className="flex gap-6 justify-center items-end overflow-x-auto pb-8 scrollbar-hide">
          {BEST_SELLERS.map((product, idx) => {
            const isFocused = idx === focusedIndex;
            return (
              <div
                key={product.id}
                onMouseEnter={() => setFocusedIndex(idx)}
                className={`relative flex-shrink-0 cursor-pointer transition-all duration-500 ${
                  isFocused ? "scale-110 z-20" : "scale-90 z-10"
                }`}
                style={{ width: isFocused ? "320px" : "240px", height: isFocused ? "420px" : "300px" }}
              >
                <img
                  src={product.images[activeImages[idx]]}
                  alt={product.name}
                  onError={() => handleImageError(idx)}
                  className="w-full h-full object-cover rounded-3xl shadow-xl"
                />

                {/* Overlay Info */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-11/12 bg-black bg-opacity-60 text-white p-3 rounded-2xl flex flex-col items-center">
                  <h3 className="font-semibold text-lg text-center">{product.name}</h3>
                  <p className="font-bold text-indigo-400 mt-1">${product.price.toFixed(2)}</p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-3 w-full py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
