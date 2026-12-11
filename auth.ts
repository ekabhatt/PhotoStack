// auth.js setup for signing in with google
// made by yi

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// Lec-18 slide 13, with Google instead of GitHub.
// Auth.js reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET from .env.local by itself.
// signIn and signOut are also pulled out, for the buttons in components/LoginStatus.tsx.
export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [Google],
});
