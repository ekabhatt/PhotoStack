import Link from "next/link";

export default function ReturnHomeButton() {
    return (
        <Link href="/" className="primary link-button">
            Return home to choose a folder and get started
        </Link>
    );
}
