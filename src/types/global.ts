import type { Session, User } from "better-auth"; // or wherever your types come from
import { auth } from "../modules/auth";

export interface ApplicationVariables {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
}