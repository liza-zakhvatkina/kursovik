const { body, validationResult } = require('express-validator');
const { ERROR_CODES } = require('../utils/errorCodes');

// Общий обработчик ошибок валидации
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Ошибка валидации',
      errCode: ERROR_CODES.VALIDATION_ERROR,
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

// Проверка регистрации
const validateSignup = [
  body('email')
    .isEmail().withMessage('Некорректный email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Пароль должен быть не короче 6 символов'),
  body('name')
    .trim()
    .notEmpty().withMessage('Имя обязательно')
    .isLength({ max: 100 }).withMessage('Имя слишком длинное'),
  handleValidationErrors,
];

// Проверка входа
const validateSignin = [
  body('email')
    .isEmail().withMessage('Некорректный email')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Пароль обязателен'),
  handleValidationErrors,
];

// Проверка сброса пароля
const validateRecoveryReset = [
  body('token')
    .notEmpty().withMessage('Токен обязателен'),
  body('newPassword')
    .isLength({ min: 6 }).withMessage('Новый пароль должен быть не короче 6 символов'),
  handleValidationErrors,
];

module.exports = {
  validateSignup,
  validateSignin,
  validateRecoveryReset,
  handleValidationErrors,
};
