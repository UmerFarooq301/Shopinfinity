import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../Components/Navbar/Cart/cartSlice";
import categories from "../../Pages/Categories/Categories";
import categoryProducts from "../../Pages/Categories/CategoryProducts";

function CategoryPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const category = categories.find((cat) => cat.slug === slug);

  if (!category) return <h2 className="text-red-600 p-6">Category not found</h2>;

  const products = categoryProducts[category.products];

  if (!products || products.length === 0)
    return <h2 className="text-gray-700 p-6">No products available in this category</h2>;

  const handleAddToCart = (product) => {
    // Wrap single image in images array for the cart
    const productWithImages = { ...product, images: [product.image] };
    dispatch(addToCart(productWithImages));
  };

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">{category.name} Collection</h1>
          <p className="text-sm text-slate-600">
            Explore the best picks from our {category.name} category
          </p>
        </header>

        {/* Products Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((item, idx) => (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative rounded-xl overflow-hidden transition-all duration-300 ${
                hoveredIndex === idx ? "z-20 scale-105 shadow-2xl" : "z-0"
              }`}
            >
              {/* Image box */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredIndex === idx ? "scale-125" : "scale-100"
                  }`}
                />
                <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  New
                </span>
              </div>

              {/* Text box */}
              <div className="p-3 text-center">
                <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">{item.name}</h3>
                <p className="font-bold text-slate-800 mt-1">Rs {item.price}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex-1 bg-indigo-600 text-white text-sm py-2 rounded-md hover:bg-indigo-700 transition cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <button className="px-3 py-2 text-sm rounded-md ring-1 ring-slate-200 text-slate-700 hover:bg-slate-50 transition">
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryPage;

