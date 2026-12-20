const express         = require('express');
const adminRouter     = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware  = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');

adminRouter.use(express.json());
adminRouter.use(authMiddleware);
adminRouter.use(adminMiddleware);

/**
 * @swagger
 * /admin/user:
 *   get:
 *     summary: Получить список всех пользователей (только админ)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список пользователей
 *       403:
 *         description: Доступ запрещён
 */
adminRouter.get('/user', adminController.getAllUsers);

/**
 * @swagger
 * /admin/user/{userId}:
 *   get:
 *     summary: Получить пользователя по ID
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Данные пользователя
 *   delete:
 *     summary: Удалить пользователя по ID
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Пользователь удалён
 */
adminRouter.get('/user/:userId',    adminController.getUserById);
adminRouter.delete('/user/:userId', adminController.deleteUser);

/**
 * @swagger
 * /admin/task:
 *   get:
 *     summary: Получить список всех задач всех пользователей
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Список всех задач
 */
adminRouter.get('/task', adminController.getTasksList);

/**
 * @swagger
 * /admin/task/{taskId}:
 *   get:
 *     summary: Получить задачу по ID (для админа)
 *     tags: [Admin]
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
 */
adminRouter.get('/task/:taskId', adminController.getTaskById);

/**
 * @swagger
 * /admin/user/{userId}/task:
 *   get:
 *     summary: Получить все задачи конкретного пользователя
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Список задач пользователя
 */
adminRouter.get('/user/:userId/task', adminController.getTaskByUserId);

module.exports = adminRouter;