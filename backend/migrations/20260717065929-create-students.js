'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.createTable('students', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      first_name: { type: Sequelize.STRING(100) },
      last_name: { type: Sequelize.STRING(100) },
      father_name: { type: Sequelize.STRING(100) },
      gender: { type: Sequelize.STRING(10) },
      date_of_birth: { type: Sequelize.DATE }, // TIMESTAMP WITH TIME ZONE
      phone: { type: Sequelize.STRING(20) },
      email: { type: Sequelize.STRING(100) },
      address: { type: Sequelize.TEXT },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE // TIMESTAMP WITH TIME ZONE
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.dropTable('students');
  }
};