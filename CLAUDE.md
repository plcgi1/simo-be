# Simo Backend

Бэкенд когнитивной лаборатории Simo — NestJS API для Telegram Web App. Управление дыхательными техниками, статистикой сессий, платежами через Telegram Stars и AI-рекомендациями через Ollama/LangChain.

## Стек технологий

| Технология | Версия | Назначение |
|-----------|--------|-----------|
| **NestJS** | ^11.1 | Backend-фреймворк |
| **Sequelize** + sequelize-typescript | ^6.37 / ^2.1 | ORM для PostgreSQL |
| **PostgreSQL** | — | Основная БД |
| **Telegraf** + nestjs-telegraf | ^4.16 / ^2.9 | Telegram Bot |
| **LangChain** + @langchain/ollama | ^1.x | AI-рекомендации (локальный Ollama) |
| **class-validator** + class-transformer | ^0.14 / ^0.5 | Валидация DTO |
| **nestjs-pino** | ^4.5 | Структурированное логирование |
| **Umzug** | ^3.8 | Миграции БД |
| **@nestjs/swagger** | ^11.2 | API-документация |

## Команды

```bash
npm run start-local        # Dev-сервер, NODE_ENV=local, auth пропускается
npm run start-dev          # Dev-сервер, NODE_ENV=development, полная авторизация
npm run start-production   # Продакшн: build + запуск dist/src/main
npm run migrate-up         # Запуск миграций (Umzug)
npm run build              # Сборка NestJS в dist/
npm run test               # Запуск тестов (Jest)
npm run lint               # ESLint
npm run format             # Prettier
```

## Структура проекта

```
src/
├── main.ts                              # Bootstrap: CORS, ValidationPipe, prefix /api
├── app.module.ts                        # Корневой модуль, импорт всех модулей
├── common/
│   ├── decorators/
│   │   └── user.decorator.ts            # @GetUser() — извлечение user из request
│   ├── default.ts                       # CDefaultUser (фейковый UUID для local-режима)
│   ├── guards/
│   │   ├── telegram-auth.guard.ts       # Валидация Telegram initData + lazy registration
│   │   ├── telegram-webhook.guard.ts    # Валидация x-telegram-bot-api-secret-token
│   │   └── payment.guard.ts            # Проверка premium-статуса пользователя
│   └── types/
│       ├── roles.ts                     # EUserStatus, ETechniqueType, EOrderStatus, EOrderType
│       └── telegram-user.ts             # ITelegramUser интерфейс
├── config/
│   ├── configuration.ts                 # Фабрика конфига: merge defaultConfig + env-specific
│   ├── envs/
│   │   ├── default.ts                   # Базовый конфиг (порт, ollama, auth, cron)
│   │   ├── development.ts               # JSON-логи, полная авторизация
│   │   └── local.ts                     # Pretty-логи, authGuard.skip: true
│   └── interfaces/
│       └── config.interface.ts          # AppConfig, LoggingConfig интерфейсы
├── database/
│   ├── database.module.ts               # SequelizeModule.forRootAsync, все модели
│   └── models/
│       ├── user.model.ts                # Таблица users
│       ├── technique.model.ts           # Таблица technique (дыхательные практики)
│       ├── statistics.model.ts          # Таблица statistics (логи сессий)
│       ├── pricing.model.ts             # Таблица pricing (тарифы)
│       └── user-subscriptions.model.ts  # Таблица user_subscription (покупки)
├── modules/
│   ├── ai/
│   │   ├── ai.module.ts                 # Глобальный модуль, экспорт ModelFactory
│   │   ├── ai.factory.ts               # Singleton ChatOllama инстансы (кеш по temperature)
│   │   └── interfaces/
│   │       └── ai-provider.interface.ts # IAiProvider интерфейс
│   ├── auth/
│   │   └── auth.module.ts              # Определён, но НЕ импортирован в AppModule
│   ├── bot/
│   │   ├── bot.module.ts               # TelegrafModule для Telegram Bot
│   │   ├── bot.update.ts               # Хендлеры /start и /help
│   │   └── bot.translations.ts         # i18n переводы бота (ru/en)
│   ├── breathing/
│   │   ├── breathing.module.ts
│   │   ├── breathing.controller.ts      # CRUD техник + AI-анализ + цены
│   │   ├── breathing.service.ts         # Бизнес-логика техник
│   │   ├── breathing.tools.ts           # MCP-инструменты для дыхания
│   │   └── dto/
│   │       └── analyze.dto.ts           # AnalyzeDto (query: string)
│   ├── cron/
│   │   ├── cron.module.ts
│   │   └── cron.service.ts             # Ежедневная проверка истекших подписок
│   ├── payments/
│   │   ├── payment.module.ts
│   │   ├── payment.controller.ts        # Создание инвойсов + webhook
│   │   ├── payment.service.ts           # Telegram Stars платежи
│   │   ├── payment.controller.spec.ts   # Единственный тест в проекте
│   │   └── dto/
│   │       ├── create-invoice.dto.ts    # CreateInvoiceDto
│   │       └── webhook.dto.ts           # WebhookDto (Telegram update)
│   ├── statistic/
│   │   ├── statistics.module.ts
│   │   ├── statistics.controller.ts     # Логирование и получение статистики
│   │   ├── statistics.service.ts        # Запись/чтение статистики
│   │   └── dto/
│   │       ├── add-statistic.dto.ts     # AddStatisticDto (techId)
│   │       └── get-statistics.dto.ts    # GetStatisticsDto (fromDate, toDate, limit)
│   └── user/
│       ├── user.module.ts
│       ├── user.controller.ts           # GET /me
│       └── user.service.ts             # CRUD пользователей + статус-машина
└── utils/
    ├── date.ts                          # addDays()
    └── price.ts                         # calculateUpgradePrice() — динамическое ценообразование
```

```
migrations/                              # Umzug-миграции (JS)
├── 20260108112250-add-table-users.js
├── 20260108113233-add-table-techniques.js
├── 20260108115052-add-table-statistics.js
├── 20260108121319-fill-table-users-with-default.js
├── 20260108121322-alter-users-add-unique-index.js
├── 20260108121323-add-table-pricing.js
├── 20260108121324-fill-table-pricing.js
├── 20260108121339-fill-table-techniques.js
└── 20260108121340-add-table-user_subscriptions.js

scripts/
└── deploy-dev.sh                        # rsync + ssh деплой
```

## Архитектура

### Модульная структура

```
AppModule
├── ConfigModule          (global, .env + фабрика конфига)
├── LoggerModule          (pino)
├── ServeStaticModule     (раздача фронтенда из dist/public)
├── DatabaseModule        (Sequelize + PostgreSQL)
├── BotModule             (Telegram Bot: /start, /help)
├── CronModule            (ежедневная проверка подписок)
├── BreathingModule       (техники дыхания + AI)
├── StatisticsModule      (логи сессий)
├── PaymentModule         (Telegram Stars)
└── UserModule            (пользователи)
```

### Поток запроса

```
Request → Global Prefix /api → Guard (Auth/Webhook) → Controller → Service → Sequelize → PostgreSQL
```

### Авторизация

Три гварда, применяемые декоратором `@UseGuards()` на контроллерах:

1. **TelegramAuthGuard** — основной. Валидирует `Authorization: twa <initData>` через HMAC-SHA256 с `TELEGRAM_BOT_TOKEN`. При успехе — lazy registration (upsert пользователя в БД). В `local`-режиме пропускается, подставляя `CDefaultUser`.
2. **TelegramWebhookGuard** — для вебхуков. Проверяет заголовок `x-telegram-bot-api-secret-token`.
3. **PaymentGuard** — проверяет `user.status === 'premium'`. Блокирует AI-эндпоинт для не-premium пользователей.

### Декоратор @GetUser

```typescript
@GetUser() user: User           // Весь объект пользователя
@GetUser('id') userId: string   // Конкретное поле
```

## База данных

### Подключение

- Dialect: `postgres`
- Connection string: `DATABASE_URI` из `.env`
- `synchronize: false` — только миграции
- Миграции: Umzug (`npm run migrate-up`)

### Модели

#### User — таблица `users`

```typescript
id: UUID (PK, auto UUIDV4)
externalId: STRING (unique, not null)   // Telegram user ID как строка
sourceId: STRING (not null)             // "tg" | "vk"
username: STRING
email: STRING
firstName: STRING
lastName: STRING
status: STRING (default: "free")        // EUserStatus
createdAt, updatedAt: timestamps

// Связи
HasMany → Statistics
```

**EUserStatus — статус-машина пользователя:**
```
free → buyerStart → buyer       (покупка одной техники)
free → premiumStart → premium   (покупка premium)
premium → free                  (по истечении подписки, через cron)
```

```typescript
enum EUserStatus {
  free = 'free'
  buyerStart = 'buyer:start'     // Инвойс создан (single)
  premiumStart = 'premium:start' // Инвойс создан (premium)
  buyer = 'buyer'                // Оплата прошла (single)
  premium = 'premium'            // Оплата прошла (premium)
}
```

#### Technique — таблица `technique`

```typescript
id: UUID (PK)
slug: STRING (unique, not null)
name: TEXT
description: TEXT
symptoms: ARRAY(STRING)              // Симптомы для AI-подбора
tags: ARRAY(STRING)                  // Теги для AI-подбора
settings: JSONB                      // [{inhale, holdIn, exhale, holdOut, rounds}]
color: STRING (not null)
icon: STRING (not null)
sortBy: STRING (not null)
type: STRING (not null, default: "premium")  // ETechniqueType: "free" | "premium"
price: INTEGER (not null, default: 45)       // В Telegram Stars (XTR)
createdAt, updatedAt: timestamps

// Связи
HasMany → Statistics
HasOne → UserSubscriptions
```

**Текущие техники (12 штук, сид в миграции):**

| Slug | Тип | Цена | Settings (inhale-holdIn-exhale-holdOut × rounds) |
|------|-----|------|------------------------------------------------|
| `box-breathing` | free | 0 | 4-4-4-4 × 4 |
| `478-relax` | free | 0 | 4-7-8-0 × 4 |
| `buteyko-calm` | premium | 45 | 3-5-4-5 × 6 |
| `lion` | premium | 45 | 3-0-5-3 × 4 |
| `kapalbhati` | premium | 45 | 1-0-1-2 × 20 |
| `coherent` | premium | 45 | 5-0-5-0 × 10 |
| `emotional-release` | premium | 45 | 4-2-8-2 × 5 |
| `ladder-to-calm` | premium | 45 | [{3-2-4-2×3}, {4-3-6-3×3}, {5-4-8-4×3}] |
| `focus-shifter` | premium | 45 | 4-7-4-0 × 6 |
| `wim-hof-lite` | premium | 45 | [{2-0-1-0×30}, {0-15-0-0×1}, {4-4-4-4×4}] |
| `bellows` | premium | 45 | [{1-0-1-0×20}, {4-4-6-2×3}] |
| `anti-panic` | premium | 45 | 2-4-6-2 × 6 |

#### Statistics — таблица `statistics`

```typescript
id: UUID (PK)
userId: UUID (FK → users.id, not null)
techId: UUID (FK → technique.id, not null)
metadata: JSONB                       // { score: number, description: string }
createdAt: timestamp

// Связи
BelongsTo → User
BelongsTo → Technique
```

#### Pricing — таблица `pricing`

```typescript
id: UUID (PK)
price: BIGINT (not null)              // Цена в XTR Stars
name: STRING (not null)
period: INTEGER (not null, default: 1) // Дней
currency: STRING (not null)
createdAt: timestamp
```

**Сидовые тарифы:**
- Single Month Plan: 45 XTR, 30 дней
- Premium Month Plan: 270 XTR, 30 дней

#### UserSubscriptions — таблица `user_subscription`

```typescript
id: UUID (PK)
orderId: UUID (not null)              // Группирует техники одной покупки
amount: BIGINT (not null)             // Сумма в XTR Stars
userId: UUID (FK → users.id, not null)
techId: UUID (FK → technique.id, nullable)
orderType: STRING (not null)          // EOrderType: "single" | "premium"
orderUrl: STRING                      // Telegram invoice deep link
startedAt: DATE (not null)
expiredAt: DATE (not null)            // +30 дней от создания
paidAt: DATE
status: STRING (default: "pending")   // EOrderStatus
createdAt, updatedAt: timestamps

// Связи
BelongsTo → User
BelongsTo → Technique
```

**EOrderStatus:** `pending → paid | cancelled | expired`
**EOrderType:** `single | premium`

## API эндпоинты

Глобальный префикс: `/api`. Все эндпоинты (кроме webhook) защищены `TelegramAuthGuard`.

### Breathing — `/api/breathing`

| Метод | Путь | Guard | Описание |
|-------|------|-------|----------|
| `GET` | `/techniques` | TelegramAuth | Список техник со статусом locked/unlocked для пользователя |
| `GET` | `/ready/:slug` | TelegramAuth | Техника по slug (fallback на `FALLBACK_SLUG`) |
| `POST` | `/ai` | TelegramAuth + Payment | AI-рекомендация техники (только premium) |
| `GET` | `/prices` | TelegramAuth | Рассчитанные цены для upgrade/premium |

### Statistics — `/api/statistics`

| Метод | Путь | Guard | Описание |
|-------|------|-------|----------|
| `GET` | `/list` | TelegramAuth | История сессий (фильтры: fromDate, toDate, limit) |
| `POST` | `/` | TelegramAuth | Логирование завершённой сессии |

### Payments — `/api/payments`

| Метод | Путь | Guard | Описание |
|-------|------|-------|----------|
| `POST` | `/invoice` | TelegramAuth | Создание Telegram Stars инвойса |
| `POST` | `/webhook` | TelegramWebhook | Приём Telegram updates (pre_checkout + payment) |
| `GET` | `/check-order` | TelegramAuth | Проверка статуса заказа по `?orderId=` |

### User — `/api/user`

| Метод | Путь | Guard | Описание |
|-------|------|-------|----------|
| `GET` | `/me` | TelegramAuth | Текущий пользователь (id, status) |

## Сервисы

### BreathingService

Основная бизнес-логика техник дыхания:

```typescript
getList(userId, checkExpiresAt?)          // Все техники со статусом locked/unlocked
getTechniqueBySlug(slug, userId, tx?)     // Техника по slug с fallback
getTechniqueById(id)                      // Техника по UUID
getTechniqueByModel(userPrompt, userId)   // AI-рекомендация через Ollama
getCalculatedPrices(techniques)           // Динамические цены upgrade/premium
getAvailableSlugsContext(userId)          // JSON-контекст доступных техник для AI
```

**AI-рекомендации:** Отправляет системный промпт + пользовательский запрос в Ollama. Ответ парсится в формате `slug:score:description`.

### StatisticsService

```typescript
logActivity(userId, techId, metadata, tx?)    // Запись сессии
getUserStats(userId, filters?)                // Пагинированный список с JOIN на Technique
```

### PaymentService

```typescript
createInvoiceLink(dto, userId)     // Роутинг: single или premium инвойс
webhookHandler(update)             // Обработка pre_checkout_query + successful_payment
getWebhookOrder(orderId, tx?)      // Подписки по orderId
getExpiredOrders(tx?)              // Истёкшие подписки
updateOrderStatus(invoices, status, tx?)  // Массовое обновление статуса
```

**Поток платежа:**
```
createInvoiceLink → UserSubscription(pending) + user.status = buyerStart/premiumStart
    → Telegram payment UI → pre_checkout_query (auto-approve)
    → successful_payment → UserSubscription(paid) + user.status = buyer/premium
```

### UserService

```typescript
getUser(userId, tx?)                   // Поиск по UUID
updateStatus(status, userId | ids, tx?) // Обновление статуса (bulk)
getNextStatus(user)                     // Статус-машина: buyerStart→buyer, premiumStart→premium
```

### CronService

Ежедневно в полночь:
1. Находит все истёкшие заказы (`expiredAt <= now`)
2. Помечает их как `expired`
3. Понижает premium-пользователей с истёкшими подписками до `free`

## Конфигурация

### Окружения

| ENV | Auth | Логи | Использование |
|-----|------|------|---------------|
| `local` | Пропускается (`authGuard.skip: true`) | Pretty print | Локальная разработка без Telegram |
| `development` | Полная валидация | JSON | Dev-сервер |
| `production` | Полная валидация | JSON | Продакшн |

### Переменные окружения (.env)

```
PORT=3000
DATABASE_URI=postgresql://user:pass@host:5432/ai_coach
TELEGRAM_BOT_TOKEN=...
TELEGRAM_WEBHOOK_SECRET=...
TELEGRAM_WEBHOOK_URL=https://domain.com/api/payments/webhook
TELEGRAM_APP_URL=https://...
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
SUPPORT_CHANNEL_ru=https://t.me/...
SUPPORT_CHANNEL_en=https://t.me/...
```

### AppConfig интерфейс

```typescript
interface AppConfig {
  env: string
  port: number
  version: string
  appName: string               // 'Ether AI'
  appURL: string                // TELEGRAM_APP_URL
  supportChannel: { en, ru }
  ip: string                    // "0.0.0.0"
  cron: string                  // Cron-выражение
  logging: LoggingConfig
  ollama: { baseUrl, model, options: { temperature } }
  authGuard: { source, apiKey, webhookSecret, skip?, ttl }
}
```

## Bootstrap (main.ts)

```typescript
// Ключевые настройки:
app.setGlobalPrefix('api')
app.enableCors({ origin: '*' })
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,
  transform: true,
  forbidNonWhitelisted: true,
  enableImplicitConversion: true,
}))
// Logger: nestjs-pino
```

**Разрешённые CORS-заголовки:** `Authorization`, `Content-Type`, `Accept`, `Origin`, `X-User-Id`, `X-Requested-With`

## Bot Module

Telegram Bot на Telegraf:

- `/start` — устанавливает menu button с Web App URL, отправляет клавиатуру с кнопкой Web App
- `/help` — инструкции на языке пользователя (ru/en)
- Язык: `ctx.from.language_code === 'ru'` → русский, иначе английский
- Переводы в `bot.translations.ts` через объект `i18n`

## AI Module

- **ModelFactory** — singleton-фабрика для `ChatOllama` инстансов
- Кеширует инстансы по `temperature`
- Конфиг из `OLLAMA_BASE_URL` и `OLLAMA_MODEL`
- Глобальный модуль — доступен во всех модулях

## DTO

### AnalyzeDto (breathing/ai)
```typescript
query: string     // @MinLength(3), @MaxLength(500)
```

### CreateInvoiceDto (payments)
```typescript
order: EOrderType   // "single" | "premium", @IsNotEmpty
techId?: string     // @IsUUID, обязателен для single
```

### WebhookDto (payments/webhook)
```typescript
update_id: number
message?: { successful_payment?: {...} }
pre_checkout_query?: { id, from: { id }, currency, total_amount, invoice_payload }
```

### AddStatisticDto (statistics)
```typescript
techId?: string    // @IsUUID
```

### GetStatisticsDto (statistics)
```typescript
fromDate?: string  // ISO 8601
toDate?: string    // ISO 8601
limit?: number     // 1–1000
```

## Утилиты

```typescript
// utils/date.ts
addDays(date: Date | string, days: number): Date

// utils/price.ts — динамическое ценообразование premium
calculateUpgradePrice(data: IPricingData): number
// < 50% техник куплено → скидка 30% (×0.7)
// >= 50% техник куплено → скидка 10% (×0.9)
// Ограничено: min = baseUnitPrice, max = fullAllAccessPrice
```

## Миграции

Запуск: `npm run migrate-up` (Umzug + SequelizeStorage → таблица `SequelizeMeta`).

| Миграция | Действие |
|----------|----------|
| `20260108112250` | Создание таблицы `users` + индекс на `externalId` |
| `20260108113233` | Создание таблицы `technique` + индекс на `slug` |
| `20260108115052` | Создание таблицы `statistics` с FK на `users` |
| `20260108121319` | Сид: дефолтный пользователь (UUID `111...111`) |
| `20260108121322` | UNIQUE индекс на `users.externalId` |
| `20260108121323` | Создание таблицы `pricing` |
| `20260108121324` | Сид: 2 тарифа (Single: 45 XTR, Premium: 270 XTR) |
| `20260108121339` | Сид: 12 дыхательных техник |
| `20260108121340` | Создание таблицы `user_subscription` с FK |

**Формат имени:** `YYYYMMDDHHMMSS-description.js`

Для генерации новой миграции:
```bash
npx sequelize migration:generate --name add-something
```

## Тестирование

- Фреймворк: Jest + ts-jest
- Конфиг: `jest.config.js`
- Setup: `jest.setup.js` (фейковые env-переменные)
- Тесты: `*.spec.ts` в `src/`
- Текущее покрытие: один файл `payment.controller.spec.ts`

## Конвенции кода

### Именование

| Что | Стиль | Пример |
|-----|-------|--------|
| Модули | PascalCase + Module | `BreathingModule` |
| Контроллеры | PascalCase + Controller | `PaymentController` |
| Сервисы | PascalCase + Service | `StatisticsService` |
| Модели | PascalCase | `UserSubscriptions` |
| DTO | PascalCase + Dto | `CreateInvoiceDto` |
| Гварды | PascalCase + Guard | `TelegramAuthGuard` |
| Enum'ы | E + PascalCase | `EUserStatus`, `EOrderType` |
| Файлы | kebab-case | `payment.controller.ts`, `create-invoice.dto.ts` |
| Утилиты | camelCase | `addDays()`, `calculateUpgradePrice()` |

### Паттерны

- **Модули**: один модуль = один домен (breathing, payments, statistic, user)
- **DI**: стандартная инжекция NestJS через конструктор
- **Модели**: `@InjectModel(Model)` в сервисах
- **DTO**: class-validator декораторы для валидации входных данных
- **Гварды**: `@UseGuards()` на уровне контроллера или эндпоинта
- **Транзакции**: `sequelize.transaction()` для критических операций (платежи, cron)
- **Конфиг**: `@Inject(appConfig.KEY)` для доступа к конфигурации
- **Статическая раздача**: фронтенд собирается в `dist/public/main`, раздаётся NestJS

### Что НЕ делать

- Не использовать `synchronize: true` в Sequelize — только миграции
- Не хардкодить Telegram Bot Token — брать из env
- Не пропускать валидацию DTO — всегда использовать class-validator
- Не создавать циклические зависимости между модулями
- Не коммитить `.env` с продакшн-секретами

## Деплой

- PM2 конфиг: `.ecosystem.config.js` (app: `ether-ai-server`, порт 3030 на проде)
- Деплой-скрипт: `scripts/deploy-dev.sh` (rsync + ssh)
- Фронтенд раздаётся из `dist/public/main` (корень `/`) и `dist/public/stat` (`/stat`)

## Git

- Ветка разработки: `development`
- Продакшн: `main`
- Это отдельный git-репозиторий внутри монорепо simo
