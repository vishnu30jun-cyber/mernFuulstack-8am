import express from "express"
import { signInController, signOutController, signUpController } from "../Controllers/authControllers.js"
import upload from "../middleware/multer.js";
const authRouter = express.Router()

authRouter.post("/signup",upload.single("image"),signUpController)
authRouter.post("/signin", signInController);
authRouter.get("/signout", signOutController);
export default authRouter