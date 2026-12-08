import PhotoUploader from "@/components/PhotoUploader";

export default function Home() {
    return (
        <main>
            <h1>PhotoStacker</h1>
            <div className="card">
                <h2>What is PhotoStacker?</h2>
                <p>
                    PhotoStacker combines a burst of photos of the same scene into one cleaner photo.
                    Every single shot has some grainy noise. Stacking averages the shots, so the noise
                    fades and the details stay.
                </p>
                <ol>
                    <li>Choose a folder of photos.</li>
                    <li>Pick the photos you want to stack.</li>
                    <li>Wait a few seconds, then compare the result with a single frame and download it.</li>
                </ol>
            </div>
            <div className="card">
                <h2>Choose a folder</h2>
                <PhotoUploader />
            </div>
        </main>
    );
}
