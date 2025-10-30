import React from "react";

export default function Delivery(){
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Доставка</h2>
      <p className="text-gray-300">Мы доставляем по всему городу: стандартная доставка 45–60 минут. Стоимость доставки зависит от зоны и суммы заказа.</p>
      <ul className="mt-4 list-disc pl-5 text-gray-300">
        <li>Бесплатная доставка при заказе от 30$</li>
        <li>Оплата картой или наличными при получении</li>
        <li>Отслеживание заказа доступно в личном кабинете (в будущем)</li>
      </ul>
    </div>
  );
}
