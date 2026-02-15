# Раздел «Клиенты» — запуск и стек

- Фронтенд: React 19, TypeScript strict, Vite, Router v6, TanStack Query/Table, react-hook-form, Zod, MUI.
- Архитектура: строгие FSD слои — app → pages → widgets → features → entities → shared.

## Запуск фронтенда

1. Установить зависимости:
   - `npm install`
2. Указать адрес бэкенда:
   - создать `.env.local` с `VITE_API_URL=http://localhost:8000`
3. Запустить дев-сервер:
   - `npm run dev`
4. Проверка типов:
   - `npm run typecheck`

## Запуск FastAPI (пример)

1. Установить зависимости:
   - `pip install fastapi uvicorn pydantic`
2. Запустить сервер:
   - `uvicorn app:app --reload --host 0.0.0.0 --port 8000`
3. Эндпоинты (контракты описаны в docs/API-CONTRACTS.md):
   - `GET /clients` — список (query, partyType, regionId, clientId, limit, offset, sort)
   - `GET /clients/{id}` — один клиент
   - `POST /clients` — создание
   - `PATCH /clients/{id}` — редактирование
   - `DELETE /clients/{id}` — удаление
   - `GET /clients/options` — опции для селекта «Родительский клиент»
   - `GET /regions` — справочник регионов (кеш)

## Что реализовано

- Список клиентов: таблица, сортировка, пагинация, фильтры (поиск + 3 селекта).
- Формы создания/редактирования с валидацией.
- Удаление клиента с подтверждением.
- Строгая FSD-структура и соответствующие доки в `docs/`.

