import { Router, type RequestHandler } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import { changePassword, getProfile, logout, updatePhone, updateProfile } from "../controller/user.ctr.js";

const profileRouter = Router();

profileRouter.get("/", verifyToken, getProfile as RequestHandler);
profileRouter.put("/update", verifyToken, updateProfile as RequestHandler);
profileRouter.put("/update-phone", verifyToken, updatePhone as RequestHandler);
profileRouter.put("/change-password/:id", verifyToken, changePassword as RequestHandler);
profileRouter.post("/logout", verifyToken, logout as RequestHandler);

export default profileRouter;
