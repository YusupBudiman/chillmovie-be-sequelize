"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Genre extends Model {
    static associate(models) {
      Genre.belongsToMany(models.Contents, {
        through: models.ContentsGenre,
        foreignKey: "genre_id",
        otherKey: "contents_id",
        as: "contents",
      });
    }
  }

  Genre.init(
    {
      genre_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nama_genre: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Genre",
      tableName: "genre",
      timestamps: false,
    }
  );

  return Genre;
};
