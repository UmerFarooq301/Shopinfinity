import React, { useState, useMemo, useCallback, useId, useEffect, useRef } from "react";
import NEW_ARRIVALS from "./newArrivalsData";
import ProductCard from "./ProductCard";
import QuickViewModal from "./QuickViewModal";

export default function NewArrivals() {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const searchId = useId();
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);

  const filteredList = useMemo(() => {
    let list = [...NEW_ARRIVALS];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    if (filter === "new") list = list.filter((p) => p.tags?.includes("new"));
    if (filter === "trending") list = list.filter((p) => p.tags?.includes("trending"));
    if (filter === "sale") list = list.filter((p) => p.tags?.includes("sale"));
    if (sort === "priceLow") list.sort((a, b) => a.price - b.price);
    else if (sort === "priceHigh") list.sort((a, b) => b.price - a.price);
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, filter, sort]);

  const visible = useMemo(() => filteredList.slice(0, visibleCount), [filteredList, visibleCount]);

  useEffect(() => setVisibleCount(6), [filter, sort, search]);

  const onLoadMore = useCallback(() => setVisibleCount((v) => v + 6), []);
  const onQuickView = useCallback((product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "n" && document.activeElement.tagName !== "INPUT") searchRef.current?.focus();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <main className="bg-gradient-to-b from-white to-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row gap-8 items-center">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold">New Arrivals</h1>
            <p className="mt-4 text-lg text-indigo-100/90">Fresh drops & limited editions — handpicked for Shopfinity shoppers.</p>

            <div className="mt-6 flex flex-wrap gap-3 items-center">
              <div className="flex items-center bg-white rounded-full px-3 py-1">
                <input
                  ref={searchRef}
                  id={searchId}
                  type="search"
                  placeholder="Search new arrivals (press 'n')"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-transparent outline-none px-2 py-2 text-indigo-900 placeholder:text-indigo-300"
                />
              </div>
              <div className="flex gap-2">
                {["all","new","trending","sale"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-2 rounded-full font-semibold text-sm ${filter === f ? "bg-white text-indigo-700" : "bg-white/20 text-white"}`}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
            {NEW_ARRIVALS.slice(0, 4).map((p) => (
              <div key={p.id} className="rounded-lg overflow-hidden bg-white/5 p-1">
                <img src={p.images?.[0]} alt={p.name} className="w-full h-28 object-cover rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row justify-between gap-6 items-start">
          <div>
            <h2 className="text-xl font-bold">Fresh this season</h2>
            <p className="text-sm text-slate-500">Curated picks and limited drops</p>
          </div>
          <div className="flex items-center gap-4">
            <label className="text-sm text-slate-600">Sort</label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-3 py-2 rounded-lg border">
              <option value="latest">Latest</option>
              <option value="priceLow">Price: Low → High</option>
              <option value="priceHigh">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr">
          {visible.length === 0 ? (
            <div className="col-span-full text-center py-20 text-slate-500">No items found</div>
          ) : (
            visible.map((p) => <ProductCard key={p.id} product={p} onQuickView={onQuickView} />)
          )}
        </div>

        {visibleCount < filteredList.length && (
          <div className="mt-8 flex justify-center">
            <button onClick={onLoadMore} className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">Load more</button>
          </div>
        )}

        <div className="mt-6 text-sm text-slate-500 text-center">Showing {visible.length} of {filteredList.length} items</div>
      </section>

      {quickViewProduct && <QuickViewModal product={quickViewProduct} onClose={closeQuickView} />}
    </main>
  );
}