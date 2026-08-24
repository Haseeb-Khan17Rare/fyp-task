'use strict';

const bcrypt = require("bcryptjs");

module.exports = {

  async up(queryInterface, Sequelize) {

    const password_hash = await bcrypt.hash(
      "admin123",
      10
    );


    await queryInterface.bulkInsert(
      "users",
      [
        {
          full_name: "System Admin",
          username: "admin",
          email: "admin@gmail.com",
          password_hash: password_hash,
          role: "admin",
          status: true,
          created_at: new Date()
        }
      ]
    );

  },


  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete(
      "users",
      {
        email: "admin@gmail.com"
      }
    );

  }

};