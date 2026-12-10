"use server";

import getCollection from "@/lib/db";
import type { Post } from "@/lib/db";
import { auth } from "@/auth";

// Saves a post with the signed-in user's Google name as the author.
// Returns null without saving if nobody is signed in, so the button can ask them to sign in.
export default async function addPost(imageUrl: string, photoCount: number): Promise<Post | null> {
    const session = await auth();

    if (!session || !session.user || !session.user.name) {
        return null;
    }

    const p = {
        imageUrl: imageUrl,
        author: session.user.name,
        photoCount: photoCount,
        createdAt: new Date(),
    };

    const posts = await getCollection("posts");
    const res = await posts.insertOne({ ...p });

    if (!res.acknowledged) {
        throw new Error("DB insert failed");
    }

    return { ...p, id: res.insertedId.toString() };
}
