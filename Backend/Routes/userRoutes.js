import express from "express"
import isCurrentUser from "../Controllers/currentUserController.js"
import isAuth from "../middleware/isAuth.js"
const userRouter = express.Router()

userRouter.get("/current",isAuth,isCurrentUser)

export default userRouter