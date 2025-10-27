"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("seasons", {
      season_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      contents_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "contents",
          key: "contents_id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      season_number: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      judul_season: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn("NOW"),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("seasons");
  },
};
