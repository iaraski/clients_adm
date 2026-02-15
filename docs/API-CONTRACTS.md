# API-контракты (FastAPI) и Query-паттерны

- Базовый URL: import.meta.env.VITE_API_URL.
- Транспорт: fetch/axios внутри entities/client/api/clients-api.ts.

## Эндпоинты

- GET /clients
  - Параметры: query?, partyType?, regionId?, clientId?, limit, offset, sort? (например,
    "name:asc").
  - Ответ: { items: Client[], total: number }.
- GET /clients/{id}
  - Ответ: Client.
- POST /clients
  - Тело: CreateClientRequest.
  - Ответ: Client.
- PATCH /clients/{id}
  - Тело: UpdateClientRequest.
  - Ответ: Client.
- DELETE /clients/{id}
  - Ответ: { ok: true }.
- GET /clients/options
  - Для селекта «Родительский клиент» (каждый раз).
  - Параметры: query? для поиска по названию.
  - Ответ: { items: Array<{ id: string, name: string }> }.
- GET /regions
  - Для селекта «Регион» (кешируемый).
  - Ответ: { items: Array<{ id: string, name: string }> }.

## Типы данных

- Client:
  - id: string
  - name: string
  - fullName: string | null
  - partyType: 'INDIVIDUAL' | 'LEGAL'
  - inn: string | null
  - createdAt: string (ISO)
  - updatedAt: string (ISO)
  - regionId: string | null
  - clientId: string | null

- CreateClientRequest:
  - name: string
  - fullName: string | null
  - partyType: 'INDIVIDUAL' | 'LEGAL'
  - inn: string | null

- UpdateClientRequest: те же поля, частично допускаются null/отсутствие.

## Query-паттерны (TanStack Query)

- Клиенты: useQuery(['clients', params], () => api.getClients(params), { keepPreviousData: true }).
- Клиент: useQuery(['client', id], () => api.getClient(id), { enabled: !!id }).
- Создание: useMutation(api.createClient, { onSuccess: invalidate ['clients'] }).
- Редактирование: useMutation(api.updateClient, { onSuccess: invalidate ['clients'], optional:
  setQueryData для точечного обновления строки }).
- Удаление: по желанию, invalidate ['clients'].
- Родительский клиент (опции): useQuery(['client-options', search], () =>
  api.getClientOptions(search), { staleTime: 0 }).
- Регионы (кеш): useQuery(['regions'], api.getRegions, { staleTime: 24 _ 60 _ 60 \* 1000 }).

## Ошибки и загрузка

- Единообразно отображать ошибки из Query в UI (например, Snackbar MUI).
- Лоадеры: skeleton/spinner для таблицы и модалок.
