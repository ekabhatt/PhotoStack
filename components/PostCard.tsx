// post card shows one post on the board
// made by ekabhat

"use client";

import styled from "styled-components";
import type { Post } from "@/lib/db";

// three cards per row on desktop one per row on phone
const Card = styled.div`
    display: inline-block;
    /* lines up tops of side by side cards */
    vertical-align: top;
    width: 30%;
    margin: 0 3% 3vh 0;
    border: 1px solid #30343a;

    img {
        width: 100%;
    }

    p {
        margin: 1vh 4%;
        color: #a0a4ad;
    }

    @media screen and (max-width: 750px) {
        width: 100%;
        margin-right: 0;
    }
`;

export default function PostCard({ post }: { post: Post }) {
    return (
        <Card>
            <img src={post.imageUrl} alt={"Stacked photo by " + post.author} />
            {/* who posted and how many photos were stacked */}
            <p>{post.author} stacked {post.photoCount} photos</p>
            {/* when it was posted */}
            <p>{new Date(post.createdAt).toLocaleTimeString()}</p>
        </Card>
    );
}
