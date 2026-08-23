// import React, { createContext, useContext, useState } from "react";

// const ProductsContext = createContext();

// export function ProductsProvider({ children }) {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("all");
//   const [sort, setSort] = useState("default");

//   return (
//     <ProductsContext.Provider
//       value={{ search, setSearch, category, setCategory, sort, setSort }}
//     >
//       {children}
//     </ProductsContext.Provider>
//   );
// }

// export const useProductsContext = () => useContext(ProductsContext);



import React, { createContext, useContext, useState } from "react";

const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  return (
    <ProductsContext.Provider
      value={{ search, setSearch, category, setCategory, sort, setSort }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export const useProductsContext = () => useContext(ProductsContext);
