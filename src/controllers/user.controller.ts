import { NextFunction, Request, Response } from "express";

// import { supabase } from "../util/supabase.util.js";

export const handelSignUp = async (req: Request, res: Response, next: NextFunction) => {
    res.json({msg: "Handel Sign Up"});
    next();
};

export const handelSignIn = (req: Request, res: Response, next: NextFunction) => {
    res.json({msg: "Handel Sign In"});
    next();
};

export const handelSignOut = (req: Request, res: Response, next: NextFunction) => {
    res.json({msg: "Handel Sign Out"});
    next();
};
