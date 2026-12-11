"use client";

import styled from "styled-components";

// styles for the sign in bar in login status
// separate client file because styled components needs use client and login status is a server component
// made by yi

export const LoginForm = styled.form`
    text-align: right;
    margin: 1vh 4%;
`;

// same look as the other gold buttons
export const LoginButton = styled.button`
    background-color: #f3b34b;
    color: #1b1200;
    border: 1px solid #f3b34b;
    padding: calc(6px + 0.5vh) calc(10px + 0.6vw);
    font-family: Arial, sans-serif;
    font-size: calc(14px + 0.2vw);
`;
