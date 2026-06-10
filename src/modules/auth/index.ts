import { betterAuth } from "better-auth";
import { admin, bearer } from "better-auth/plugins";
import { expo } from "@better-auth/expo";
import { electron } from "@better-auth/electron";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../../db";
import * as schema from "../../db/schema";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,

  secret: process.env.BETTER_AUTH_SECRET,

  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),

  trustedOrigins: [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:8081",

    "https://your-web-app.com",
    "https://admin.your-web-app.com",

    // React Native / Expo deep link scheme
    "myapp://",

    // Electron deep link scheme
    "com.yourcompany.yourapp://",
  ],

  socialProviders: {
    google: {
      clientId: [
        process.env.GOOGLE_WEB_CLIENT_ID!,
        process.env.GOOGLE_IOS_CLIENT_ID!,
        process.env.GOOGLE_ANDROID_CLIENT_ID!,
      ],
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      prompt: "select_account",
    },
  },

  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    // For React Native / Expo
    expo(),

    // For Electron deep-link authentication
    electron(),

    // For React Admin user management
    admin({
      defaultRole: "user",
      adminRoles: ["admin"],
      adminUserIds: process.env.ADMIN_USER_IDS?.split(",") ?? [],
    }),

    // Useful for mobile/API clients that cannot rely on browser cookies
    bearer(),
  ],
});