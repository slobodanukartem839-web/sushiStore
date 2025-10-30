import React, { useState } from "react";

const INITIAL = [
  { id:1, name: "Алексей", text: "Отличные роллы, быстро доставили!" },
  { id:2, name: "Мария", text: "Свежо и вкусно. Рекомендую." }
];

export default function Reviews(){
  const [list, setList] = useState(INITIAL);
  const [form, setForm] = useState({name:"", text:""});
  const add = (e) => {
    e.preventDefault();
    if(!form.name||!form.text) return;
    setList([{id:Date.now(), ...form}, ...list]);
    setForm({name:"", text:""});
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Отзывы</h2>
      <form onSubmit={add} className="mb-4 flex flex-col gap-2">
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Ваше имя" className="p-2 rounded text-black" />
        <textarea value={form.text} onChange={e=>setForm({...form, text:e.target.value})} placeholder="Отзыв" className="p-2 rounded text-black" />
        <button className="w-32 px-3 py-2 rounded bg-red-600">Добавить</button>
      </form>

      <div className="space-y-3">
        {list.map(r => (
          <div key={r.id} className="p-3 rounded bg-[rgba(255,255,255,0.02)]">
            <div className="font-bold">{r.name}</div>
            <div className="text-gray-300 text-sm">{r.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
