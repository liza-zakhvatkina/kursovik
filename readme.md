# Task Manager API (Kursovik)

RESTful API для системы управления задачами с регистрацией, подтверждением email, JWT-аутентификацией, загрузкой аватаров, ролевой моделью (`user` / `admin`) и админ-панелью.

Репозиторий: https://github.com/liza-zakhvatkina/kursovik

## Стек технологий

* Node.js + Express 5
* Sequelize 6 + MySQL (`mysql2`)
* JWT (`jsonwebtoken`) - access и refresh токены
* bcrypt - хеширование паролей
* Nodemailer - отправка писем
* Multer - загрузка аватаров
* Swagger - документация API
* Morgan - логирование запросов

## Требования

* Node.js 
* MySQL (локально или удалённо)
* Почтовый ящик с доступом по SMTP

## Установка и запуск

1. Клонировать репозиторий и перейти в папку:

   git clone https://github.com/liza-zakhvatkina/kursovik.git
   cd kursovik

2. Установить зависимости:

   npm install

3. Создать файл `.env` на основе `.env.example` и заполнить значения (порт, параметры БД и SMTP, секреты JWT).

4. Настроить подключение к БД в `db/config/config.json` и создать базу данных в MySQL.

5. Применить миграции:

   npx sequelize-cli db:migrate

6. Создать администратора:

   npm run seed:admin

   По умолчанию создаётся `admin@example.com` с паролем `admin123`.

7. Запустить сервер:

   npm run start:dev

   Сервер будет доступен по адресу `http://localhost:3000` (порт из `APP_PORT`).

## Документация API (Swagger)

После запуска сервера документация доступна по адресу:

http://localhost:3000/api/v1/docs

Для защищённых методов нажмите Authorize и вставьте `accessToken`, полученный при входе (`POST /auth/signin`).

## Основные эндпоинты

### Auth (`/api/v1/auth`)
* `POST /signup` - регистрация
* `POST /signin` - вход (возвращает токены)
* `POST /signout` - выход
* `POST /recovery/request` - запрос на восстановление пароля
* `POST /recovery/reset` - сброс пароля
* `GET /verify` - подтверждение email
* `POST /verify/resend` - повторная отправка письма

### Me (`/api/v1/me`) - требуют авторизации
* `GET /`, `PATCH /`, `DELETE /` - профиль пользователя
* `POST /upload`, `DELETE /upload` - загрузка и удаление аватара
* `POST /task`, `GET /task` - создание и список своих задач
* `GET /task/:taskId`, `PATCH /task/:taskId`, `DELETE /task/:taskId` - работа с задачей по ID

### Admin (`/api/v1/admin`) - только роль `admin`
* `GET /user`, `GET /user/:userId`, `DELETE /user/:userId` - управление пользователями
* `GET /task`, `GET /task/:taskId` - все задачи
* `GET /user/:userId/task` - задачи конкретного пользователя

## Роли пользователей

* `user` - работа со своим профилем и своими задачами
* `admin` - доступ к административным маршрутам