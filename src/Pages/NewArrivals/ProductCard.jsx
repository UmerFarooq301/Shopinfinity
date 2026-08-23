// import React, { useState, useCallback } from "react";

// export default function ProductCard({ product, onQuickView }) {
//   const { name, subtitle, price, rating, images = [], tags = [] } = product;
//   const [imgIndex, setImgIndex] = useState(0);
//   const fallback = "https://placehold.co/800x600?text=No+Image";
//   const imgSrc = images[imgIndex] || images[0] || fallback;

//   const handleImgError = useCallback(() => {
//     setImgIndex((prev) => (prev + 1 < images.length ? prev + 1 : prev));
//   }, [images.length]);

//   return (
//     <article className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-50 to-fuchsia-50 shadow-md hover:shadow-2xl transition-all duration-300">
//       {/* Image */}
//       <div className="relative aspect-[4/3] overflow-hidden">
//         <img
//           src={imgSrc}
//           alt={name}
//           onError={handleImgError}
//           loading="lazy"
//           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
//         />

//         {/* Tag Ribbons */}
//         <div className="absolute top-3 left-3 flex flex-col gap-2">
//           {tags.includes("new") && (
//             <span className="bg-amber-500 text-white px-2 py-1 rounded-r-lg text-xs font-semibold shadow-md">
//               NEW
//             </span>
//           )}
//           {tags.includes("sale") && (
//             <span className="bg-red-600 text-white px-2 py-1 rounded-r-lg text-xs font-semibold shadow-md">
//               SALE
//             </span>
//           )}
//           {tags.includes("trending") && (
//             <span className="bg-indigo-600 text-white px-2 py-1 rounded-r-lg text-xs font-semibold shadow-md">
//               HOT
//             </span>
//           )}
//         </div>

//         {/* Quick View Button */}
//         <button
//           onClick={() => onQuickView(product)}
//           className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition"
//         >
//           Quick view
//         </button>
//       </div>

//       {/* Content */}
//       <div className="p-4 sm:p-5 flex flex-col gap-2">
//         <h3 className="text-base sm:text-lg font-bold text-slate-900 line-clamp-2">{name}</h3>
//         <p className="text-xs sm:text-sm text-slate-500 line-clamp-1">{subtitle}</p>

//         {/* Price + Rating */}
//         <div className="flex items-center justify-between mt-2">
//           <div>
//             <div className="text-sm sm:text-base font-bold text-indigo-700">₨{price}</div>
//             <div className="flex text-yellow-400 text-xs mt-1">
//               {Array.from({ length: 5 }, (_, i) => (
//                 <span key={i}>{i < Math.round(rating) ? "★" : "☆"}</span>
//               ))}
//             </div>
//           </div>

//           {/* Floating Add Button */}
//           <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:bg-indigo-700 transition transform hover:scale-105">
//             Add +
//           </button>
//         </div>
//       </div>
//     </article>
//   );
// }


import React, { useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../Components/Navbar/Cart/cartSlice";

export default function ProductCard({ product, onQuickView }) {
  const dispatch = useDispatch();
  const { name, subtitle, price, rating, images = [], tags = [] } = product;
  const [imgIndex, setImgIndex] = useState(0);
  const fallback = "https://placehold.co/800x600?text=No+Image";
  const imgSrc = images[imgIndex] || images[0] || fallback;

  const handleImgError = useCallback(() => {
    setImgIndex((prev) => (prev + 1 < images.length ? prev + 1 : prev));
  }, [images.length]);

  return (
    <article className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-50 to-fuchsia-50 shadow-md hover:shadow-2xl transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={imgSrc}
          alt={name}
          onError={handleImgError}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
        />

        {/* Tag Ribbons */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {tags.includes("new") && (
            <span className="bg-amber-500 text-white px-2 py-1 rounded-r-lg text-xs font-semibold shadow-md">
              NEW
            </span>
          )}
          {tags.includes("sale") && (
            <span className="bg-red-600 text-white px-2 py-1 rounded-r-lg text-xs font-semibold shadow-md">
              SALE
            </span>
          )}
          {tags.includes("trending") && (
            <span className="bg-indigo-600 text-white px-2 py-1 rounded-r-lg text-xs font-semibold shadow-md">
              HOT
            </span>
          )}
        </div>

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView?.(product)}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold shadow-lg opacity-0 group-hover:opacity-100 transition"
        >
          Quick view
        </button>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col gap-2">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 line-clamp-2">{name}</h3>
        <p className="text-xs sm:text-sm text-slate-500 line-clamp-1">{subtitle}</p>

        {/* Price + Rating */}
        <div className="flex items-center justify-between mt-2">
          <div>
            <div className="text-sm sm:text-base font-bold text-indigo-700">₨{price}</div>
            <div className="flex text-yellow-400 text-xs mt-1">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i}>{i < Math.round(rating) ? "★" : "☆"}</span>
              ))}
            </div>
          </div>

          {/* Floating Add Button */}
          <button
            onClick={() => dispatch(addToCart(product))}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:bg-indigo-700 transition transform hover:scale-105"
          >
            Add +
          </button>
        </div>
      </div>
    </article>
  );
}
