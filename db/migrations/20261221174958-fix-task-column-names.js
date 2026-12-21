'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('tasks', 'assigneeld', 'assigneeId');
    await queryInterface.renameColumn('tasks', 'createdByld', 'createdById');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn('tasks', 'assigneeId', 'assigneeld');
    await queryInterface.renameColumn('tasks', 'createdById', 'createdByld');
  }
};
