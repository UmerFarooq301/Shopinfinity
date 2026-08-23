import React, { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  decreaseFromCart,
  removeFromCart,
  clearCart,
} from "./cartSlice";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart) || {
    items: [],
    totalQuantity: 0,
  };
  const items = cart.items || [];
  const grandTotal = items.reduce(
    (acc, { product, quantity }) =>
      acc + (Number(product.price) || 0) * quantity,
    0
  );

  const resolveImage = (product) =>
    product.images?.[0] ||
    (Array.isArray(product.image) ? product.image[0] : product.image) ||
    product.img ||
    product.photo ||
    "";

  return (
    <div className="relative">
      {/* Cart icon */}
      <button
        className="relative hover:text-yellow-300 transition-transform hover:scale-110"
        onClick={() => setOpen(true)}
        aria-label="Open cart"
      >
        <FiShoppingCart size={26} />
        {cart.totalQuantity > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
            {cart.totalQuantity}
          </span>
        )}
      </button>

      {/* Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 90, damping: 22 }}
            className="fixed top-0 right-0 z-50 h-full
                       w-full sm:w-[480px] md:w-[640px] lg:w-[760px] xl:w-[880px]
                       bg-white shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  🛒 Your Cart
                </h3>
                <p className="text-sm text-gray-500">{items.length} item(s)</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-1 rounded-md text-sm bg-gray-100 hover:bg-gray-200"
                  onClick={() => {
                    dispatch(clearCart());
                  }}
                >
                  Clear
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="text-2xl text-gray-500 hover:text-red-500"
                  aria-label="Close cart"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Content */}
            <div
              className="flex-1 overflow-y-auto px-10 py-28"
              style={{ minHeight: 0 }}
            >
              {items.length === 0 ? (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center text-gray-500">
                    <p className="text-lg font-medium">Your cart is empty</p>
                    <p className="text-sm mt-2 text-gray-400">
                      Add items to get started.
                    </p>
                  </div>
                </div>
              ) : (
                <ul className="space-y-8">
                  {items.map(({ product, quantity }) => {
                    const img =
                      resolveImage(product) ||
                      `https://placehold.co/300x300?text=${encodeURIComponent(
                        product.name || "No+Image"
                      )}`;

                    const unitPrice = Number(product.price) || 0;
                    const totalPrice = unitPrice * quantity;

                    return (
                      <li
                        key={product.id}
                        className="flex gap-6 items-stretch bg-gray-50 rounded-2xl p-6 shadow-md"
                        style={{ minHeight: 280 }}
                      >
                        {/* Image column */}
                        <div className="w-48 min-w-[192px] h-[200px] flex items-center justify-center bg-white rounded-xl overflow-hidden p-3">
                          <img
                            src={img}
                            alt={product.name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        {/* Details column */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="text-base md:text-lg font-semibold text-gray-800">
                              {product.name}
                            </h4>
                            <p className="text-sm text-gray-500 mt-1">
                              {product.subtitle || product.category || ""}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-6 gap-4">
                            {/* Quantity controls */}
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  dispatch(decreaseFromCart(product.id))
                                }
                                className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200"
                              >
                                −
                              </button>
                              <div className="px-4 py-2 border rounded-md text-base min-w-[44px] text-center">
                                {quantity}
                              </div>
                              <button
                                onClick={() => dispatch(addToCart(product))}
                                className="w-10 h-10 flex items-center justify-center rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                              >
                                +
                              </button>
                            </div>

                            {/* Pricing */}
                            <div className="text-right">
                              <div className="text-sm text-gray-500">Unit</div>
                              <div className="font-semibold text-indigo-600">
                                ₨{unitPrice.toLocaleString()}
                              </div>
                              <div className="mt-2 text-sm font-bold text-indigo-600">
                                Total: ₨{totalPrice.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Remove button */}
                        <div className="flex flex-col items-end justify-start">
                          <button
                            onClick={() => dispatch(removeFromCart(product.id))}
                            className="text-red-500 text-xl hover:scale-110 transition"
                          >
                            ✕
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t bg-white">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-sm text-black">Total Items</div>
                    <div className="font-semibold text-lg text-black">
                      {cart.totalQuantity}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-black">Grand Total</div>
                    <div className="font-bold text-2xl text-black">
                      ₨{grandTotal.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => dispatch(clearCart())}
                    className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
                  >
                    Clear Cart
                  </button>
                  <button
                    onClick={() => {}}
                    className="flex-1 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                  >
                    Checkout →
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
