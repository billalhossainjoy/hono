import { Hono } from 'hono'
import { ApplicationVariables } from './types/global'
import { auth } from './modules/auth'
import authRouter from './modules/auth/auth.route'
import { AuthMiddleware } from './modules/auth/auth.middleware'

// Application configuration and setup
const app = new Hono<{Variables: ApplicationVariables}>()

// Cors setup
app.use("*", AuthMiddleware)

// Api Route
const api = new Hono<{Variables: ApplicationVariables}>()

// Routes
api.route("/auth", authRouter)


// Api prefix
app.route("/api", api)

export default app
