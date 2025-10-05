import { Router } from "express";

import { handelSignUp, handelSignIn, handelSignOut } from "../controllers/user.controller.js";

const userRouter = Router();

userRouter.post("/signup",handelSignUp);
userRouter.post("/signin", handelSignIn);
userRouter.post("/signout", handelSignOut);

export default userRouter;