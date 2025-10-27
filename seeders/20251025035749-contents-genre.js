"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("contents_genre", [
      { contents_id: 1, genre_id: 4 },
      { contents_id: 1, genre_id: 1 },
      { contents_id: 2, genre_id: 4 },
      { contents_id: 3, genre_id: 1 },
      { contents_id: 4, genre_id: 1 },
      { contents_id: 5, genre_id: 2 },
      { contents_id: 6, genre_id: 3 },
      { contents_id: 7, genre_id: 4 },
      { contents_id: 8, genre_id: 2 },
      { contents_id: 9, genre_id: 3 },
      { contents_id: 10, genre_id: 1 },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("contents_genre", null, {});
  },
};
