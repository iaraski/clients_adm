# Чеклист выполнения «Клиенты»

- Прочитать ТЗ: [тестовое-задание.md](file:///c:/Users/marin/projects/test/тестовое-задание.md)
- Настроить окружение: [ENV-SETUP.md](file:///c:/Users/marin/projects/test/docs/ENV-SETUP.md)
- Создать фичу по FSD: [FSD-RULES.md](file:///c:/Users/marin/projects/test/docs/FSD-RULES.md)
- Подключить маршруты: [ROUTING.md](file:///c:/Users/marin/projects/test/docs/ROUTING.md)
- Реализовать API-контракты и Query:
  [API-CONTRACTS.md](file:///c:/Users/marin/projects/test/docs/API-CONTRACTS.md)
- Собрать таблицу клиентов: [TABLES.md](file:///c:/Users/marin/projects/test/docs/TABLES.md)
- Реализовать фильтры (query + 3 селекта):
  [TABLES.md](file:///c:/Users/marin/projects/test/docs/TABLES.md)
- Реализовать модалки создания/редактирования:
  [FORMS.md](file:///c:/Users/marin/projects/test/docs/FORMS.md)
- Проверить перезапрос/обновление списка после create/edit.
- Удаление клиента с подтверждением (реализовано).
- Оформить README раздела: команды запуска фронта и FastAPI, что сделано/не сделано.

## Самопроверка по критериям

- Структура кода: компоненты, сервисы, стор, типы разделены.
- TypeScript: строгие типы, без лишнего any.
- Фильтры: участвуют в запросе списка клиентов.
- Список: таблица, пагинация, сортировка.
- Формы и валидация: оба модальных окна, обязательные поля и формат INN.
- API: вызовы к FastAPI для списка, CRUD, опции селектов.
- Стиль: понятные имена, форматирование, отсутствие «магии» в компонентах.
