import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Delivery from "./pages/Delivery";
import Reviews from "./pages/Reviews";
import { Cart } from "./components/Cart";

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-black to-[rgba(255,0,0,0.06)]">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-2xl shadow-2xl">🍣</div>
          <div className="text-xl font-bold">Sushi<span className="text-red-500">Store</span><span>and</span><span>Latiao</span></div>
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/" className="hover:underline">Главная</Link>
          <Link to="/delivery" className="hover:underline">Доставка</Link>
          <Link to="/reviews" className="hover:underline">Отзывы</Link>
          <Cart />
        </nav>
      </header>

      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </main>

      <footer className="p-6 text-center text-sm text-gray-300">© Sushi Store — frontend demo</footer>
    </div>
  );
}
