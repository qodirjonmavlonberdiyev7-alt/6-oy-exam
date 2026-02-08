import { Router } from "express";
import { addCategory, deleteCategory, getAllCategory, getOneCategory, updateCategory } from "../controller/category.ctr.js";
import verifyToken from "../middleware/auth.middleware.js";
import isAdmin from "../middleware/admin.middleware.js";
const categoryRouter = Router();
categoryRouter.get("/get_all_category", verifyToken, getAllCategory);
categoryRouter.get("/get_one_category/:id", verifyToken, getOneCategory);
categoryRouter.post("/add_category", verifyToken, isAdmin, addCategory);
categoryRouter.put("/update_category", verifyToken, isAdmin, updateCategory);
categoryRouter.delete("/delete_category/:id", verifyToken, isAdmin, deleteCategory);
export default categoryRouter;
//# sourceMappingURL=category.routes.js.map