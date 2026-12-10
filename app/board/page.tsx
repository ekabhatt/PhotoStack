import PostCard from "@/components/PostCard";
import getPosts from "@/lib/getPosts";

//ssr so new posts show on every visit
export const dynamic = "force-dynamic";

export default async function Board() {
    const posts = await getPosts();

    return (
        <main>
            <h1>Posts board</h1>
            {posts.length === 0 ? (
                <p>No posts yet</p>
            ) : (
                posts.map((post) => <PostCard key={post.id} post={post} />)
            )}
        </main>
    );
}
