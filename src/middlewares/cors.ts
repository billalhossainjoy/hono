import { Hono } from "hono";
import { ApplicationVariables } from "../types/global";
import { cors } from "hono/cors";


export const CorsMiddleware = (app: Hono<{Variables: ApplicationVariables}>) =>{
    app.use("*", cors({
        origin: [
            "http://localhost:3000",
        ],
        credentials: true,
        allowHeaders: ["Content-Type", "Authorization"],
        allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    }))
}