// import React, {
//   useState,
//   useEffect,
//   useMemo,
//   useCallback,
//   useRef,
//   useId,
// } from "react";
// import ProductCard from "./ProductCard";
// import DEMO_PRODUCTS from "./demoProducts";
// import { ProductsProvider, useProductsContext } from "./ProductsContext";

// const CATEGORIES = [
//   "all",
//   "Men’s Traditional Wear",
//   "Casual & Western Wear",
//   "Women’s Clothing",
//   "Footwear",
//   "Watches & Accessories",
//   "Electronics & Gadgets",
//   "Sports & Fitness",
//   "Groceries & Essentials",
//   "Kid & Toys",
//   "Pet Care & Supplies",
// ];

// function useResponsivePerPage() {
//   const [perPage, setPerPage] = useState(8);

//   useEffect(() => {
//     function updatePerPage() {
//       if (window.innerWidth >= 1024) {
//         setPerPage(8);
//       } else if (window.innerWidth >= 768) {
//         setPerPage(6);
//       } else {
//         setPerPage(4);
//       }
//     }

//     updatePerPage();
//     window.addEventListener("resize", updatePerPage);
//     return () => window.removeEventListener("resize", updatePerPage);
//   }, []);

//   return perPage;
// }

// function SearchBar() {
//   const { setSearch } = useProductsContext();
//   const [input, setInput] = useState("");
//   const timeoutRef = useRef(null);
//   const id = useId();

//   const handleChange = useCallback(
//     (e) => {
//       const value = e.target.value;
//       setInput(value);
//       if (timeoutRef.current) clearTimeout(timeoutRef.current);
//       timeoutRef.current = setTimeout(() => setSearch(value), 400);
//     },
//     [setSearch]
//   );

//   return (
//     <input
//       id={id}
//       type="text"
//       placeholder="Search products..."
//       value={input}
//       onChange={handleChange}
//       className="w-full sm:w-64 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
//     />
//   );
// }

// function Filters() {
//   const { category, setCategory, sort, setSort } = useProductsContext();

//   return (
//     <div className="flex flex-wrap gap-3 items-center">
//       <select
//         value={category}
//         onChange={(e) => setCategory(e.target.value)}
//         className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
//       >
//         {CATEGORIES.map((c) => (
//           <option key={c} value={c}>
//             {c === "all" ? "All Categories" : c}
//           </option>
//         ))}
//       </select>

//       <select
//         value={sort}
//         onChange={(e) => setSort(e.target.value)}
//         className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
//       >
//         <option value="default">Sort: Default</option>
//         <option value="priceLow">Price: Low → High</option>
//         <option value="priceHigh">Price: High → Low</option>
//         <option value="rating">Top Rated</option>
//       </select>
//     </div>
//   );
// }

// function Pagination({ total, current, onPageChange, perPage }) {
//   const pages = Math.ceil(total / perPage);
//   if (pages <= 1) return null;

//   return (
//     <div className="flex justify-center items-center mt-8 gap-2">
//       <button
//         disabled={current === 1}
//         onClick={() => onPageChange(current - 1)}
//         className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
//       >
//         Prev
//       </button>

//       {Array.from({ length: pages }).map((_, i) => (
//         <button
//           key={i}
//           onClick={() => onPageChange(i + 1)}
//           className={`px-3 py-1 rounded ${
//             current === i + 1
//               ? "bg-indigo-600 text-white"
//               : "bg-slate-200 hover:bg-slate-300"
//           }`}
//         >
//           {i + 1}
//         </button>
//       ))}

//       <button
//         disabled={current === pages}
//         onClick={() => onPageChange(current + 1)}
//         className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
//       >
//         Next
//       </button>
//     </div>
//   );
// }

// function ProductsList() {
//   const { search, category, sort } = useProductsContext();
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(1);
//   const perPage = useResponsivePerPage();

//   useEffect(() => {
//     setLoading(true);
//     const t = setTimeout(() => setLoading(false), 500);
//     return () => clearTimeout(t);
//   }, [search, category, sort, page, perPage]);

//   const filtered = useMemo(() => {
//     let list = [...DEMO_PRODUCTS];

//     if (category !== "all") {
//       list = list.filter((p) => p.category === category);
//     }

//     if (search) {
//       list = list.filter((p) =>
//         p.name.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     switch (sort) {
//       case "priceLow":
//         list.sort((a, b) => a.price - b.price);
//         break;
//       case "priceHigh":
//         list.sort((a, b) => b.price - a.price);
//         break;
//       case "rating":
//         list.sort((a, b) => b.rating - a.rating);
//         break;
//       default:
//         break;
//     }

//     return list;
//   }, [search, category, sort]);

//   const paginated = useMemo(() => {
//     const start = (page - 1) * perPage;
//     return filtered.slice(start, start + perPage);
//   }, [filtered, page, perPage]);

//   useEffect(() => {
//     setPage(1);
//   }, [search, category, sort, perPage]);

//   return (
//     <>
//       <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
//         {loading
//           ? Array.from({ length: perPage }).map((_, i) => (
//               <div
//                 key={i}
//                 className="animate-pulse rounded-xl bg-white/70 p-3 ring-1 ring-slate-200"
//               >
//                 <div className="aspect-[4/3] bg-slate-200 rounded-xl mb-3" />
//                 <div className="h-4 w-2/3 bg-slate-200 rounded mb-2" />
//                 <div className="h-4 w-1/2 bg-slate-200 rounded" />
//               </div>
//             ))
//           : paginated.map((p) => <ProductCard key={p.id} product={p} />)}
//       </div>

//       {/* Pagination */}
//       {!loading && (
//         <Pagination
//           total={filtered.length}
//           current={page}
//           onPageChange={setPage}
//           perPage={perPage}
//         />
//       )}
//     </>
//   );
// }

// export default function ProductsPage() {
//   return (
//     <ProductsProvider>
//       <section className="bg-gradient-to-b from-white to-slate-50 py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Header */}
//           <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">
//                 All Products
//               </h1>
//               <p className="text-sm text-slate-600">
//                 Browse our full collection
//               </p>
//             </div>
//             <div className="flex flex-col sm:flex-row gap-3">
//               <SearchBar />
//               <Filters />
//             </div>
//           </header>

//           {/* Products List */}
//           <ProductsList />
//         </div>
//       </section>
//     </ProductsProvider>
//   );
// }





import React, { useState, useEffect, useMemo, useCallback, useRef, useId } from "react";
import ProductCard from "./ProductCard";
import DEMO_PRODUCTS from "./demoProducts";
import { ProductsProvider, useProductsContext } from "./ProductsContext";

const CATEGORIES = [
  "all",
  "Men’s Traditional Wear",
  "Casual & Western Wear",
  "Women’s Clothing",
  "Footwear",
  "Watches & Accessories",
  "Electronics & Gadgets",
];

function useResponsivePerPage() {
  const [perPage, setPerPage] = useState(8);

  useEffect(() => {
    function updatePerPage() {
      if (window.innerWidth >= 1024) setPerPage(8);
      else if (window.innerWidth >= 768) setPerPage(6);
      else setPerPage(4);
    }
    updatePerPage();
    window.addEventListener("resize", updatePerPage);
    return () => window.removeEventListener("resize", updatePerPage);
  }, []);

  return perPage;
}

function SearchBar() {
  const { setSearch } = useProductsContext();
  const [input, setInput] = useState("");
  const timeoutRef = useRef(null);
  const id = useId();

  const handleChange = useCallback(
    (e) => {
      const value = e.target.value;
      setInput(value);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setSearch(value), 400);
    },
    [setSearch]
  );

  return (
    <input
      id={id}
      type="text"
      placeholder="Search products..."
      value={input}
      onChange={handleChange}
      className="w-full sm:w-64 px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
    />
  );
}

function Filters() {
  const { category, setCategory, sort, setSort } = useProductsContext();

  return (
    <div className="flex flex-wrap gap-3 items-center mt-4">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c === "all" ? "All Categories" : c}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
      >
        <option value="default">Sort: Default</option>
        <option value="priceLow">Price: Low → High</option>
        <option value="priceHigh">Price: High → Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
}

function Pagination({ total, current, onPageChange, perPage }) {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;

  return (
    <div className="flex justify-center items-center mt-8 gap-2">
      <button
        disabled={current === 1}
        onClick={() => onPageChange(current - 1)}
        className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
      >
        Prev
      </button>

      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          className={`px-3 py-1 rounded ${
            current === i + 1
              ? "bg-indigo-600 text-white"
              : "bg-slate-200 hover:bg-slate-300"
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button
        disabled={current === pages}
        onClick={() => onPageChange(current + 1)}
        className="px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

function ProductsList() {
  const { search, category, sort } = useProductsContext();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const perPage = useResponsivePerPage();

  const filtered = useMemo(() => {
    let list = [...DEMO_PRODUCTS];
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (search) list = list.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    switch (sort) {
      case "priceLow":
        list.sort((a, b) => a.price - b.price);
        break;
      case "priceHigh":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [search, category, sort]);

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page, perPage]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [search, category, sort, page, perPage]);

  useEffect(() => setPage(1), [search, category, sort, perPage]);

  return (
    <>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: perPage }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] bg-slate-200 animate-pulse rounded-xl"
              ></div>
            ))
          : paginated.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>

      <Pagination total={filtered.length} current={page} onPageChange={setPage} perPage={perPage} />
    </>
  );
}

export default function ProductsPage() {
  return (
    <ProductsProvider>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Products</h1>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <SearchBar />
          <Filters />
        </div>
        <ProductsList />
      </div>
    </ProductsProvider>
  );
}
