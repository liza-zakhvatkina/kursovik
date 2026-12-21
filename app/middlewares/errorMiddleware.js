const { ERROR_CODES } = require('../utils/errorCodes');

// Единый обработчик ошибок 
module.exports = (err, req, res, next) => {
  console.error('Ошибка:', err.message || err);

  // Ошибка некорректного JSON в теле запроса
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      message: 'Некорректный JSON в теле запроса',
      errCode: ERROR_CODES.VALIDATION_ERROR,
    });
  }

  // Ошибки JWT
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      message: 'Недействительный или просроченный токен',
      errCode: ERROR_CODES.UNAUTHORIZED,
    });
  }

  // Нарушение уникальности в БД
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({
      message: 'Запись с такими данными уже существует',
      errCode: ERROR_CODES.DUPLICATE,
    });
  }

  // Ошибки валидации 
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      message: 'Ошибка валидации данных',
      errCode: ERROR_CODES.VALIDATION_ERROR,
    });
  }

  // Если ошибка уже содержит статус 
  const status = err.status || 500;
  const errCode = err.errCode || (status === 500 ? ERROR_CODES.SERVER_ERROR : ERROR_CODES.VALIDATION_ERROR);

  // Всё остальное — 500
  return res.status(status).json({
    message: status === 500 ? 'Внутренняя ошибка сервера' : err.message,
    errCode,
  });
};