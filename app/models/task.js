'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class task extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      task.belongsTo(models.User, { foreignKey: 'assigneeId',
        as: 'Assignee'
       });
      task.belongsTo(models.User, { foreignKey: 'createdById',
        as: 'Creator'
      });
    }
  }
  task.init({
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM ('NEW', 'IN_PROGRESS', 'DONE', 'ARCHIVED'),
      allowNull: false
    },
    deadline: DataTypes.DATE,
    assigneeId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    createdById: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    deletedAt: DataTypes.DATE,
  }, {
    sequelize,
    timestamps: true,
    underscored: false,
    modelName: 'task',
  });
  return task;
};