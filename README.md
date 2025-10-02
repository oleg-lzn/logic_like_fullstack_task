Веб-приложение для голосования за идеи с системой ограничений по IP-адресу.

- **Backend**: Node.js + Express + Prisma + PostgreSQL + TypeScript
- **Frontend**: React 19 + TypeScript + Vite
- **База данных**: PostgreSQL

## Быстрый старт

### 1. Установка зависимостей

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Настройка базы данных

#### Установка PostgreSQL

**macOS (Homebrew):**

```bash
brew install postgresql
brew services start postgresql
createdb logic_like_db
```

**Windows/Linux:**

1. Скачайте PostgreSQL с [официального сайта](https://www.postgresql.org/download/)
2. Создайте базу данных `logic_like_db`

#### Настройка переменных окружения

Создайте файл `backend/.env`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/logic_like_db"
PORT=3006
```

Создайте файл `frontend/.env`

Положите туда
VITE_API_URL=http://localhost:3006

#### Инициализация базы данных

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
```

### 3. Запуск приложения

**Backend (терминал 1):**

```bash
cd backend
npm run dev
```

**Frontend (терминал 2):**

```bash
cd frontend
npm run dev
```

Приложение будет доступно по адресу: http://localhost:5173

## Функциональность

- Просмотр списка идей с сортировкой по количеству голосов
- Голосование за идеи с ограничениями:
  - Максимум 10 голосов с одного IP
  - Один голос за идею с одного IP
- 20 тестовых идей с юмористическим содержанием

## API Endpoints

- `GET /ideas` - получить идеи с голосами
- `GET /allideas` - получить все идеи без голосов
- `POST /ideas/:id/vote` - проголосовать за идею

## Тестирование

Для тестирования сортировки в файле `backend/src/controllers/votesController.ts`:

- Раскомментируйте строку 10 (рандомный IP)
- Закомментируйте строку 8 (реальный IP)

## Структура проекта

```
├── backend/          # Node.js сервер
│   ├── src/
│   │   ├── controllers/
│   │   ├── utils/
│   │   └── index.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   └── package.json
├── frontend/         # React приложение
│   ├── src/
│   │   ├── api/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
└── README.md
```

## Возможные проблемы

**Ошибка подключения к БД:**

- Убедитесь, что PostgreSQL запущен
- Проверьте DATABASE_URL в .env файле

**CORS ошибки:**

- Backend должен быть на порту 3006
- Frontend должен быть на порту 5173

**Проблемы с Prisma:**

```bash
cd backend
npx prisma migrate reset
npx prisma db seed
```

## Дополнительные команды

```bash
# Просмотр базы данных
cd backend
npx prisma studio

# Сброс базы данных
npx prisma migrate reset
npx prisma db seed
```

```

Теперь README файл создан в корне проекта `/Users/oleg/Desktop/Learning_Coding/coding_practice/logic_like_assignment/README.md`. Вы можете его найти в корневой папке проекта рядом с папками `backend` и `frontend`.
```
