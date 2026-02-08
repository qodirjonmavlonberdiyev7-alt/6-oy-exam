import {Router, type RequestHandler} from "express"
import { addProduct, deleteProduct, getAllProducts, getOneProduct, updateProduct } from "../controller/product.ctr.js"
import verifyToken from "../middleware/auth.middleware.js"
import isAdmin from "../middleware/admin.middleware.js"
import upload from "../utils/multer.js"

const productRouter = Router()
productRouter.get("/get_all_products",verifyToken, getAllProducts as RequestHandler)
productRouter.get("/get_one_product/:id",verifyToken, getOneProduct as RequestHandler)
productRouter.post("/add_product",verifyToken,isAdmin,upload.array("product_img",4), addProduct as RequestHandler)
productRouter.put("/update_product",verifyToken,isAdmin,upload.array("product_img",4), updateProduct as RequestHandler)
productRouter.delete("/delete_product/:id",verifyToken,isAdmin, deleteProduct as RequestHandler)

export default productRouter