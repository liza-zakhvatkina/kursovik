'use strict';

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
const bcrypt = require('bcrypt');
const db = require('../../app/models');

const { User, sequelize } = db;

(async () => {
  try {
    const email = process.env.ADMIN_EMAIL || 'admin@example.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const name = process.env.ADMIN_NAME || 'Administrator';

    // Проверяем, нет ли уже пользователя с таким email
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      console.log(`Пользователь с email ${email} уже существует.`);
      await sequelize.close();
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await User.create({
      email,
      passwordHash,
      name,
      role: 'admin',
      isEmailVerified: true,
      isBlocked: false,
    });

    console.log(`Администратор успешно создан:`);
    console.log(`  Email:    ${email}`);
    console.log(`  Пароль:   ${password}`);
    console.log(`  Роль:     admin`);
  } catch (error) {
    console.error('Ошибка при создании администратора:', error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
})();