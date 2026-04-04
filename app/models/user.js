'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.hasMany(models.task, {
        foreignKey: 'assigneeId',
        as: 'AssignedTasks'
      });

      User.hasMany(models.task, {
        foreignKey: 'createdById',
        as: 'CreatedTasks'
      });

      User.hasMany(models.RefreshToken, {
        foreignKey: 'userId'
      });
      User.hasMany(models.EmailVerificationToken, {
        foreignKey: 'userId'
      });

      User.hasMany(models.PasswordResetToken, {
        foreignKey: 'userId'
      });
    }
  }
  User.init({
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM ('user','admin'),
      allowNull: false
    },
    avatarUrl: {
      type: DataTypes.STRING,
      allowNull: true
    },
    isEmailVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    isBlocked: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};