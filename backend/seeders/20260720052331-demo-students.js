module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('students', [{
      first_name: 'John',
      last_name: 'Doe',
      father_name: 'Alex Doe',
      gender: 'Male',
      phone: '03001112223',
      email: 'john@example.com',
      address: 'Peshawar',
      // Add these two lines to satisfy the database constraints:
      created_at: new Date(),
    }], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('students', null, {});
  }
};
