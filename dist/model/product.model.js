import { DataTypes, Model } from "sequelize";
import sequelize from "../config/config.js";
export class Product extends Model {
    id;
    name;
    description;
    price;
    aksiya;
    image_url;
    categoryId;
    chegirma;
}
Product.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.STRING, allowNull: false },
    aksiya: { type: DataTypes.INTEGER, defaultValue: 0 },
    image_url: { type: DataTypes.STRING },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    chegirma: { type: DataTypes.INTEGER, allowNull: true },
}, {
    tableName: "products",
    timestamps: true,
    sequelize,
});
//# sourceMappingURL=product.model.js.map