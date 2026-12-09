"use server";

import getCollection from "@/lib/db";
import type { Post } from "@/lib/db";

// placeholder until yi's login gives us a real user
const AUTHOR = "anonymous";

export default async function addPost(imageUrl: string, photoCount: number): Promise<Post> {
    const p = {
        imageUrl: imageUrl,
        author: AUTHOR,
        photoCount: photoCount,
        createdAt: new Date().toISOString(),
    };

    const posts = await getCollection("posts");
    const res = await posts.insertOne({ ...p });

    if (!res.acknowledged) {
        throw new Error("DB insert failed");
    }

    return { ...p, id: res.insertedId.toString() };
}
