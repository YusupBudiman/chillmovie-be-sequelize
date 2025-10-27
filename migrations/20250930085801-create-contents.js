"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("contents", {
      contents_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      judul: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      jenis: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      tahun_rilis: {
        type: Sequelize.SMALLINT,
        allowNull: false,
      },
      durasi: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      director: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      casts: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      deskripsi: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      age_rating: {
        type: Sequelize.STRING(15),
        allowNull: true,
      },
      viewers_rating: {
        type: Sequelize.DECIMAL(3, 1),
        allowNull: true,
      },
      poster_landscape: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      poster_portrait: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      trailer: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      video_url: {
        type: Sequelize.STRING(255),
        allowNull: true,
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
    await queryInterface.dropTable("contents");
  },
};
