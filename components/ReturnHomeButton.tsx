import Link from "next/link";

export default function ReturnHomeButton() {
    return (
        <Link href="/" className="button primary">
            Return home to choose a folder and get started
        </Link>
    );
}
