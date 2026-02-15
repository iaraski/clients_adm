# Таблица клиентов (TanStack Table)

- Источник данных: Query ['clients', params] → { items, total } (entities/client/api).
- Управление: сортировка, пагинация (limit/offset), действие «Редактировать».

## Колонки

- name: строка, сортируемая
- fullName: строка
- partyType: отображать мета (label/icon)
- inn: строка
- createdAt: дата (форматирование)
- updatedAt: дата (форматирование)
- actions: кнопка «Редактировать» (+ «Удалить» по желанию)

## Инициализация таблицы

- columns: описать accessorKey и cell-рендеры.
- data: items из Query.
- state: управлять сортировкой и пагинацией через локальное состояние фичи.
- onSortingChange: обновлять params.sort и перезапрашивать список.
- pagination: передавать limit/offset, реагировать на total.

## Интеграция (widgets/clients/table) и MUI

- Использовать MUI Table/TableContainer для оболочки.
- Кнопки действий: MUI IconButton в ячейке actions.
- Лоадеры: Skeleton для строк на время загрузки.

## Перезапрос

- После успешного create/edit: invalidate ['clients'] или точечно обновить строку setQueryData.
