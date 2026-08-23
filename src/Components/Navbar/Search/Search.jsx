// import React, {
//   useState,
//   useEffect,
//   useRef,
//   useId,
//   useCallback,
// } from "react";
// import { CiSearch } from "react-icons/ci";

// const DEBOUNCE_MS = 300;
// const MIN_QUERY_LENGTH = 2;

// async function mockFetchSuggestions(query, { signal } = {}) {
//   await new Promise((r) => setTimeout(r, 150 + Math.random() * 150));
//   if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

//   return [
//     { id: "p1", title: `${query} - Wireless Headphones`, price: 59.99 },
//     { id: "p2", title: `${query} - Noise Cancelling Earbuds`, price: 39.99 },
//     { id: "p3", title: `${query} - Bluetooth Speaker`, price: 79.99 },
//   ];
// }

// export default function NavbarSearch({ onClose }) {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [history, setHistory] = useState([]);
//   const [focused, setFocused] = useState(false);

//   const abortRef = useRef(null);
//   const debounceRef = useRef(null);
//   const inputId = useId();
//   const wrapperRef = useRef(null);

//   const fetchSuggestions = useCallback(async (q) => {
//     if (!q || q.length < MIN_QUERY_LENGTH) {
//       setSuggestions([]);
//       setLoading(false);
//       setError(null);
//       return;
//     }

//     if (abortRef.current) abortRef.current.abort();
//     const controller = new AbortController();
//     abortRef.current = controller;

//     setLoading(true);
//     setError(null);
//     try {
//       const res = await mockFetchSuggestions(q, { signal: controller.signal });
//       setSuggestions(res || []);
//     } catch (err) {
//       if (err.name === "AbortError") return;
//       console.error(err);
//       setError("Failed to fetch suggestions");
//       setSuggestions([]);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (debounceRef.current) 
//       clearTimeout(debounceRef.current);

//     if (!query || query.length < MIN_QUERY_LENGTH) {
//       fetchSuggestions("");
//       return;
//     }

//     debounceRef.current = setTimeout(() => {
//       fetchSuggestions(query);
//     }, DEBOUNCE_MS);

//     return () => debounceRef.current && clearTimeout(debounceRef.current);
//   }, [query, fetchSuggestions]);

//   const pushHistory = useCallback((q) => {
//     if (!q) return;
//     setHistory((h) => [q, ...h.filter((x) => x !== q)].slice(0, 8));
//   }, []);

//   const onSelectSuggestion = (s) => {
//     pushHistory(query);
//     console.log("Navigate to product:", s);
//     setFocused(false);
//     onClose?.();
//   };

//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
//         setFocused(false);
//         onClose?.();
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [onClose]);

//   const recentOrSuggestions =
//     suggestions.length > 0
//       ? suggestions
//       : history.map((q) => ({ id: q, title: `Recent: ${q}` }));

//   return (
//     <div
//       ref={wrapperRef}
//       className="absolute top-5 left-1/2 -translate-x-1/2 w-full sm:w-[80%] md:w-[70%] lg:w-[60%] px-2"
//     >
//       <div className="relative">
//         <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-100 text-2xl" />
//         <input
//           id={inputId}
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onFocus={() => setFocused(true)}
//           placeholder="Search for products..."
//           className="w-full pl-12 pr-4 py-3 sm:py-4 rounded-2xl border-none focus:ring-4 ring-yellow-300 ring-4 focus:ring-yellow-300 text-base sm:text-lg shadow-2xl transition-all duration-300 text-gray-100 placeholder-gray-100 outline-none"
//           autoFocus
//         />

//         {loading && (
//           <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-300">
//             Loading...
//           </div>
//         )}
//       </div>

//       {focused && (
//         <div className="absolute z-50 left-0 right-0 mt-2 bg-white border rounded-lg shadow-lg overflow-hidden">
//           {error && <div className="p-3 text-sm text-red-600">{error}</div>}

//           {!loading && recentOrSuggestions.length === 0 && (
//             <div className="p-3 text-sm text-gray-600">
//               Try searching for "phone", "charger"...
//             </div>
//           )}

//           <ul className="divide-y">
//             {recentOrSuggestions.map((s) => (
//               <li
//                 key={s.id}
//                 onMouseDown={(e) => e.preventDefault()}
//                 onClick={() => onSelectSuggestion(s)}
//                 className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50"
//               >
//                 <div className="flex-1">
//                   <div className="text-sm font-medium">{s.title}</div>
//                   {s.price && (
//                     <div className="text-xs text-gray-500">
//                       ${s.price.toFixed(2)}
//                     </div>
//                   )}
//                 </div>
//                 <div className="text-xs text-gray-400">View</div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }












// import React, {
//   useState,
//   useEffect,
//   useRef,
//   useId,
//   useCallback,
// } from "react";
// import { CiSearch } from "react-icons/ci";

// const DEBOUNCE_MS = 300;
// const MIN_QUERY_LENGTH = 2;

// // Mock API to simulate product suggestions
// async function mockFetchSuggestions(query, { signal } = {}) {
//   await new Promise((r) => setTimeout(r, 150 + Math.random() * 150));
//   if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

//   return [
//     { id: "p1", title: `${query} - Wireless Headphones`, price: 59.99 },
//     { id: "p2", title: `${query} - Noise Cancelling Earbuds`, price: 39.99 },
//     { id: "p3", title: `${query} - Bluetooth Speaker`, price: 79.99 },
//   ];
// }

// export default function NavbarSearch({ onClose }) {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [history, setHistory] = useState([]);
//   const [focused, setFocused] = useState(false);

//   const abortRef = useRef(null);
//   const debounceRef = useRef(null);
//   const inputId = useId();
//   const wrapperRef = useRef(null);

//   // Fetch Suggestions
//   const fetchSuggestions = useCallback(async (q) => {
//     if (!q || q.length < MIN_QUERY_LENGTH) {
//       setSuggestions([]);
//       setLoading(false);
//       setError(null);
//       return;
//     }

//     if (abortRef.current) abortRef.current.abort();
//     const controller = new AbortController();
//     abortRef.current = controller;

//     setLoading(true);
//     setError(null);
//     try {
//       const res = await mockFetchSuggestions(q, { signal: controller.signal });
//       setSuggestions(res || []);
//     } catch (err) {
//       if (err.name === "AbortError") return;
//       console.error(err);
//       setError("Failed to fetch suggestions");
//       setSuggestions([]);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // Debounced Search
//   useEffect(() => {
//     if (debounceRef.current) clearTimeout(debounceRef.current);

//     if (!query || query.length < MIN_QUERY_LENGTH) {
//       fetchSuggestions("");
//       return;
//     }

//     debounceRef.current = setTimeout(() => {
//       fetchSuggestions(query);
//     }, DEBOUNCE_MS);

//     return () => debounceRef.current && clearTimeout(debounceRef.current);
//   }, [query, fetchSuggestions]);

//   const pushHistory = useCallback((q) => {
//     if (!q) return;
//     setHistory((h) => [q, ...h.filter((x) => x !== q)].slice(0, 8));
//   }, []);

//   const onSelectSuggestion = (s) => {
//     pushHistory(query);
//     console.log("Navigate to product:", s);
//     setFocused(false);
//     onClose?.();
//   };

//   // Close when clicking outside
//   useEffect(() => {
//     function handleClickOutside(e) {
//       if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
//         setFocused(false);
//         onClose?.();
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, [onClose]);

//   const recentOrSuggestions =
//     suggestions.length > 0
//       ? suggestions
//       : history.map((q) => ({ id: q, title: `Recent: ${q}` }));

//   return (
//     <div
//       ref={wrapperRef}
//       className="absolute top-5 left-1/2 -translate-x-1/2 
//                  w-[95%] sm:w-[85%] md:w-[70%] lg:w-[55%] 
//                  px-1 sm:px-2"
//     >
//       {/* Search Input */}
//       <div className="relative">
//         <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-lg sm:text-xl md:text-2xl" />
//         <input
//           id={inputId}
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onFocus={() => setFocused(true)}
//           placeholder="Search for products..."
//           className="w-full pl-12 pr-4 py-2 sm:py-3 
//                      rounded-xl sm:rounded-2xl 
//                      border-none focus:ring-4 ring-yellow-300
//                      text-sm sm:text-base md:text-lg
//                      shadow-lg sm:shadow-xl md:shadow-2xl 
//                      bg-white text-gray-800 placeholder-gray-400
//                      outline-none transition-all duration-300"
//           autoFocus
//         />
//         {loading && (
//           <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-gray-400">
//             Loading...
//           </div>
//         )}
//       </div>

//       {/* Suggestions Dropdown */}
//       {focused && (
//         <div className="absolute z-50 left-0 right-0 mt-2 
//                         bg-white border rounded-lg shadow-lg 
//                         max-h-[60vh] overflow-y-auto">
//           {error && <div className="p-3 text-sm text-red-600">{error}</div>}

//           {!loading && recentOrSuggestions.length === 0 && (
//             <div className="p-3 text-sm text-gray-600">
//               Try searching for "phone", "charger"...
//             </div>
//           )}

//           <ul className="divide-y">
//             {recentOrSuggestions.map((s) => (
//               <li
//                 key={s.id}
//                 onMouseDown={(e) => e.preventDefault()}
//                 onClick={() => onSelectSuggestion(s)}
//                 className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50"
//               >
//                 <div className="flex-1">
//                   <div className="text-sm sm:text-base font-medium">
//                     {s.title}
//                   </div>
//                   {s.price && (
//                     <div className="text-xs sm:text-sm text-gray-500">
//                       ${s.price.toFixed(2)}
//                     </div>
//                   )}
//                 </div>
//                 <div className="text-xs text-gray-400">View</div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }







// src/components/Navbar/Search/Search.jsx
import React, { useState, useEffect, useRef, useId, useCallback } from "react";
import { CiSearch } from "react-icons/ci";

const DEBOUNCE_MS = 300;
const MIN_QUERY_LENGTH = 2;

// Mock API (keep your real API here when ready)
async function mockFetchSuggestions(query, { signal } = {}) {
  await new Promise((r) => setTimeout(r, 150 + Math.random() * 150));
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  return [
    { id: "p1", title: `${query} - Wireless Headphones`, price: 59.99 },
    { id: "p2", title: `${query} - Noise Cancelling Earbuds`, price: 39.99 },
    { id: "p3", title: `${query} - Bluetooth Speaker`, price: 79.99 },
  ];
}

export default function NavbarSearch({ onClose }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [focused, setFocused] = useState(false);

  const abortRef = useRef(null);
  const debounceRef = useRef(null);
  const inputId = useId();
  const wrapperRef = useRef(null);

  const fetchSuggestions = useCallback(async (q) => {
    if (!q || q.length < MIN_QUERY_LENGTH) {
      setSuggestions([]);
      setLoading(false);
      setError(null);
      return;
    }
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const res = await mockFetchSuggestions(q, { signal: controller.signal });
      setSuggestions(res || []);
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error(err);
      setError("Failed to fetch suggestions");
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query || query.length < MIN_QUERY_LENGTH) {
      fetchSuggestions("");
      return;
    }

    debounceRef.current = setTimeout(() => fetchSuggestions(query), DEBOUNCE_MS);
    return () => debounceRef.current && clearTimeout(debounceRef.current);
  }, [query, fetchSuggestions]);

  const pushHistory = useCallback((q) => {
    if (!q) return;
    setHistory((h) => [q, ...h.filter((x) => x !== q)].slice(0, 8));
  }, []);

  const onSelectSuggestion = (s) => {
    pushHistory(query);
    // Navigate to product in your app here
    console.log("Navigate to product:", s);
    setFocused(false);
    onClose?.();
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setFocused(false);
        onClose?.();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const recentOrSuggestions = suggestions.length > 0
    ? suggestions
    : history.map((q) => ({ id: q, title: `Recent: ${q}` }));

  return (
    // absolute to nav (nav must be position:relative). top-full places this right below nav.
    <div
      ref={wrapperRef}
      className="absolute left-0 right-0 top-full mt-3 z-50 flex justify-center px-2"
    >
      {/* centered container that changes width responsively */}
      <div className="w-[95%] sm:w-[85%] md:w-[70%] lg:w-[55%]">
        <div className="relative">
          <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg sm:text-xl" />
          <input
            id={inputId}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="Search for products..."
            autoFocus
            className="w-full pl-12 pr-4 py-2 sm:py-3 rounded-xl sm:rounded-2xl border-none focus:ring-4 ring-yellow-300 text-sm sm:text-base bg-white text-gray-800 outline-none shadow-lg"
          />
          {loading && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-gray-400">
              Loading...
            </div>
          )}
        </div>

        {/* suggestions dropdown */}
        {focused && (
          <div className="mt-2 bg-white border rounded-lg shadow-lg max-h-[60vh] overflow-auto">
            {error && <div className="p-3 text-sm text-red-600">{error}</div>}

            {!loading && recentOrSuggestions.length === 0 && (
              <div className="p-3 text-sm text-gray-600">Try searching for "phone", "charger"...</div>
            )}

            <ul className="divide-y">
              {recentOrSuggestions.map((s) => (
                <li
                  key={s.id}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onSelectSuggestion(s)}
                  className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="text-sm sm:text-base font-medium">{s.title}</div>
                    {s.price && <div className="text-xs sm:text-sm text-gray-500">${s.price.toFixed(2)}</div>}
                  </div>
                  <div className="text-xs text-gray-400">View</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
