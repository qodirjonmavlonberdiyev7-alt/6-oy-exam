import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRouter from "./router/auth.routes.js";
import productRouter from "./router/product.routes.js";
import categoryRouter from "./router/category.routes.js";
import cookieParser from "cookie-parser";
const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());
//router
app.use(cookieParser());
app.use(authRouter);
app.use(categoryRouter);
app.use(productRouter);
app.listen(process.env.PORT, () => {
    console.log(`Server is running at ${process.env.PORT}`);
});
//# sourceMappingURL=main.js.map