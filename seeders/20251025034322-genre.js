"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("genre", [
      { nama_genre: "Aksi" },
      { nama_genre: "Anak-anak" },
      { nama_genre: "Anime" },
      { nama_genre: "Britania" },
      { nama_genre: "Drama" },
      { nama_genre: "Fantasi Ilmiah & Fantasi" },
      { nama_genre: "Kejahatan" },
      { nama_genre: "KDrama" },
      { nama_genre: "Komedi" },
      { nama_genre: "Petualangan" },
      { nama_genre: "Perang" },
      { nama_genre: "Romantis" },
      { nama_genre: "Sains & Alam" },
      { nama_genre: "Thriller" },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("genre", null, {});
  },
};
