// posts board page shows every posted stacked photo newest first
// made by ekabhat

import PostCard from "@/components/PostCard";
import getPosts from "@/lib/getPosts";

// ssr so new posts show on every visit
export const dynamic = "force-dynamic";

export default async function Board() {
    // read all posts from mongo on the server
    const posts = await getPosts();

    return (
        <main>
            <h1>Posts board</h1>
            {/* empty message if no posts else one card per post */}
            {posts.length === 0 ? (
                <p>No posts yet</p>
            ) : (
                posts.map((post) => <PostCard key={post.id} post={post} />)
            )}
        </main>
    );
}
