# Russian Discord

Клон Discord в русском стиле с использованием современных технологий.

## 🚀 Технологии

- **Frontend**: React 18 + Vite
- **Стили**: Tailwind CSS
- **База данных**: Supabase
- **Звонки**: LiveKit (бесплатные голосовые и видеозвонки)
- **State Management**: Zustand
- **Icons**: Lucide React
- **Хостинг**: Vercel

## 📋 Требования

- Node.js 18+ 
- npm или yarn
- Аккаунт на [Supabase](https://supabase.com)
- Аккаунт на [LiveKit](https://livekit.io) (для звонков)
- Аккаунт на [Vercel](https://vercel.com) (для хостинга)

## 🛠️ Установка

1. Клонируйте репозиторий:
```bash
cd russian-discord
```

2. Установите зависимости:
```bash
npm install
```

3. Создайте файл `.env` на основе `.env.example`:
```bash
cp .env.example .env
```

4. Заполните `.env` своими данными:
- `VITE_SUPABASE_URL` - URL вашего проекта Supabase
- `VITE_SUPABASE_ANON_KEY` - Anon key вашего проекта Supabase
- `VITE_LIVEKIT_URL` - URL сервера LiveKit

## 🗄️ Настройка Supabase

1. Создайте новый проект на [supabase.com](https://supabase.com)

2. Выполните SQL миграцию для создания таблиц:

```sql
-- Таблица пользователей
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username TEXT NOT NULL,
  email TEXT UNIQUE,
  avatar TEXT,
  discriminator TEXT,
  status TEXT DEFAULT 'offline',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Таблица серверов
CREATE TABLE servers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  owner_id UUID REFERENCES users(id),
  icon TEXT,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Таблица каналов
CREATE TABLE channels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  server_id UUID REFERENCES servers(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT CHECK (type IN ('text', 'voice')) DEFAULT 'text',
  position INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Таблица сообщений
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  channel_id UUID REFERENCES channels(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Таблица участников
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  server_id UUID REFERENCES servers(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  role TEXT DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(server_id, user_id)
);

-- Индексы для производительности
CREATE INDEX idx_channels_server_id ON channels(server_id);
CREATE INDEX idx_messages_channel_id ON messages(channel_id);
CREATE INDEX idx_members_server_id ON members(server_id);
```

3. Включите Realtime для таблиц messages и users в панели Supabase

## 📞 Настройка LiveKit (Бесплатные звонки)

LiveKit предоставляет бесплатный тариф для небольших проектов:

1. Зарегистрируйтесь на [cloud.livekit.io](https://cloud.livekit.io)

2. Создайте новый проект

3. Получите credentials:
   - Server URL
   - API Key
   - API Secret

4. **Важно**: Для генерации токенов нужен бэкенд сервер. Создайте простой сервер:

### Вариант A: Node.js сервер для токенов

Создайте файл `server/token-server.js`:

```javascript
import { AccessToken } from 'livekit-server-sdk';

const apiKey = process.env.LIVEKIT_API_KEY;
const apiSecret = process.env.LIVEKIT_API_SECRET;

export async function generateToken(roomName, participantName) {
  const at = new AccessToken(apiKey, apiSecret, {
    identity: participantName,
  });
  
  at.addGrant({ roomJoin: true, room: roomName });
  
  return await at.toJwt();
}
```

### Вариант B: Использовать LiveKit Cloud

Для тестирования можно использовать LiveKit Cloud напрямую.

🔗 **Документация LiveKit**: https://docs.livekit.io

## 🏃‍♂️ Запуск

### Режим разработки:
```bash
npm run dev
```

Приложение будет доступно по адресу: http://localhost:5173

### Продакшн сборка:
```bash
npm run build
npm run preview
```

## 🌐 Деплой на Vercel

1. Установите Vercel CLI:
```bash
npm install -g vercel
```

2. Залогиньтесь:
```bash
vercel login
```

3. Задеплойте:
```bash
vercel
```

4. Не забудьте добавить переменные окружения в панели Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_LIVEKIT_URL`

🔗 **Инструкция по деплою**: https://vercel.com/docs/deployments/git

## 📁 Структура проекта

```
russian-discord/
├── src/
│   ├── components/       # React компоненты
│   │   ├── ServerList.jsx
│   │   ├── ChannelList.jsx
│   │   ├── ChatArea.jsx
│   │   └── MemberList.jsx
│   ├── hooks/           # Custom hooks
│   │   └── useVoiceCall.js
│   ├── services/        # API сервисы
│   │   └── supabase.js
│   ├── store/           # Zustand store
│   │   └── appStore.js
│   ├── styles/          # Стили
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── public/
├── .env.example
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔑 Ключевые особенности

✅ **Дизайн как у Discord** - темная тема, цвета, шрифты
✅ **Серверы и каналы** - текстовые и голосовые
✅ **Чат в реальном времени** - через Supabase Realtime
✅ **Голосовые звонки** - через LiveKit (бесплатно)
✅ **Список участников** - с онлайн статусами
✅ **Адаптивность** - работает на разных экранах

## ⚠️ Что нужно доделать самостоятельно

1. **Аутентификация** - настройте Supabase Auth для входа пользователей
2. **Бэкенд для токенов LiveKit** - создайте сервер для генерации JWT токенов
3. **Загрузка файлов** - добавьте загрузку изображений и файлов
4. **Настройки пользователя** - профиль, настройки звука и т.д.
5. **Роли и разрешения** - система ролей для серверов
6. **Уведомления** - push и desktop уведомления

## 📚 Полезные ссылки

- [Supabase Documentation](https://supabase.com/docs)
- [LiveKit Documentation](https://docs.livekit.io)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand Documentation](https://zustand-demo.pmnd.rs)
- [Vercel Deployment](https://vercel.com/docs)

## 📝 License

MIT

---

Сделано с ❤️ для русского комьюнити
