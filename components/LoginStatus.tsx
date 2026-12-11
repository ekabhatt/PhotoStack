import { auth, signIn, signOut } from "@/auth";

// Same look as our other gold buttons (see DownloadButton.tsx).
const buttonStyle = {
    backgroundColor: "#f3b34b",
    color: "#1b1200",
    border: "1px solid #f3b34b",
    padding: "calc(6px + 0.5vh) calc(10px + 0.6vw)",
    fontFamily: "Arial, sans-serif",
    fontSize: "calc(14px + 0.2vw)",
};

// Shows a "Sign in with Google" button, or who is signed in and a "Sign out" button.
export default async function LoginStatus() {
    const session = await auth();

    // when the button is clicked, it calls Auth.js's signIn or signOut.
    if (!session || !session.user) {
        return (
            <form
                style={{ textAlign: "right", margin: "1vh 4%" }}
                action={async () => {
                    "use server";
                    await signIn("google");
                }}
            >
                <button type="submit" style={buttonStyle}>Sign in with Google</button>
            </form>
        );
    }

    return (
        <form
            style={{ textAlign: "right", margin: "1vh 4%" }}
            action={async () => {
                "use server";
                await signOut();
            }}
        >
            Signed in as {session.user.name} <button type="submit" style={buttonStyle}>Sign out</button>
        </form>
    );
}
