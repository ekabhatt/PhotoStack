"use client";

import { useState } from "react";
import styled from "styled-components";
import addPost from "@/lib/addPost";

const PostBtn = styled.button`
    display: inline-block;
    background-color: transparent;
    color: #f3b34b;
    border: 1px solid #f3b34b;
    padding: calc(6px + 0.5vh) calc(10px + 0.6vw);
    margin: 0 2% 1vh 0;
    font-family: Arial, sans-serif;
    font-size: calc(14px + 0.2vw);
`;

const SignInLink = styled.a`
    color: #f3b34b;
`;

interface PostButtonProps {
    src: string;
    count: number;
}

export default function PostButton({ src, count }: PostButtonProps) {
    const [status, setStatus] = useState("");

    function handleClick() {
        setStatus("Posting...");
        addPost(src, count)
            .then((post) => {
                if (post === null) {
                    setStatus("Sign in first");
                } else {
                    setStatus("Posted!");
                }
            })
            .catch(() => setStatus("Could not post"));
    }

    return (
        <>
            <PostBtn onClick={handleClick} disabled={status === "Posting..." || status === "Posted!"}>
                {status === "" || status === "Sign in first" ? "Post to board" : status}
            </PostBtn>
            {status === "Sign in first" ? (
                <>
                    <p>You need to sign in to post: <SignInLink href="/api/auth/signin" target="_blank">Sign in with Google</SignInLink></p>
                    <p>It opens a new tab, so your photo stays here. Then click Post to board again.</p>
                </>
            ) : null}
        </>
    );
}
