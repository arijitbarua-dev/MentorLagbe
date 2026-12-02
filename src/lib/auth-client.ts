import { createAuthClient } from "better-auth/react"
import { adminClient } from "better-auth/client/plugins"
import { role } from "better-auth/plugins"

export const authClient = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: process.env.BETTER_AUTH_URL,
    // BetterAuth Admin plugin client — provides authClient.admin.setRole etc.
    // Roles are mirrored here so setRole is typed as
    // 'student' | 'tutor' | 'admin' instead of the default 'admin' | 'user'.
    plugins: [
        adminClient({
            roles: {
                student: role({}),
                tutor: role({}),
                admin: role({}),
            },
        }),
    ],
})

export const { signIn, signUp, useSession } = createAuthClient()