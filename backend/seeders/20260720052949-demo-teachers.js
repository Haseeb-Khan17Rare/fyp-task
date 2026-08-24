'use strict';

const bcrypt = require("bcryptjs");


module.exports = {

  async up(queryInterface, Sequelize) {


    const password_hash = await bcrypt.hash(
      "teacher123",
      10
    );


    // Create teacher login
    await queryInterface.bulkInsert(
      "users",
      [
        {
          full_name: "Ali Teacher",
          username: "teacher",
          email: "teacher@gmail.com",
          password_hash: password_hash,
          role: "teacher",
          status: true,
          created_at: new Date()
        }
      ]
    );


    // Create teacher profile
    await queryInterface.bulkInsert(
      "teachers",
      [
        {
          name: "Ali Teacher",
          phone: "03001234567",
          qualification: "MS Computer Science",
          email: "teacher@gmail.com",
          salary: 50000,
          joining_date: new Date()
        }
      ]
    );


  },


  async down(queryInterface, Sequelize) {


    await queryInterface.bulkDelete(
      "teachers",
      {
        email:"teacher@gmail.com"
      }
    );


    await queryInterface.bulkDelete(
      "users",
      {
        email:"teacher@gmail.com"
      }
    );


  }

};