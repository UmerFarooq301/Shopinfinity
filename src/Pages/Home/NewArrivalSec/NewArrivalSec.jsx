import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../Components/Navbar/Cart/cartSlice";

const NEW_ARRIVALS = [
  {
    id: 1,
    name: "Classic White Sneakers",
    price: 49.99,
    images: [
      "https://images.pexels.com/photos/8979070/pexels-photo-8979070.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
      "https://images.pexels.com/photos/27008322/pexels-photo-27008322.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    ],
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 79.99,
    images: [
      "https://images.unsplash.com/photo-1618354691385-22e9b02fc7e9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 129.99,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 4,
    name: "Laptops 2025",
    price: 199.99,
    images: [
      "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 5,
    name: "Leather Handbag",
    price: 99.99,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: 6,
    name: "Running Shoes",
    price: 59.99,
    images: [
      "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
    ],
  },
];

export default function NewArrivals() {
  const [visibleCount, setVisibleCount] = useState(4);
  const dispatch = useDispatch(); // Redux dispatch

  const handleLoadMore = () => setVisibleCount((prev) => prev + 2);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <section className="py-12 bg-gray-50" id="new-arrivals">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="mb-7">
          <h2 className="text-3xl font-bold">New Arrivals</h2>
          <p className="text-gray-600 mt-2">
            Discover the latest products just added to our collection.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {NEW_ARRIVALS.slice(0, visibleCount).map((item) => (
            <ProductCard key={item.id} product={item} onAdd={handleAdd} />
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < NEW_ARRIVALS.length && (
          <div className="text-center mt-8">
            <button
              onClick={handleLoadMore}
              className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition cursor-pointer"
            >
              Load More
            </button>
          </div>
        )}

        {/* View All Link */}
        <div className="text-center mt-6">
          <a
            href="/new-arrivals"
            className="text-blue-600 font-medium hover:underline"
          >
            View All New Arrivals →
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  const [imgIndex, setImgIndex] = useState(0);

  const handleImageError = () => {
    if (imgIndex < product.images.length - 1) {
      setImgIndex(imgIndex + 1);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">
      <img
        src={product.images[imgIndex]}
        alt={product.name}
        className="w-full h-56 object-cover"
        onError={handleImageError}
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-slate-900 font-bold mt-2">${product.price}</p>
        <button
          onClick={() => onAdd(product)}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition cursor-pointer"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

