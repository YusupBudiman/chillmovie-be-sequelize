"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("episodes", [
      {
        season_id: 1,
        episode_number: 1,
        judul_episode: "The End’s Beginning",
        durasi: "50 menit",
        deskripsi:
          "Geralt bertemu Renfri di Blaviken dan terlibat dalam konflik moral pertama.",
        episode_url: "witcher_s1e1.mp4",
        release_date: "2020-12-20",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        season_id: 1,
        episode_number: 2,
        judul_episode: "Four Marks",
        durasi: "52 menit",
        deskripsi: "Yennefer memulai perjalanan magisnya di Aretuza.",
        episode_url: "witcher_s1e2.mp4",
        release_date: "2020-12-27",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        season_id: 3,
        episode_number: 1,
        judul_episode: "The Vanishing of Will Byers",
        durasi: "48 menit",
        deskripsi: "Makhluk dari Upside Down muncul kembali di Hawkins.",
        episode_url: "stranger_s1e1.mp4",
        release_date: "2016-07-15",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        season_id: 4,
        episode_number: 1,
        judul_episode: "Pilot",
        durasi: "47 menit",
        deskripsi:
          "Walter White memulai bisnis gelapnya setelah diagnosis kanker.",
        episode_url: "breakingbad_s1e1.mp4",
        release_date: "2008-01-20",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        season_id: 5,
        episode_number: 1,
        judul_episode: "Winter Is Coming",
        durasi: "60 menit",
        deskripsi:
          "Ned Stark menuju King's Landing untuk menjadi Hand of the King.",
        episode_url: "got_s1e1.mp4",
        release_date: "2011-04-17",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        season_id: 6,
        episode_number: 1,
        judul_episode: "The Red Woman",
        durasi: "62 menit",
        deskripsi: "Kebangkitan Jon Snow mengguncang The Wall.",
        episode_url: "got_s6e1.mp4",
        release_date: "2016-04-24",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        season_id: 7,
        episode_number: 1,
        judul_episode: "Chapter 1: The Mandalorian",
        durasi: "40 menit",
        deskripsi: "Din Djarin menerima misi misterius dari klien rahasia.",
        episode_url: "mando_s1e1.mp4",
        release_date: "2019-11-12",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("episodes", null, {});
  },
};
