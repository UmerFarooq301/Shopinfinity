// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   items: [],
//   totalQuantity: 0,
// };

// const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     addToCart: (state, action) => {
//       const product = action.payload;
//       const existingItem = state.items.find(item => item.product.id === product.id);
//       if (existingItem) {
//         existingItem.quantity += 1;
//       } else {
//         state.items.push({ product, quantity: 1 });
//       }
//       state.totalQuantity += 1;
//     },
//     removeFromCart: (state, action) => {
//       const id = action.payload;
//       const existingItem = state.items.find(item => item.product.id === id);
//       if (existingItem) {
//         state.totalQuantity -= existingItem.quantity;
//         state.items = state.items.filter(item => item.product.id !== id);
//       }
//     },
//     clearCart: (state) => {
//       state.items = [];
//       state.totalQuantity = 0;
//     },
//   },
// });

// export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
// export default cartSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // { product, quantity }
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }
      state.totalQuantity += 1;
    },
    decreaseFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.product.id === id);
      if (existingItem) {
        existingItem.quantity -= 1;
        state.totalQuantity = Math.max(0, state.totalQuantity - 1);
        if (existingItem.quantity <= 0) {
          state.items = state.items.filter(item => item.product.id !== id);
        }
      }
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.product.id === id);
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.items = state.items.filter(item => item.product.id !== id);
      }
      if (state.totalQuantity < 0) state.totalQuantity = 0;
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
    },
  },
});

export const { addToCart, decreaseFromCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
