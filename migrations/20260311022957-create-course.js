'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Courses', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER.UNSIGNED
      },
      categoryId: {
        allowNull: false,
        type: Sequelize.INTEGER.UNSIGNED
      },
      userId: {
        allowNull: false,
        type: Sequelize.INTEGER.UNSIGNED
      },
      name: {
        allowNull: false,
        type: Sequelize.STRING
      },
      image: {
        type: Sequelize.STRING
      },
      recommended: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      introductory: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      content: {
        type: Sequelize.TEXT
      },
      likeCount: {
        defaultValue: 0,
        allowNull: false,
        type: Sequelize.INTEGER
      },
      chaptersCount: {
        defaultValue: 0,
        allowNull: false,
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
    await queryInterface.addIndex(
      'Courses',{
        fields: ['categoryId']
      }
    );
    await queryInterface.addIndex(
      'Courses',{
        fields: ['userId']
      }
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Courses');
  }
};