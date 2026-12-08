"use client";

import styled from "styled-components";

const FooterBar = styled.footer`
    border-top: 1px solid #30343a;
    padding: 3vh 5%;
    text-align: center;
`;

export default function Footer() {
    return (
        <FooterBar>
            <p>&#169; 2026 PhotoStacker. Made by Ekabhat Charnnarong and Yi Wang.</p>
        </FooterBar>
    );
}
