import Link from "next/link";

interface NextStepButtonProps {
    href: string;
    text: string;
}

export default function NextStepButton({ href, text }: NextStepButtonProps) {
    return (
        <Link href={href} className="button primary">
            {text}
        </Link>
    );
}
