import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.BETTER_AUTH_DB_URL as string);
const db = client.db("MentorLagbe");

function readCookieValue(
    cookieHeader: string | null | undefined,
    name: string
): string | undefined {
    if (!cookieHeader) return undefined;
    const prefix = `${name}=`;
    const match = cookieHeader
        .split(";")
        .map((part) => part.trim())
        .find((part) => part.startsWith(prefix));
    return match ? decodeURIComponent(match.slice(prefix.length)) : undefined;
}

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    user: {
        // Extra columns stored on the `user` document.
        additionalFields: {
            // Subscription plan. Every account starts on "free"; `input: false`
            // means a crafted sign-up body can never set a paid plan itself.
            plan: {
                type: "string",
                required: false,
                defaultValue: "free",
                input: false,
            },
            // Captured from the sign-up form (Google sign-ups don't have these).
            academicLevel: { type: "string", required: false },
            school: { type: "string", required: false },
            // "student" | "tutor" — chosen on the sign-up form.
            accountType: { type: "string", required: false },
        },
    },
    databaseHooks: {
        user: {
            create: {
                // Runs after the admin plugin's hook (which stamps `role:
                // defaultRole`), so this can upgrade the role from the sign-up
                // form's accountType. Only student/tutor are honoured — a
                // crafted request can never escalate itself to admin.
                async before(user, ctx) {
                    const cookieRole = readCookieValue(
                        ctx?.headers?.get("cookie"),
                        "ml_signup_role"
                    );
                    const rawType = user.accountType ?? cookieRole;
                    const role =
                        rawType === "student" || rawType === "tutor"
                            ? rawType
                            : undefined;
                    return {
                        data: {
                            ...(role ? { role, accountType: role } : {}),
                            plan: user.plan ?? "free",
                        },
                    };
                },
            },
        },
    },
    database: mongodbAdapter(db, {
        client,
    }),
    // BetterAuth Admin plugin — exposes protected admin endpoints
    // (/admin/list-users, /admin/set-role, ...) used by the User Management page.
    // defaultRole covers social (Google) sign-ups, which skip the sign-up form.
    plugins: [
        admin({ defaultRole: "student" }),
        // Must be last: forwards Set-Cookie headers from auth.api.* calls made
        // inside Server Actions / route handlers to the Next.js cookies() store.
        nextCookies(),
    ],
});