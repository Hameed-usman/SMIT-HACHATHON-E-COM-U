"use client"

import { useState } from "react"
import { CartProvider } from "./context/CartContext"
import Header from "./components/Header"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout"
import Footer from "./components/Footer"

export default function App() {
  const [currentPage, setCurrentPage] = useState("home")

  return (
    <CartProvider>
      <div className="min-h-screen">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {currentPage === "home" && <Home setCurrentPage={setCurrentPage} />}
        {currentPage === "cart" && <Cart setCurrentPage={setCurrentPage} />}
        {currentPage === "checkout" && <Checkout setCurrentPage={setCurrentPage} />}
      </div>
              <Footer />

    </CartProvider>
  )
}
