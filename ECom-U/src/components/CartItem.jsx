"use client"

import { useCart } from "../context/CartContext"

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="glass rounded-xl shadow-lg hover:shadow-xl transition-all p-4 border border-white/20 backdrop-blur-md hover:scale-105 hover:-translate-y-1">
      <div className="flex gap-4">
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/10 rounded-lg overflow-hidden flex-shrink-0 border border-white/20">
          <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-contain p-2" />
        </div>

        <div className="flex-grow min-w-0">
          <h3 className="font-bold text-white text-sm sm:text-base line-clamp-2 mb-1">{item.title}</h3>
          <p className="text-blue-300 font-bold text-sm sm:text-base mb-3">${item.price.toFixed(2)}</p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-1 hover:bg-white/20 rounded transition-all"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <span className="w-8 text-center font-bold text-white">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-1 hover:bg-white/20 rounded transition-all"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col items-end justify-between">
          <p className="font-bold text-white text-sm sm:text-base">${(item.price * item.quantity).toFixed(2)}</p>
          <button onClick={() => removeFromCart(item.id)} className="p-2 hover:bg-red-500/20 rounded transition-all">
            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
