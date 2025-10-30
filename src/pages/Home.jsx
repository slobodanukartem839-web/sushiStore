import React from "react";
import SushiCard from "../components/SushiCard";
import { MENU } from "../assets/menu";

export default function Home(){
  return (
    <div className="max-w-6xl mx-auto">
      <section className="mb-8">
        <div className="bg-gradient-to-r from-black via-[rgba(255,26,26,0.06)] to-black rounded-2xl p-6 flex items-center gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold">Свежие роллы, нигири и латяо</h1>
            <p className="text-gray-300 mt-2">Доставляем горячими и аккуратно упакованными — прямо к вашей двери.</p>
          </div>
          <div className="w-64 h-40 rounded-xl bg-[rgba(255,255,255,0.03)] flex items-center justify-center text-5xl">🍣</div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Меню</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {MENU.map(item => <SushiCard key={item.id} item={item} />)}
        </div>
      </section>
    </div>
  );
}
