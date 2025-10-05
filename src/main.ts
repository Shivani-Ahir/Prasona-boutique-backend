// import dotenv from "dotenv";
// dotenv.config({ debug: true, override: true })
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import session from "express-session";
import { RedisStore } from "connect-redis";


import { getRedisClient } from "./db/db.redis.js";
import userRouter from "./routes/user.route.js"


const SERVER_PORT = 4000
const server = express();

declare module "express-session" {
    export interface SessionData {
        views: number;
    }
}
// create redis client
const redisClient = await getRedisClient().connect();
redisClient.on("error", (err) => {
    console.log("Redis DB error: ", err);
    process.exit(1);
});

// initialize redis store
let redisStore = new RedisStore({
    client: redisClient,
    prefix: "SSID:",
})

server.use(helmet())
server.use(cors({ credentials: true, origin: ["*"], optionsSuccessStatus: 200 }))
server.use(session({
    secret: "session secret",
    name: "_SSID",
    saveUninitialized: false,
    resave: false,
    // rolling: true,
    cookie: {
        httpOnly: true,
        maxAge: 60 * 1000,
        sameSite: true,
        secure: process.env['NODE_ENV'] === "production",
        // domain: ''
    },
    store: redisStore,
}))
server.use(express.urlencoded({ extended: true }));
server.use(express.json());


server.get("/", async (req: Request, res: Response, next: NextFunction) => {
    if (req.session.views) {
        console.log(req.session.id, req.session.views);
    } else {
        console.log(req.session.id, req.session.views);
        req.session.views = 1;
    }
    res.json({ msg: "Hello From Prasona", views: req.session.views })
})

server.use("/user",userRouter);

server.listen(SERVER_PORT, () => {
    console.info(`Server is running on PORT: ${SERVER_PORT}`);
})