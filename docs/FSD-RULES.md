# FSD-конвенции (строгие слои)

- Слои: app → pages → widgets → features → entities → shared.
- Дополнительно: processes при необходимости (сквозные сценарии).

## Дерево проекта

```
src/
├── app/
│   ├── providers.tsx
│   └── router.tsx
├── pages/
│   └── clients/
│       └── index.tsx
├── widgets/
│   └── clients/
│       ├── filters.tsx
│       └── table.tsx
├── features/
│   └── client/
│       ├── create-modal.tsx
│       └── edit-modal.tsx
├── entities/
│   ├── client/
│   │   ├── api/
│   │   │   └── clients-api.ts
│   │   ├── model/
│   │   │   └── types.ts
│   │   └── ui/
│   │       └── party-type-chip.tsx
│   └── region/
│       └── api/
│           └── regions-api.ts
└── shared/
    ├── ui/
    ├── lib/
    └── config/
```

## Принципы

- app: провайдеры, корневой роутер, layout.
- pages: страницы, собирают виджеты/фичи, не знают о деталях API.
- widgets: композиция из features и entities для крупных блоков (таблица, фильтры).
- features: пользовательские сценарии (модалки создания/редактирования).
- entities: доменные модели, типы, API и минимальные UI-элементы сущности.
- shared: общие утилиты/компоненты/конфиги без доменной логики.

## Импорты

- pages → widgets/features
- widgets → features/entities/shared
- features → entities/shared
- entities → shared
