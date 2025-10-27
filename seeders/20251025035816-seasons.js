"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("seasons", [
      {
        contents_id: 6,
        season_number: 1,
        judul_season: "Season 1",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        contents_id: 6,
        season_number: 2,
        judul_season: "Season 2",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        contents_id: 7,
        season_number: 1,
        judul_season: "Season 1",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        contents_id: 8,
        season_number: 1,
        judul_season: "Season 1",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        contents_id: 9,
        season_number: 1,
        judul_season: "Season 1",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        contents_id: 9,
        season_number: 2,
        judul_season: "Season 2",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        contents_id: 10,
        season_number: 1,
        judul_season: "Season 1",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("seasons", null, {});
  },
};
