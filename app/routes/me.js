const express          = require('express');
const meRouter         = express.Router();
const meController     = require('../controllers/meController');
const authMiddleware   = require('../middlewares/authMiddleware');
const uploadMiddleware = require('../middlewares/uploadMiddleware');

meRouter.use(express.json());
meRouter.use(authMiddleware);

/**
 * @swagger
 * /me:
 *   get:
 *     summary: Получить профиль текущего пользователя
 *     tags: [Me]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Данные профиля
 *       401:
 *         description: Не авторизован
 *   patch:
 *     summary: Обновить профиль
 *     tags: [Me]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Иван Иванов"
 *     responses:
 *       200:
 *         description: Профиль обновлён
 *   delete:
 *     summary: Удалить профиль (аккаунт)
 *     tags: [Me]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Аккаунт удалён
 */
meRouter.get('/',      meController.getProfile);
meRouter.patch('/',    meController.updateProfile);
meRouter.delete('/',   meController.deleteProfile);

/**
 * @swagger
 * /me/upload:
 *   post:
 *     summary: Загрузить аватар
 *     tags: [Me]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Аватар загружен
 *   delete:
 *     summary: Удалить аватар
 *     tags: [Me]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Аватар удалён
 */
meRouter.post('/upload',   uploadMiddleware.uploadAvatar, meController.uploadAvatar);
meRouter.delete('/upload', meController.deleteAvatar);

/**
 * @swagger
 * /me/task:
 *   post:
 *     summary: Создать задачу
 *     tags: [Me / Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Сделать курсовую"
 *               description:
 *                 type: string
 *                 example: "Доделать Swagger и сиды"
 *               status:
 *                 type: string
 *                 example: "NEW"
 *     responses:
 *       201:
 *         description: Задача создана
 *   get:
 *     summary: Получить список своих задач
 *     tags: [Me / Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum: [NEW, IN_PROGRESS, DONE, ARCHIVED]
 *         description: Фильтр по статусу задачи
 *       - in: query
 *         name: sort
 *         required: false
 *         schema:
 *           type: string
 *           example: "-deadline"
 *         description: "Сортировка: поле или -поле (createdAt, updatedAt, deadline, title, status)"
 *     responses:
 *       200:
 *         description: Список задач
 */
meRouter.post('/task', meController.createTask);
meRouter.get('/task',  meController.getTasksList);

/**
 * @swagger
 * /me/task/{taskId}:
 *   get:
 *     summary: Получить задачу по ID
 *     tags: [Me / Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Задача найдена
 *       404:
 *         description: Задача не найдена
 *   patch:
 *     summary: Обновить задачу по ID
 *     tags: [Me / Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *     responses:
 *       200:
 *         description: Задача обновлена
 *   delete:
 *     summary: Удалить задачу по ID
 *     tags: [Me / Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Задача удалена
 */
meRouter.get('/task/:taskId',    meController.getTaskById);
meRouter.patch('/task/:taskId',  meController.updateTaskById);
meRouter.delete('/task/:taskId', meController.deleteTaskById);

module.exports = meRouter;