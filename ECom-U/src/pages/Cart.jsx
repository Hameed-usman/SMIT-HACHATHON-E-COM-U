"use client"

import { useCart } from "../context/CartContext"
import CartItem from "../components/CartItem"

export default function Cart({ setCurrentPage }) {
  const { cart, getTotalPrice, getTotalItems } = useCart()
  const totalPrice = getTotalPrice()

  if (cart.length === 0) {
    return (
      <main className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-white/40 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h2 className="text-3xl font-bold text-white mb-2">Your cart is empty</h2>
            <p className="text-white/70 mb-6 text-lg">Add some products to get started!</p>
            <button
              onClick={() => setCurrentPage("home")}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-400 to-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg hover:scale-105 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Continue Shopping
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent mb-2">
            Shopping Cart
          </h1>
          <p className="text-white/80 text-lg">
            {getTotalItems()} item{getTotalItems() !== 1 ? "s" : ""} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="glass rounded-2xl shadow-lg p-6 border border-white/20 h-fit sticky top-20 backdrop-blur-md">
            <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6 pb-6 border-b border-white/20">
              <div className="flex justify-between text-white/80">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Shipping</span>
                <span className="text-green-300 font-semibold">Free</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Tax</span>
                <span>${(totalPrice * 0.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold text-white">Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-purple-400 bg-clip-text text-transparent">
                ${(totalPrice * 1.1).toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => setCurrentPage("checkout")}
              className="w-full bg-gradient-to-r from-blue-400 to-purple-600 text-white py-3 rounded-lg font-bold hover:shadow-lg hover:scale-105 transition-all text-center"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={() => setCurrentPage("home")}
              className="w-full mt-3 border-2 border-white/30 text-white py-3 rounded-lg font-bold hover:bg-white/10 transition-all text-center"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
