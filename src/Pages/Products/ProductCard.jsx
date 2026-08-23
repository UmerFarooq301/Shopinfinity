
// import React, { useEffect, useState } from "react";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../store/cartSlice";

// const PLACEHOLDER = "https://placehold.co/800x600?text=No+Image";

// export default function ProductCard({ product }) {
//   const dispatch = useDispatch();

//   const sources =
//     (product.images && Array.isArray(product.images) && product.images.slice()) ||
//     (product.image ? [product.image] : []);

//   if (sources.length === 0) sources.push(PLACEHOLDER);

//   const [idx, setIdx] = useState(0);
//   const [currentSrc, setCurrentSrc] = useState(sources[0]);

//   useEffect(() => {
//     setIdx(0);
//     setCurrentSrc(sources[0]);
//   }, [product.id]);

//   const handleError = () => {
//     if (idx + 1 < sources.length) {
//       const next = idx + 1;
//       setIdx(next);
//       setCurrentSrc(sources[next]);
//     } else {
//       setCurrentSrc(PLACEHOLDER);
//     }
//   };

//   return (
//     <article className="group rounded-xl bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition overflow-hidden">
//       <div className="aspect-[4/3] relative overflow-hidden bg-slate-50">
//         {product.isNew && (
//           <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
//             New
//           </span>
//         )}

//         <img
//           src={currentSrc}
//           alt={product.name}
//           loading="lazy"
//           onError={handleError}
//           className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
//         />
//       </div>

//       <div className="p-3">
//         <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
//           {product.name}
//         </h3>

//         <p className="text-xs text-slate-500 mt-1 mb-2">
//           ⭐ {product.rating ?? "—"} ({product.reviews ?? 0})
//         </p>

//         <div className="flex justify-between items-center">
//           <span className="font-bold text-slate-800">₨{product.price}</span>
//           <button
//             onClick={() => dispatch(addToCart(product))}
//             className="bg-indigo-600 text-white px-3 py-1 text-sm rounded-md hover:bg-indigo-700 transition"
//           >
//             Add
//           </button>
//         </div>
//       </div>
//     </article>
//   );
// }



import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";

const PLACEHOLDER = "https://placehold.co/800x600?text=No+Image";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const sources =
    (product.images && Array.isArray(product.images) && product.images.slice()) ||
    (product.image ? [product.image] : []);

  if (sources.length === 0) sources.push(PLACEHOLDER);

  const [idx, setIdx] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(sources[0]);

  useEffect(() => {
    setIdx(0);
    setCurrentSrc(sources[0]);
  }, [product.id]);

  const handleError = () => {
    if (idx + 1 < sources.length) {
      const next = idx + 1;
      setIdx(next);
      setCurrentSrc(sources[next]);
    } else {
      setCurrentSrc(PLACEHOLDER);
    }
  };

  return (
    <article className="group rounded-xl bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition overflow-hidden">
      <div className="aspect-[4/3] relative overflow-hidden bg-slate-50">
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </span>
        )}

        <img
          src={currentSrc}
          alt={product.name}
          loading="lazy"
          onError={handleError}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-3">
        <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-xs text-slate-500 mt-1 mb-2">
          ⭐ {product.rating ?? "—"} ({product.reviews ?? 0})
        </p>

        <div className="flex justify-between items-center">
          <span className="font-bold text-slate-800">₨{product.price}</span>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="bg-indigo-600 text-white px-3 py-1 text-sm rounded-md hover:bg-indigo-700 transition"
          >
            Add +
          </button>
        </div>
      </div>
    </article>
  );
}
