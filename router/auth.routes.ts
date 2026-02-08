import {Router, type RequestHandler} from "express"
import {forgotPassword, login, register, resendOtp, verify } from "../controller/auth.ctr.js"
import verifyToken from "../middleware/auth.middleware.js"

const authRouter = Router()
authRouter.post("/register", register as RequestHandler)
authRouter.post("/verify", verify as RequestHandler)
authRouter.post("/login", login as RequestHandler)
authRouter.post("/forgot_password", forgotPassword as RequestHandler)
authRouter.post("/resend_otp", resendOtp as RequestHandler)

export default authRouter