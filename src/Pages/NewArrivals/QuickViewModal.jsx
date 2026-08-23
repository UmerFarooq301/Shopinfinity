import React, { useEffect, useState, useCallback, useRef } from "react";

export default function QuickViewModal({ product, onClose }) {
  const escHandler = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  const dialogRef = useRef(null);

  useEffect(() => {
    document.addEventListener("keydown", escHandler);
    const prevActive = document.activeElement;
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", escHandler);
      prevActive?.focus();
    };
  }, [escHandler]);

  if (!product) return null;

  const [index, setIndex] = useState(0);
  const images = product.images || [];
  const img = images[index] || "https://placehold.co/900x600?text=No+Image";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div ref={dialogRef} tabIndex={-1} className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="bg-slate-100 p-4 flex items-center justify-center">
            <img
              src={img}
              alt={product.name}
              className="max-h-[60vh] object-contain"
              onError={() => setIndex((p) => (p + 1 < images.length ? p + 1 : p))}
            />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <p className="text-sm text-slate-500 mt-2">{product.subtitle}</p>
            <div className="mt-4 flex items-center gap-4">
              <div className="text-xl font-bold">₨{product.price}</div>
              <div className="text-sm text-slate-600">⭐ {product.rating}</div>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700">
                Add to cart
              </button>
              <button onClick={onClose} className="border px-4 py-2 rounded-lg font-semibold">Close</button>
            </div>
            <div className="mt-8 flex gap-2">
              {images.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-16 h-16 rounded overflow-hidden ring-1 ${index === i ? "ring-indigo-600" : "ring-slate-200"}`}
                >
                  <img src={s} alt={`${product.name} ${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <button onClick={onClose} className="absolute top-3 right-3 text-slate-600 hover:text-slate-900">✕</button>
      </div>
    </div>
  );
}