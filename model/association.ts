import { User } from "./user.model.js";
import { Order } from "./order.model.js";
import { OrderItem } from "./orderItem.model.js";
import { Product } from "./product.model.js";
import { SavedProduct } from "./savedProduct.model.js";

// User ↔ Order
User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });

// Order ↔ OrderItem
Order.hasMany(OrderItem, { foreignKey: "orderId", as: "orderItems" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

// Product ↔ OrderItem
Product.hasMany(OrderItem, { foreignKey: "productId" });
OrderItem.belongsTo(Product, { foreignKey: "productId", as: "product" });


// User ↔ SavedProduct
User.hasMany(SavedProduct, { foreignKey: "userId" });
SavedProduct.belongsTo(User, { foreignKey: "userId" });

// Product ↔ SavedProduct
Product.hasMany(SavedProduct, { foreignKey: "productId" });
SavedProduct.belongsTo(Product, { foreignKey: "productId" });

// User ↔ Order
User.hasMany(Order, { foreignKey: "userId" });
Order.belongsTo(User, { foreignKey: "userId" });

// Order ↔ OrderItem
Order.hasMany(OrderItem, { foreignKey: "orderId", as: "orderItems" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

// Product ↔ OrderItem
Product.hasMany(OrderItem, { foreignKey: "productId" });
OrderItem.belongsTo(Product, { foreignKey: "productId", as: "product" });

SavedProduct.belongsTo(User, { foreignKey: "userId" });
SavedProduct.belongsTo(Product, { foreignKey: "productId" });


SavedProduct.belongsTo(User, { foreignKey: "userId" });
SavedProduct.belongsTo(Product, { foreignKey: "productId" });
