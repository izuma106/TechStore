# TechStore KG — Интернет-магазин электроники

**Студент:** [Эркинбаев Билал Даниярович]  
**Группа:** [ПвКс-24-9]  
**Тема:** Интернет-магазин (каталог, корзина)  
**Дисциплина:** Веб-разработка (React + TypeScript)

## Описание

Многостраничное веб-приложение интернет-магазина электроники на React + TypeScript + Tailwind CSS.

### Страницы

| Маршрут       | Описание                          |
|---------------|-----------------------------------|
| `/`           | Главная: hero, каталог, поиск и фильтр |
| `/login`      | Вход                              |
| `/register`   | Регистрация                       |
| `/dashboard`  | Личный кабинет + корзина (защищён) |
| `*`           | 404                               |

### Возможности

- Регистрация и вход через localStorage
- Поиск и фильтр товаров по категориям
- Корзина с изменением количества
- Адаптивный дизайн + мобильное меню-бургер
- TypeScript без `any`
- React Router, useState, useEffect, props, условный рендер

## Запуск

```bash
npm install
npm run dev
```

Откройте http://localhost:5173

## Сборка

```bash
npm run build
```

## Технологии

- React 19 + TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React (иконки)

## Ссылка на Vercel

[Добавьте ссылку после деплоя]

## Структура

```
src/
├── components/   # Header, Footer, Card, Button, SearchBar, ProductList
├── pages/        # Home, Login, Register, Dashboard, NotFound
├── data/         # products.ts
├── types.ts
├── App.tsx
├── main.tsx
└── index.css
```
