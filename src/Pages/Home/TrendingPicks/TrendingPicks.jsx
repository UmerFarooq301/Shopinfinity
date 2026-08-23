import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../Components/Navbar/Cart/cartSlice";
import UrbanPackLaptop from "../../../assets/UrbanPackLaptop.webp";

const FALLBACK_IMG = "https://placehold.co/600x450?text=Shopinfinity";

const fmt = (n) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(n);

const FILTERS = [
  { id: "trending", label: "Trending" },
  { id: "foryou", label: "For You" },
  { id: "under5k", label: "Under ₨5,000" },
  { id: "bestsellers", label: "Best Sellers" },
  { id: "new", label: "New Drops" },
];

const DEMO_PRODUCTS = [
  {
    id: "p1",
    name: "AeroFit Smartwatch S3",
    category: "wearables",
    price: 6999,
    compareAt: 8999,
    rating: 4.6,
    reviews: 214,
    bestseller: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1200&q=80",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p2",
    name: "WavePods Pro ANC",
    category: "audio",
    price: 4499,
    compareAt: 5999,
    rating: 4.4,
    reviews: 178,
    bestseller: true,
    images: [
      "https://cdn.pixabay.com/photo/2022/01/12/18/24/man-6933543_640.jpg",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p3",
    name: "StreetRun Sneakers V2",
    category: "footwear",
    price: 5199,
    rating: 4.2,
    reviews: 96,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p4",
    name: "Glide Over-Ear Headphones",
    category: "audio",
    price: 3899,
    compareAt: 4999,
    rating: 4.5,
    reviews: 132,
    images: [
      "https://cdn.pixabay.com/photo/2018/09/17/14/27/headphones-3683983_1280.jpg",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p5",
    name: "UrbanPack Laptop 15.6”",
    category: "bags",
    price: 3499,
    rating: 4.1,
    reviews: 71,
    isNew: true,
    images: [UrbanPackLaptop, FALLBACK_IMG],
  },
  {
    id: "p6",
    name: "PulseTrack Men’s Runner",
    category: "footwear",
    price: 4699,
    compareAt: 5699,
    rating: 4.3,
    reviews: 154,
    bestseller: true,
    images: [
      "https://cdn.pixabay.com/photo/2014/06/18/18/41/running-shoe-371624_640.jpg",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p7",
    name: "Minimal Cotton Tee",
    category: "fashion",
    price: 1999,
    rating: 4.0,
    reviews: 62,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p8",
    name: "Chrono Steel Watch",
    category: "wearables",
    price: 9399,
    compareAt: 11999,
    rating: 4.7,
    reviews: 301,
    bestseller: true,
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p9",
    name: "ProRider Sports Cycle X1",
    category: "sports",
    price: 18999,
    compareAt: 22999,
    rating: 4.7,
    reviews: 312,
    bestseller: true,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
      FALLBACK_IMG,
    ],
  },
  {
    id: "p10",
    name: "FlexFit Gym Accessories Set",
    category: "fitness",
    price: 4999,
    compareAt: 6999,
    rating: 4.5,
    reviews: 187,
    isNew: true,
    images: [
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1200&q=80",
      FALLBACK_IMG,
    ],
  },
];

function SmartImage({ srcList, alt, className }) {
  const [i, setI] = useState(0);
  const src = srcList[i] || FALLBACK_IMG;

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() =>
        setI((prev) => (prev + 1 < srcList.length ? prev + 1 : prev))
      }
      className={className}
    />
  );
}

function ProductCard({ product, onAdd }) {
  const discount =
    product.compareAt && product.compareAt > product.price
      ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
      : 0;

  return (
    <article className="group rounded-xl bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition overflow-hidden">
      <div className="aspect-[4/3] relative overflow-hidden">
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            New
          </span>
        )}
        <SmartImage
          srcList={product.images}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-3">
        <h3 className="text-sm font-semibold text-slate-900 line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-bold">{fmt(product.price)}</span>
          {product.compareAt > 0 && (
            <span className="text-xs line-through text-slate-400">
              {fmt(product.compareAt)}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-2 text-xs text-slate-600">
          ⭐ {product.rating.toFixed(1)} <span>({product.reviews})</span>
        </div>
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => onAdd(product)}
            className="flex-1 bg-indigo-600 text-white text-sm py-2 rounded-md hover:bg-indigo-700 transition cursor-pointer"
          >
            Quick Add
          </button>
          <Link
            to={`/products/${product.id}`}
            className="px-3 py-2 text-sm rounded-md ring-1 ring-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function TrendingPicks({ products = DEMO_PRODUCTS }) {
  const [active, setActive] = useState("trending");
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    switch (active) {
      case "under5k":
        return list.filter((p) => p.price <= 5000);
      case "bestsellers":
        return list.filter((p) => p.bestseller);
      case "new":
        return list.filter((p) => p.isNew);
      case "foryou":
        return list.filter((p) => p.bestseller || p.isNew);
      default:
        return list;
    }
  }, [products, active]);

  const handleAdd = useCallback(
    (product) => {
      dispatch(addToCart(product));
    },
    [dispatch]
  );

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Trending Picks</h2>
            <p className="text-sm text-slate-600">
              Discover what’s hot and trending right now
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActive(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  active === f.id
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>

        {/* Products Grid */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-xl bg-white/70 p-3 ring-1 ring-slate-200"
                >
                  <div className="aspect-[4/3] bg-slate-200 rounded-xl mb-3" />
                  <div className="h-4 w-2/3 bg-slate-200 rounded mb-2" />
                  <div className="h-4 w-1/2 bg-slate-200 rounded" />
                </div>
              ))
            : filtered.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={handleAdd} />
              ))}
        </div>

        {/* View all */}
        <div className="mt-6 flex justify-end">
          <Link
            to="/products"
            className="px-4 py-2 text-sm rounded-xl bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            View All →
          </Link>
        </div>
      </div>
    </section>
  );
}
