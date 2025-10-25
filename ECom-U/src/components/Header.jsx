"use client"

import { useCart } from "../context/CartContext"

export default function Header({ currentPage, setCurrentPage }) {
  const { getTotalItems } = useCart()
  const cartCount = getTotalItems()

  return (
    <header className="sticky top-0 z-50 glass shadow-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* LOGO */}
          <button
            onClick={() => setCurrentPage("home")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Hameed Store
            </span>
          </button>

          {/* NAVIGATION */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {/* HOME BUTTON */}
            <button
              onClick={() => setCurrentPage("home")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-300 font-medium text-sm sm:text-base backdrop-blur-sm hover:shadow-lg
                ${
                  currentPage === "home"
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md scale-105"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-4m0 0l4 4m-4-4v4"
                />
              </svg>
              <span>Home</span>
            </button>

            {/* CART BUTTON */}
            <button
              onClick={() => setCurrentPage("home")}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-all duration-300 font-medium text-sm sm:text-base backdrop-blur-sm hover:shadow-lg
                ${
                  currentPage === "home"
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md scale-105"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-4m0 0l4 4m-4-4v4"
                />
              </svg>
              <span>Cart</span>
            </button>

            {/* CHECKOUT BUTTON */}
            <button
              onClick={() => setCurrentPage("checkout")}
              className="px-3 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-blue-400 to-purple-600 text-white hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium text-sm sm:text-base"
            >
              <span className="hidden sm:inline">Checkout</span>
              <span className="sm:hidden">Pay</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
