"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Contents extends Model {
    static associate(models) {
      Contents.belongsToMany(models.Genre, {
        through: models.ContentsGenre,
        foreignKey: "contents_id",
        otherKey: "genre_id",
        as: "genres",
      });

      Contents.hasMany(models.Seasons, {
        foreignKey: "contents_id",
        as: "seasons",
      });
    }
  }

  Contents.init(
    {
      contents_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      judul: DataTypes.STRING,
      jenis: DataTypes.STRING,
      tahun_rilis: DataTypes.INTEGER,
      durasi: DataTypes.STRING,
      director: DataTypes.STRING,
      casts: DataTypes.TEXT,
      deskripsi: DataTypes.TEXT,
      age_rating: DataTypes.STRING,
      viewers_rating: DataTypes.FLOAT,
      poster_landscape: DataTypes.STRING,
      poster_portrait: DataTypes.STRING,
      trailer: DataTypes.STRING,
      video_url: DataTypes.STRING,
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE,
      },
    },

    {
      sequelize,
      modelName: "Contents",
      tableName: "contents",
    }
  );

  return Contents;
};
