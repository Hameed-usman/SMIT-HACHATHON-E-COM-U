"use client"
import CartItem from "./CartItem"
import { useCart } from "../context/CartContext"
import { motion } from "framer-motion"

export default function CartModal({ onClose }) {
  const { cart, getTotalPrice, getTotalItems } = useCart()

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-end z-50"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        className="w-full max-w-md bg-white rounded-l-2xl p-6 overflow-y-auto shadow-2xl"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          <p className="text-gray-600 text-center mt-10">Your cart is empty 🛒</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <div className="border-t border-gray-200 mt-6 pt-4">
              <p className="flex justify-between text-lg font-semibold text-gray-800">
                <span>Total</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </p>
              <button
                onClick={onClose}
                className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-bold hover:scale-105 transition-all"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
