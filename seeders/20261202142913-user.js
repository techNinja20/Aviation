module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Users', [
      {
        userId:"b0b6fa51-0891-4655-aef9-ca331cd32fd2",
        firstName: 'John',
        lastName: 'Doe',
        email: 'example@example.com',
        password:"**Password",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userId:"1cfffc0f-57f8-4ca2-bdeb-92343b6e54c5",
        firstName: 'Rihanat',
        lastName: 'Bello',
        email: 'rb@example.com',
        password:"**Password",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Users', null, {});
  },
};