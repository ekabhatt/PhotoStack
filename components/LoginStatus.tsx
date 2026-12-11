// sign in bar shows sign in with google or who is signed in and a sign out button
// made by yi

import { auth, signIn, signOut } from "@/auth";
import { LoginForm, LoginButton } from "@/components/LoginStyles";

export default async function LoginStatus() {
    const session = await auth();

    // when the button is clicked, it calls Auth.js's signIn or signOut.
    if (!session || !session.user) {
        return (
            <LoginForm
                action={async () => {
                    "use server";
                    await signIn("google");
                }}
            >
                <LoginButton type="submit">Sign in with Google</LoginButton>
            </LoginForm>
        );
    }

    return (
        <LoginForm
            action={async () => {
                "use server";
                await signOut();
            }}
        >
            Signed in as {session.user.name} <LoginButton type="submit">Sign out</LoginButton>
        </LoginForm>
    );
}
