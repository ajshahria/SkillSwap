import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGO_URI);
const googleEnabled = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: googleEnabled ? {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      mapProfileToUser: () => ({ role: "client" }),
    },
  } : {},
  database: mongodbAdapter(client.db(process.env.AUTH_DB_NAME)),
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/update-user") return;
      // Role has to be accepted at sign-up, so it cannot be marked input: false like the other
      // fields. Without this check any user could make themselves an admin.
      if (ctx.body && "role" in ctx.body) throw new APIError("BAD_REQUEST", { message: "role cannot be changed" });
      const session = await getSessionFromCtx(ctx);
      if (session?.user.isDemo) throw new APIError("FORBIDDEN", { message: "Demo profiles cannot be edited" });
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: {
            ...user,
            role: user.role === "freelancer" ? "freelancer" : "client",
            plan: user.role === "freelancer" ? "freelancer_basic" : "",
            isBlocked: false,
            isDemo: false,
          },
        }),
      },
    },
    session: {
      create: {
        // Covers every sign-in method, so a blocked user cannot get in by skipping the login form.
        before: async (session, ctx) => {
          const user = await ctx?.context.internalAdapter.findUserById(session.userId);
          if (user?.isBlocked) throw new APIError("FORBIDDEN", { message: "Your account has been blocked." });
        },
      },
    },
  },
  user: {
    modelName: "users",
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "client" },
      plan: { type: "string", required: false, defaultValue: "", input: false },
      isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
      isDemo: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 60 * 5,
    },
  },
  plugins: [jwt()],
});
