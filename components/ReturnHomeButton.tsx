import LinkButton from "@/components/LinkButton";

// The same gold button as LinkButton, always going back to the Home page.
export default function ReturnHomeButton() {
    return <LinkButton href="/" text="Return home to choose a folder and get started" />;
}
