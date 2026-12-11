// footer at bottom of every page
// made by ekabhat

"use client";

import styled from "styled-components";

// thin line on top centered text
const FooterBar = styled.footer`
    border-top: 1px solid #30343a;
    padding: 3vh 5%;
    text-align: center;
`;

export default function Footer() {
    return (
        <FooterBar>
            {/* 169 is the copyright sign */}
            <p>&#169; 2026 PhotoStacker. Made by Ekabhat Charnnarong and Yi Wang.</p>
        </FooterBar>
    );
}
