import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "shopinfinity_user";

const initialState = {
  user: JSON.parse(localStorage.getItem(STORAGE_KEY)) || null,
  isAuthenticated: !!localStorage.getItem(STORAGE_KEY),
  loginError: null,
  signupSuccess: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup: (state, action) => {
      const newUser = action.payload;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));

      state.user = null;
      state.isAuthenticated = false;
      state.loginError = null;
      state.signupSuccess = "Account created successfully! Please login ✅";
    },

    login: (state, action) => {
      const { email, password } = action.payload;
      const savedUser = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (savedUser && savedUser.email === email && savedUser.password === password) {
        state.user = savedUser;
        state.isAuthenticated = true;
        state.loginError = null;
      } else {
        state.loginError = "Invalid email or password";
        state.isAuthenticated = false;
      }
    },

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.signupSuccess = null;
      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;