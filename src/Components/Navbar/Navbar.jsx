import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaInfinity, FaLongArrowAltRight } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import Menue from "../../assets/menu.webp";
import Search from "./Search/Search";
import Cart from "./Cart/Cart";
import Country from "./Country/Country";

// Redux
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../authSlice/authSlice";

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "NewArrivals", path: "/newarrivals" },
    { name: "Contact", path: "/contact" },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth");
  };

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 animate-gradient-x text-white font-semibold flex items-center justify-center py-2 text-sm sm:text-base tracking-wide">
        <span className="flex items-center gap-2 animate-pulse">
          Welcome to Shopfinity
          <FaLongArrowAltRight className="text-base sm:text-lg" />
        </span>
      </div>

      {/* Navbar */}
      <div className="relative w-full bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-600 bg-[length:400%_400%] animate-gradient-flow shadow-2xl backdrop-blur-lg border-b border-white/10">
        <nav className="max-w-screen-xl mx-auto relative px-4 sm:px-6 lg:px-10">
          {/* Navbar Row */}
          <div className="flex items-center justify-between py-4">
            {/* LEFT: Hamburger (mobile) + Logo + Country */}
            <div className="flex items-center gap-3 sm:gap-6">
              {/* Hamburger for mobile */}
              <div
                className="w-7 h-7 cursor-pointer lg:hidden mr-2"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <img
                  src={Menue}
                  alt="menu"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Logo */}
              <div className="flex items-center gap-2 cursor-pointer group">
                <FaInfinity className="text-3xl sm:text-4xl text-yellow-300 group-hover:rotate-180 transition-transform duration-700" />
                <span
                  className="text-base sm:text-lg md:text-xl lg:text-2xl 
                 font-extrabold tracking-wide bg-clip-text 
                 text-transparent bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-400"
                >
                  Shopfinity
                </span>
              </div>

              {/* Country Selector (hidden when search is open) */}
              {!showSearch && (
                <div className="hidden md:block">
                  <Country />
                </div>
              )}
            </div>

            {/* CENTER: Nav Links (lg only) */}
            {!showSearch && (
              <ul className="hidden lg:flex items-center gap-4 xl:gap-8 text-sm sm:text-base xl:text-lg font-semibold text-white">
                {navItems.map((item, idx) => (
                  <li key={idx} className="relative group">
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        `transition-colors duration-300 ${
                          isActive ? "text-yellow-300" : "hover:text-yellow-300"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                    <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-300 group-hover:w-full transition-all duration-300 rounded"></span>
                  </li>
                ))}
              </ul>
            )}

            {/* RIGHT: Cart + Search + Auth */}
            <div className="flex items-center gap-4 sm:gap-6 text-xl sm:text-2xl text-white">
              {/* Search Toggle */}
              {!showSearch && (
                <button onClick={() => setShowSearch(true)}>
                  <CiSearch className="hover:text-yellow-300 transition-transform hover:scale-110" />
                </button>
              )}

              {/* Cart stays visible always */}
              <Cart />

              {/* Auth Buttons Desktop only */}
              {!user ? (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={() => navigate("/auth?mode=login")}
                    className="px-3 py-1 sm:px-4 sm:py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300 text-sm sm:text-base"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => navigate("/auth?mode=signup")}
                    className="px-3 py-1 sm:px-4 sm:py-2 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-300 text-sm sm:text-base"
                  >
                    Signup
                  </button>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={handleLogout}
                    className="px-3 py-1 sm:px-4 sm:py-2 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-300 text-sm sm:text-base"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu */}
          {!showSearch && menuOpen && (
            <ul className="flex flex-col gap-4 text-white text-base sm:text-lg font-semibold lg:hidden mt-2">
              {navItems.map((item, idx) => (
                <li key={idx}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `block transition-colors duration-300 ${
                        isActive ? "text-yellow-300" : "hover:text-yellow-300"
                      }`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}

              {/* Auth Buttons + Logout Mobile */}
              {!user ? (
                <div className="flex flex-col gap-2 mt-2 px-2">
                  <button
                    onClick={() => {
                      navigate("/auth?mode=login");
                      setMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 rounded-lg bg-yellow-400 text-black font-semibold hover:bg-yellow-300"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      navigate("/auth?mode=signup");
                      setMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-300"
                  >
                    Signup
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 mt-2 px-2">
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuOpen(false);
                    }}
                    className="w-full px-4 py-2 rounded-lg bg-yellow-400 text-white font-semibold hover:bg-yellow-300"
                  >
                    Logout
                  </button>
                </div>
              )}
            </ul>
          )}

          {/* Search Component */}
          {showSearch && <Search onClose={() => setShowSearch(false)} />}
        </nav>
      </div>
    </header>
  );
}
