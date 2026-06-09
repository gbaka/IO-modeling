# Input-Output Model (IO-modeling)

Веб-приложение для моделирования и анализа межотраслевого баланса (Input-Output Model). Позволяет проводить экономический анализ взаимодействия между различными секторами экономики.

## 🏗️ Архитектура

```
├── frontend/          # React + Vite приложение (TypeScript)
├── backend/           # FastAPI сервер (Python)
└── .env.example       # Пример переменных окружения
```

### Backend (Python)
- **FastAPI** - современный веб-фреймворк
- **NumPy/SciPy** - вычисления и матричные операции
- **Pydantic** - валидация данных
- API доступен на `http://localhost:8000`
- Интерактивная документация: `http://localhost:8000/docs`

### Frontend (React)
- **React 19** - компоненты
- **Vite** - быстрая разработка
- **TypeScript** - типизация
- **Tailwind CSS** - стили
- **shadcn/ui** - готовые компоненты
- Доступен на `http://localhost:5173`

---

## 📋 Требования

### Backend
- Python 3.9+

### Frontend
- Node.js 18+
- npm/yarn

---

## 🚀 Запуск проекта

### Backend

```bash
# 1. Перейти в папку backend
cd backend

# 2. Создать виртуальное окружение
python -m venv venv

# 3. Активировать виртуальное окружение
# На Linux/macOS:
source venv/bin/activate
# На Windows:
venv\Scripts\activate

# 4. Установить зависимости
pip install -r requirements.txt

# 5. Запустить сервер
uvicorn main:app --reload
```

Backend будет доступен на **http://localhost:8000**

---

### Frontend

```bash
# 1. Перейти в папку frontend
cd frontend

# 2. Установить зависимости
npm install

# 3. Запустить dev-сервер
npm run dev
```

Frontend будет доступен на **http://localhost:5173**

---

## 🛠️ Доступные команды

### Backend

```bash
# Запустить сервер с автоперезагрузкой
uvicorn main:app --reload

# Запустить сервер на другом порту
uvicorn main:app --port 8001

# Просмотр API документации
# Перейти на http://localhost:8000/docs
```

### Frontend

```bash
# Запуск dev-сервера
npm run dev

# Build для продакшена
npm run build

# Предпросмотр продакшена
npm run preview

# Проверка кода линтером
npm run lint
```

---

## 📡 API Endpoints

| Метод | Endpoint | Описание |
|-------|----------|---------|
| `GET` | `/api/*` | API эндпоинты |

Полную документацию смотри на `/docs` после запуска backend

---

## 🔧 Конфигурация

Создайте файл `.env` в корне проекта (используйте `.env.example` как шаблон):

```bash
cp .env.example .env
```

Отредактируйте переменные по необходимости.

---

## 📦 Структура проекта

```
backend/
├── main.py                 # Точка входа FastAPI приложения
├── api/
│   ├── routes.py          # API маршруты
│   └── models.py          # Pydantic модели данных
├── services/
│   └── io_models.py       # Бизнес-логика для IO моделей
└── requirements.txt       # Python зависимости

frontend/
├── src/
│   ├── App.jsx            # Главный компонент
│   ├── main.jsx           # Точка входа React
│   ├── components/        # React компоненты
│   ├── pages/             # Страницы приложения
│   └── lib/               # Вспомогательные функции
├── index.html             # HTML шаблон
├── vite.config.js         # Конфигурация Vite
├── tailwind.config.js     # Конфигурация Tailwind CSS
└── package.json           # Node.js зависимости
```

---

## 🚨 Troubleshooting

### Backend не подключается к frontend
- Убедитесь, что backend работает на порту 8000
- Проверьте CORS настройки в `backend/main.py`
- Переменная окружения `CORS_ORIGINS` должна содержать адрес frontend

### Frontend не видит API
- Проверьте, запущен ли backend (`http://localhost:8000/docs`)
- Убедитесь, что API эндпоинты доступны
- Проверьте консоль браузера на ошибки сети

### Port уже в использовании
```bash
# Backend - используйте другой порт
uvicorn main:app --port 8001

# Frontend - Vite автоматически выберет другой порт
npm run dev
```

---

## 📝 Лицензия

MIT

---

## 👨‍💻 Разработка

Для локальной разработки:

1. Запустите backend и frontend одновременно
2. Frontend автоматически перезагружается при изменении кода
3. Backend перезагружается благодаря флагу `--reload`
4. Используйте `http://localhost:8000/docs` для тестирования API
