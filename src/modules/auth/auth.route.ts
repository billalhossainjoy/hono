import { Hono } from "hono"
import { ApplicationVariables } from "../../types/global"
import { auth } from ".";

const authRouter = new Hono<{Variables: ApplicationVariables}>()

// Better Auth handler
authRouter.on(["POST", "GET"], "/*", (c) => {
    return auth.handler(c.req.raw);
});

// Your custom auth routes
authRouter.get("/me", (c) => {
    const user = c.get("user");

    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    return c.json({ user });
  });

export default authRouter