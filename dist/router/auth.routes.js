import { Router } from "express";
import { changePassword, forgotPassword, login, logout, register, resendOtp, verify } from "../controller/auth.ctr.js";
import verifyToken from "../middleware/auth.middleware.js";
const authRouter = Router();
authRouter.post("/register", register);
authRouter.post("/verify", verify);
authRouter.post("/login", login);
authRouter.post("/forgot_password", forgotPassword);
authRouter.post("/logout", logout);
authRouter.post("/resend_otp", resendOtp);
authRouter.put("/change_password", verifyToken, changePassword);
export default authRouter;
//# sourceMappingURL=auth.routes.js.map