// nav bar at top of every page
// made by ekabhat

"use client";

import styled from "styled-components";
import Link from "next/link";
import { usePathname } from "next/navigation";

// links in one row current page in gold
const Nav = styled.nav`
    background-color: #111316;
    border-bottom: 1px solid #30343a;
    padding: 2vh 5%;

    ul {
        padding-left: 0;
        list-style: none;
    }

    li {
        display: inline-block;
        margin-right: 3%;
    }

    a {
        color: #a0a4ad;
        text-decoration: none;
    }

    .active {
        color: #f3b34b;
    }
`;

// add a page here to add it to the nav
const links = [
    { name: "Home", href: "/" },
    { name: "Pick photos", href: "/preview" },
    { name: "Result", href: "/result" },
    { name: "Board", href: "/board" },
];

export default function NavBar() {
    // current url to know which link is active
    const pathname = usePathname();

    return (
        <Nav>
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
        </Nav>
    );
}
