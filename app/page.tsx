import PhotoUploader from "@/components/PhotoUploader";

export default function Home() {
    return (
        <main>
            <h1>PhotoStacker</h1>
            <section>
                <h2>Choose a folder</h2>
                <PhotoUploader />
            </section>
        </main>
    );
}
