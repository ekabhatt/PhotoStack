"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { name: "Home", href: "/" },
    { name: "Pick photos", href: "/preview" },
    { name: "Result", href: "/result" },
];

export default function NavBar() {
    const pathname = usePathname();

    return (
        <nav>
            <ul>
                {
                    links.map((link) =>
                        <li key={link.name}>
                            <Link href={link.href} className={pathname === link.href ? "active" : ""}>
                                {link.name}
                            </Link>
                        </li>
                    )
                }
            </ul>
        </nav>
    );
}
