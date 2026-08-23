import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../authSlice/authSlice";
import cartReducer from "../Navbar/Cart/cartSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer, // now cart is available
  },
});

export default store;
