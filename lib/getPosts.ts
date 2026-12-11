// reads every post from mongo for the board
// made by ekabhat

import getCollection from "@/lib/db";
import type { Post } from "@/lib/db";

export default async function getPosts(): Promise<Post[]> {
    const posts = await getCollection("posts");
    // empty filter gets all posts
    const docs = await posts.find({}).toArray();

    // turn mongo docs into plain posts with a string id
    const list: Post[] = docs.map((doc) => ({
        id: doc._id.toString(),
        imageUrl: doc.imageUrl,
        author: doc.author,
        photoCount: doc.photoCount,
        createdAt: doc.createdAt,
    }));

    // mongo gives oldest first so reverse for newest first
    return list.reverse();
}
