import React from "react";
import { motion } from "framer-motion";
import { useCart } from "../store/cartStore";

export default function SushiCard({ item }){
  const add = useCart(state => state.add);

  const flyToCart = (e) => {
    const img = e.currentTarget.querySelector("img, .img-fallback");
    if (!img) { add(item); return; }

    const clone = img.cloneNode(true);
    const rect = img.getBoundingClientRect();
    clone.style.position = "fixed";
    clone.style.left = rect.left + "px";
    clone.style.top = rect.top + "px";
    clone.style.width = rect.width + "px";
    clone.style.height = rect.height + "px";
    clone.style.zIndex = 9999;
    clone.style.transition = "all 0.8s cubic-bezier(.2,.8,.2,1)";
    document.body.appendChild(clone);
    const targetX = window.innerWidth - 80;
    const targetY = 20;
    requestAnimationFrame(()=>{
      clone.style.transform = `translate(${targetX - rect.left}px, ${targetY - rect.top}px) scale(0.2)`;
      clone.style.opacity = "0.7";
    });
    clone.addEventListener("transitionend", ()=>{
      try { document.body.removeChild(clone); } catch(e) {}
      add(item);
    }, { once: true });
  };

  return (
    <div className="bg-[rgba(255,255,255,0.03)] rounded-2xl p-4 shadow-lg flex flex-col">
      <div className="h-36 flex items-center justify-center mb-3 overflow-hidden rounded-lg">
        {/* img is a data-uri svg */}
        <img src={item.img} alt={item.name} className="max-h-full" />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-300">Свежие ингредиенты · Ручная сборка</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-lg font-bold">{item.price} $</div>
        <button onClick={flyToCart} className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-500">В корзину</button>
      </div>
    </div>
  );
}
