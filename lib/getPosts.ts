import getCollection from "@/lib/db";
import type { Post } from "@/lib/db";

export default async function getPosts(): Promise<Post[]> {
    const posts = await getCollection("posts");
    const docs = await posts.find({}).toArray();

    // mongo returns oldest first so flip it
    const list: Post[] = docs.map((doc) => ({
        id: doc._id.toString(),
        imageUrl: doc.imageUrl,
        author: doc.author,
        photoCount: doc.photoCount,
        createdAt: doc.createdAt,
    }));

    return list.reverse();
}
