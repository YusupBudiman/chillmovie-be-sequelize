"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class ContentsGenre extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }

  ContentsGenre.init(
    {
      contents_id: {
        type: DataTypes.INTEGER,
        references: {
          model: "contents",
          key: "contents_id",
        },
      },
      genre_id: {
        type: DataTypes.INTEGER,
        references: {
          model: "genre",
          key: "genre_id",
        },
      },
    },
    {
      sequelize,
      modelName: "ContentsGenre",
      tableName: "contents_genre",
      timestamps: false,
    }
  );

  return ContentsGenre;
};
