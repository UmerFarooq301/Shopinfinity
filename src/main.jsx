import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from "react-redux";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router-dom'
import Layout from "./Pages/Layouts/Layout";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Products from "./Pages/Products/ProductsPage.jsx";
import NewArrivals from './Pages/NewArrivals/NewArrival.jsx';
import Contact from './Pages/Contact/Contact.jsx';
import Cart from './Components/Navbar/Cart/Cart.jsx'
import CategoryPage from './Pages/CategoryPage/CategoryPage.jsx';
import { store } from "./Components/Store/Store"; // unified store
import { AuthUIProvider } from './Components/AuthContext/AuthContext.jsx';
import AuthPage from "./Components/AuthPage/AuthPage.jsx";
import './index.css'
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute.jsx";
import "mapbox-gl/dist/mapbox-gl.css";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      {/* Public route */}
      <Route path="auth" element={<AuthPage />} />

      {/* Protected routes */}
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="products" element={<Products />} />
      <Route path='newArrivals' element={<NewArrivals/>}/>
      <Route path="contact" element={<Contact />} />
      <Route path="cart" element={
        <ProtectedRoute><Cart /></ProtectedRoute>
      } />
      <Route path="category/:slug" element={<CategoryPage />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AuthUIProvider>
      <RouterProvider router={router} />
    </AuthUIProvider>
  </Provider>
);
