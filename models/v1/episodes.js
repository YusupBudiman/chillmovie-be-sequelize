"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Episodes extends Model {
    static associate(models) {
      Episodes.belongsTo(models.Seasons, {
        foreignKey: "season_id",
        as: "season",
      });
    }
  }

  Episodes.init(
    {
      episode_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      season_id: {
        type: DataTypes.INTEGER,
        references: {
          model: "seasons",
          key: "season_id",
        },
      },
      episode_number: DataTypes.INTEGER,
      judul_episode: DataTypes.STRING,
      durasi: DataTypes.STRING,
      deskripsi: DataTypes.TEXT,
      episode_url: DataTypes.STRING,
      release_date: DataTypes.DATE,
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
      modelName: "Episodes",
      tableName: "episodes",
    }
  );

  return Episodes;
};
