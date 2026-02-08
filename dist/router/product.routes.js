import { Router } from "express";
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/product.ctr.js";
import verifyToken from "../middleware/auth.middleware.js";
import isAdmin from "../middleware/admin.middleware.js";
const productRouter = Router();
productRouter.get("/get_all_products", verifyToken, getAllProducts);
productRouter.get("/get_one_product/:id", verifyToken, getOneProduct);
productRouter.post("/add_product", verifyToken, isAdmin, addProduct);
productRouter.put("/update_product", verifyToken, isAdmin, updateProduct);
productRouter.delete("/delete_product/:id", verifyToken, isAdmin, deleteProduct);
export default productRouter;
//# sourceMappingURL=product.routes.js.map