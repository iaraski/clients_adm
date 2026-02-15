# Формы: создание и редактирование (react-hook-form + Zod)

- Модалки: features/client/create-modal.tsx и features/client/edit-modal.tsx.
- Валидация: Zod-схема, интеграция через zodResolver.

## Поля формы

- name: обязательное, строка
- fullName: необязательное, строка или пусто
- partyType: обязательное, enum 'INDIVIDUAL' | 'LEGAL' (статичный селект)
- inn: необязательное, строка; при наличии — проверка формата (длина 10/12, только цифры)

## Zod-схема

- Определить схему CreateClientSchema/UpdateClientSchema.
- Интегрировать в useForm({ resolver: zodResolver(schema) }).

## Отправка

- Создание: useMutation(api.createClient).
- Редактирование: useMutation(api.updateClient).
- Успех: закрыть модалку, invalidate ['clients'] или обновить строку setQueryData.
- Ошибки: показать Snackbar/Alert, подсветка полей из ошибки бэка.

## Инициализация формы редактирования

- Источник данных: выбранный клиент из таблицы или запрос GET /clients/{id}.
- defaultValues: заполнять из данных клиента.

## UI (MUI)

- Dialog для модалок, TextField для текстовых полей.
- Select для partyType (метаданные из types/party-type-meta.tsx).
- Кнопки «Сохранить» и «Отмена», блокировка на время отправки.
