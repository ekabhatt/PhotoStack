// saves one post to mongo with the signed in users google name
// made by ekabhat sign in part by yi

"use server";

import getCollection from "@/lib/db";
import type { Post } from "@/lib/db";
import { auth } from "@/auth";

// returns null without saving if nobody signed in so the button can ask them to sign in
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

    // throw so the button shows could not post
    if (!res.acknowledged) {
        throw new Error("DB insert failed");
    }

    // send back the new post with its id
    return { ...p, id: res.insertedId.toString() };
}
