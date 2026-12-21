const express        = require('express');
const {
  validateSignup,
  validateSignin,
  validateRecoveryReset,
} = require('../middlewares/validationMiddleware');
const authRouter     = express.Router();
const authController = require('../controllers/authController');

// Применяем middleware для парсинга JSON
authRouter.use(express.json());

/**
 * @swagger
 * /auth/signup:
 *   post:
 *     summary: Регистрация нового пользователя
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, name]
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: "password123"
 *               name:
 *                 type: string
 *                 example: "Иван"
 *     responses:
 *       201:
 *         description: Пользователь успешно зарегистрирован
 *       400:
 *         description: Ошибка валидации
 */
authRouter.post('/signup',          validateSignup,         authController.signupUser);

/**
 * @swagger
 * /auth/signin:
 *   post:
 *     summary: Вход в систему
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Успешный вход, возвращает токены
 *       401:
 *         description: Неверный email или пароль
 */
authRouter.post('/signin',          validateSignin,         authController.signinUser);

/**
 * @swagger
 * /auth/signout:
 *   post:
 *     summary: Выход из системы
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Успешный выход
 */
authRouter.post('/signout',         authController.signoutUser);

/**
 * @swagger
 * /auth/recovery/request:
 *   post:
 *     summary: Запрос на восстановление пароля
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *                 example: user@example.com
 *     responses:
 *       200:
 *         description: Письмо отправлено
 */
authRouter.post('/recovery/request', authController.recoveryRequest);

/**
 * @swagger
 * /auth/recovery/reset:
 *   post:
 *     summary: Сброс пароля по токену
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, password]
 *             properties:
 *               token:
 *                 type: string
 *               password:
 *                 type: string
 *                 example: "newpassword123"
 *     responses:
 *       200:
 *         description: Пароль успешно изменён
 */
authRouter.post('/recovery/reset',  validateRecoveryReset,  authController.recoveryReset);

/**
 * @swagger
 * /auth/verify:
 *   get:
 *     summary: Подтверждение email по токену
 *     tags: [Auth]
 *     parameters:
 *       - in: query
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Email подтверждён
 */
authRouter.get('/verify',           authController.verifyEmail);

/**
 * @swagger
 * /auth/verify/resend:
 *   post:
 *     summary: Повторная отправка письма для подтверждения email
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Письмо отправлено повторно
 */
authRouter.post('/verify/resend',   authController.verifyEmailResend);

module.exports = authRouter;