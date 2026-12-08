import styled from "styled-components";
import Link from "next/link";

const HomeLink = styled(Link)`
    display: inline-block;
    background-color: #f3b34b;
    color: #1b1200;
    border: 1px solid #f3b34b;
    padding: calc(6px + 0.5vh) calc(10px + 0.6vw);
    margin: 0 2% 1vh 0;
    font-family: Arial, sans-serif;
    font-size: calc(14px + 0.2vw);
    text-decoration: none;

    &:hover {
        background-color: #ffc768;
        border-color: #ffc768;
    }
`;

export default function ReturnHomeButton() {
    return (
        <HomeLink href="/">
            Return home to choose a folder and get started
        </HomeLink>
    );
}
