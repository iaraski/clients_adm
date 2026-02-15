# Гайд для ИИ-агента: раздел «Клиенты»

- Стек: React 19, TypeScript (strict), Vite, React Router v6, Feature-Sliced Design, TanStack Query,
  TanStack Table, react-hook-form, Zod, MUI.
- ТЗ: [тестовое-задание.md](file:///c:/Users/marin/projects/test/тестовое-задание.md).
- Цель: реализовать раздел «Клиенты» (список, фильтры, формы создания/редактирования) по FSD с
  запросами к FastAPI-бэкенду.

## План работ (строгие FSD слои)

- Настроить окружение и зависимости проекта.
- Разложить слои: app, pages, widgets, features, entities, shared.
- Реализовать /clients как страницу (pages), собрать виджеты таблицы и фильтров (widgets).
- Разместить модалки создания/редактирования в features.
- Вынести типы и API в entities (client, region).
- Подключить Query-паттерны и валидацию форм, пройти чеклист.

## Быстрый старт

- Установить зависимости:

```bash
npm i react-router-dom @tanstack/react-query @tanstack/react-table react-hook-form zod @mui/material @emotion/react @emotion/styled
```

- Включить QueryProvider в корне приложения и Router v6.
- Создать фичу clients по FSD и реализовать страницу, таблицу, фильтры и модалки.

## Навигация по документации

- Базовая среда и правила: [ENV-SETUP.md](file:///c:/Users/marin/projects/test/docs/ENV-SETUP.md)
- FSD-конвенции: [FSD-RULES.md](file:///c:/Users/marin/projects/test/docs/FSD-RULES.md)
- Маршруты и страница: [ROUTING.md](file:///c:/Users/marin/projects/test/docs/ROUTING.md)
- API-контракты и Query:
  [API-CONTRACTS.md](file:///c:/Users/marin/projects/test/docs/API-CONTRACTS.md)
- Таблица клиентов: [TABLES.md](file:///c:/Users/marin/projects/test/docs/TABLES.md)
- Формы и валидация: [FORMS.md](file:///c:/Users/marin/projects/test/docs/FORMS.md)
- Чеклист выполнения: [CHECKLIST.md](file:///c:/Users/marin/projects/test/docs/CHECKLIST.md)
