
# Sushi Store — frontend demo

Это готовый шаблон фронтенда магазина суши на React + Vite + Tailwind + Framer Motion + Zustand.

## Установка и запуск

1. Убедитесь, что у вас установлен Node.js 18+ и npm/yarn.
2. Распакуйте проект и выполните в корне:
   ```bash
   npm install
   npm run dev
   ```
3. Откройте http://localhost:5173

## Особенности

- 14 позиций меню (assets/menu.js)
- Анимация "полет" товара в корзину (клон элемента + transition)
- Корзина реализована с Zustand (src/store/cartStore.js)
- Маршруты: Главная, Доставка, Отзывы
- Стили через Tailwind (tailwind.config.cjs)

## Что можно добавить дальше
- Реальный backend для заказов (API в src/api)
- Подключение изображений высокого качества
- Авторизация, профиль пользователя, сохраненные адреса
