"use client"
import { motion } from "framer-motion"

export default function ProductModal({ product, onClose }) {
  if (!product) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-contain mb-4 rounded-lg"
        />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h2>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <p className="text-lg font-semibold text-purple-600 mb-4">${product.price}</p>

        <button
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-bold hover:scale-105 transition-all"
        >
          Add to Cart
        </button>
      </motion.div>
    </div>
  )
}
