const express = require('express');
const router  = require('./app/router');
const morgan  = require('morgan');
const path    = require('path');
const dotenv  = require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./app/utils/swagger');
const errorMiddleware = require('./app/middlewares/errorMiddleware');

const { sequelize } = require('./app/models');

(async () => {
    await sequelize
        .authenticate()
        .then(() => console.log('Connection OK.'))
        .catch((error) => console.error('Connection FAILED:', error.message));
})();

const app = express();

const port = process.env.APP_PORT;
const host = process.env.APP_HOST;

app.use(morgan('combined'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

router(app);

app.use(errorMiddleware);

app.listen(port, host, () => {
    console.log(`Сервер запущен на порту ${port}`);
    console.log(`Статические файлы доступны по пути: /uploads/avatars/`);
});
