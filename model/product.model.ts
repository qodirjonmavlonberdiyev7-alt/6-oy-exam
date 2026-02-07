import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";

export class Product extends Model {
  id!: number;
  name!: string;
  description!: string;
  price!: string;
  aksiya!: number;
  image_url!: string;
  brandId!: number;
  categoryId!: number;
  chegirma?: number;
}

Product.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.STRING, allowNull: false },
    aksiya: { type: DataTypes.INTEGER, defaultValue: 0 },
    image_url: { type: DataTypes.STRING },
    brandId: { type: DataTypes.INTEGER, allowNull: false },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    chegirma: { type: DataTypes.INTEGER, allowNull: true },
  },
  {
    tableName: "products",
    timestamps: true,
    sequelize,
  },
);
