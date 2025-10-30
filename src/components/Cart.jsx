import React, { useState } from "react";
import { useCart } from "../store/cartStore";
import { motion, AnimatePresence } from "framer-motion";

export function Cart(){
  const items = useCart(state => state.items);
  const remove = useCart(state => state.remove);
  const changeQty = useCart(state => state.changeQty);
  const [open, setOpen] = useState(false);

  const total = items.reduce((s,i)=> s + i.price * i.qty, 0).toFixed(2);

  return (
    <div className="relative">
      <button onClick={()=>setOpen(v=>!v)} className="relative px-3 py-2 rounded-md bg-[rgba(255,255,255,0.03)]">
        🧺 <span className="ml-2">Корзина ({items.length})</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} className="absolute right-0 mt-2 w-80 bg-[rgba(0,0,0,0.9)] p-4 rounded-xl shadow-xl z-50">
            <h4 className="font-bold mb-2">Ваша корзина</h4>
            {items.length===0 && <div className="text-sm text-gray-300">Пусто</div>}
            <div className="space-y-3 max-h-60 overflow-auto">
              {items.map(i=> (
                <div key={i.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={i.img} className="w-12 h-10 rounded-md" />
                    <div>
                      <div className="font-medium">{i.name}</div>
                      <div className="text-xs text-gray-300">{i.price} $</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="number" min="1" value={i.qty} onChange={(e)=>changeQty(i.id, Math.max(1, Number(e.target.value)))} className="w-12 p-1 text-black rounded" />
                    <button onClick={()=>remove(i.id)} className="text-sm text-red-400">Удалить</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="font-bold">Итого: {total} $</div>
              <button className="px-3 py-1 rounded-md bg-red-600">Оформить</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
