# Среда и общие правила

- Node LTS, пакетный менеджер npm.
- TypeScript strict: включить строгую типизацию в tsconfig, избегать any.
- Vite: использовать import.meta.env для конфигурации API-базового URL.
- UI: MUI (Material UI) для базовых компонентов, модалок и форм.

## Установка зависимостей

```bash
npm i react-router-dom @tanstack/react-query @tanstack/react-table react-hook-form zod @mui/material @emotion/react @emotion/styled
```

## Провайдеры в корне

- Обернуть приложение в QueryClientProvider.
- Настроить Router v6 с базовым Layout.
- Инициализировать MUI ThemeProvider при необходимости.

## Переменные окружения

- VITE_API_URL: базовый адрес FastAPI (например, http://localhost:8000).
- Использовать import.meta.env.VITE_API_URL в сервисах API.

## Стандарты

- Именование: kebab-case для файлов, PascalCase для компонентов, camelCase для переменных.
- Чистые модули: без побочных эффектов в типах и утилитах.
- Ошибки: централизованная обработка в Query и форм, без утечек деталей бэка в UI.

