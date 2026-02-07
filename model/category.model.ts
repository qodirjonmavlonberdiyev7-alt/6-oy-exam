import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";

export class Category extends Model {
  name!: string;
  country!: string;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "category",
    timestamps: true,
    sequelize,
  },
);
