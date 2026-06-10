import type { Hono, MiddlewareHandler } from "hono";
import { auth } from ".";
import type { ApplicationVariables } from "../../types/global";

export const AuthMiddleware: MiddlewareHandler<{
	Variables: ApplicationVariables;
  }> = async (c, next) => {
	const session = await auth.api.getSession({
	  headers: c.req.raw.headers,
	});
  
	if (!session) {
	  c.set("user", null);
	  c.set("session", null);
	  return next();
	}
  
	c.set("user", session.user);
	c.set("session", session.session);
  
	return next();
  };


export const requireAuth: MiddlewareHandler<{
	Variables: ApplicationVariables;
  }> = async (c, next) => {
	const user = c.get("user");
  
	if (!user) {
	  return c.json(
		{
		  error: "Unauthorized",
		},
		401
	  );
	}
  
	return next();
  };