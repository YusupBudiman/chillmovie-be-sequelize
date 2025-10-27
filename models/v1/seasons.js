"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Seasons extends Model {
    static associate(models) {
      Seasons.belongsTo(models.Contents, {
        foreignKey: "contents_id",
        as: "content",
      });

      Seasons.hasMany(models.Episodes, {
        foreignKey: "season_id",
        as: "episodes",
      });
    }
  }

  Seasons.init(
    {
      season_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      contents_id: {
        type: DataTypes.INTEGER,
        references: {
          model: "contents",
          key: "contents_id",
        },
      },
      season_number: DataTypes.INTEGER,
      judul_season: DataTypes.STRING,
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
      modelName: "Seasons",
      tableName: "seasons",
    }
  );

  return Seasons;
};
