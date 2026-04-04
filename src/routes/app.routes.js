import { Router } from "express"
const authRouter = Router()
import {registerUser , loginUser ,getMe ,logoutUser} from "../controllers/app.controller.js"
import { identifyUser, isAdmin , isStaff } from "../middleware/auth.middleware.js"

import { updateUserStatus } from "../controllers/app.controller.js"

/**
 * POST - api/auth/register
 * @desc - to register the user
 * @route - public
 */
authRouter.post("/register",registerUser)

/**
 * POST  - api/auth/login
 * @desc - to login the user
 * @route - public
 */
authRouter.post("/login",loginUser)

/**
 * POST - api/auth/get-me
 * @desc - to fetch the user
 * @route - public
 */
authRouter.get("/get-me",identifyUser,getMe)

/**
 * POST - api/auth/register
 * @desc - to logout the user
 * @route - protected
 */
authRouter.post("/logout",identifyUser,logoutUser)


/**
 * PATCH - api/auth/update-status/:id
 * Admin Only: Manages staff access to the system
 */
authRouter.patch("/update-status/:id", identifyUser, isAdmin, updateUserStatus);

export default authRouter