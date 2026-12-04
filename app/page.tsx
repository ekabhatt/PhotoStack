"use client";

import { useEffect, useState } from "react";

import type { ChangeEvent, DragEvent } from "react";
import { readChosenFolder, readDroppedFolder, releaseFolderPreviews } from "./folder-photos";
import type { FolderPhoto, PhotoFolder } from "./folder-photos";
import PhotoUploader from "@/components/PhotoUploader";

function PhotoThumbnail({ photo }: { photo: FolderPhoto }) {
    const [failed, setFailed] = useState(false);

    return (
        <li>
            {/* Browser image event: show a placeholder if the file cannot be decoded. */}
            {photo.url && !failed ? (
                <img
                    src={photo.url}
                    alt={`Preview of ${photo.name}`}
                    width={180}
                    height={120}
                    onError={() => setFailed(true)}
                />
            ) : (
                <p className="photo-placeholder">Preview unavailable</p>
            )}
            {photo.name}
        </li>
    );
}

export default function Home() {
    const [showResult, setShowResult] = useState(false);
    const [imageUrl, setImageUrl] = useState("");
    const [error, setError] = useState("");

    const [folder, setFolder] = useState<PhotoFolder | null>(null);
    const [readingFolder, setReadingFolder] = useState(false);

    useEffect(() => {
        return () => {
            if (folder) {
                releaseFolderPreviews(folder);
            }
        };
    }, [folder]);

    async function selectFolder(readFolder: () => PhotoFolder | Promise<PhotoFolder>) {
        if (readingFolder || showResult) {
            return;
        }

        setError("");
        setReadingFolder(true);

        try {
            setFolder(await readFolder());
        } catch (folderError) {
            setError(folderError instanceof Error ? folderError.message : "Could not read the folder.");
        }

        setReadingFolder(false);
    }

    async function handleDrop(event: DragEvent<HTMLDivElement>) {
        // Browser drop event: prevent the default action of opening the dropped item.
        event.preventDefault();
        await selectFolder(() => readDroppedFolder(event.dataTransfer.items));
    }

    async function handleFolderChoice(event: ChangeEvent<HTMLInputElement>) {
        // Browser file input: copy its FileList before clearing it so the same folder can be picked again.
        const files = Array.from(event.currentTarget.files ?? []);
        event.currentTarget.value = "";

        if (files.length > 0) {
            await selectFolder(() => readChosenFolder(files));
        }
    }

    useEffect(() => {
        async function getResult() {
            try {
                const res = await fetch("/api/results");

                if (res.status >= 400) {
                    setError("Could not load the sample result.");
                } else {
                    const data = await res.json();
                    setImageUrl(data.imageUrl);
                }
            } catch {
                setError("Could not load the sample result.");
            }

            setShowResult(false);
        }

        if (showResult) {
            getResult();
        }
    }, [showResult]);

    return (
        <main>
            <h1>PhotoStacker</h1>

            {imageUrl ? (
                <section>
                    <h2>Stacked result</h2>
                    <p>Precomputed result from the eight-photo sample burst.</p>
                    <img src={imageUrl} alt="Stacked photo of an owl" width={1000} />

                    <button type="button" onClick={() => {
                        setImageUrl("");
                        setShowResult(false);
                    }}>
                        Back to folder
                    </button>
                </section>
            ) : (
                <section>
                    <h2>Choose a folder</h2>

                    <PhotoUploader />

                    {/* Browser drag event: cancel dragover so the box can accept a drop. */}
                    <div
                        className="folder-drop"
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={handleDrop}
                    >
                        <p>Drag a folder of photos here</p>
                        <label htmlFor="folder-choice">Or choose a folder</label>
                        {/* Browser-specific input attribute: open a folder picker instead of a file picker. */}
                        <input
                            id="folder-choice"
                            type="file"
                            webkitdirectory=""
                            disabled={readingFolder || showResult}
                            onChange={handleFolderChoice}
                        />
                    </div>

                    {readingFolder ? <p>Reading folder...</p> : null}

                    {folder ? (
                        <>
                            <h2>Selected folder</h2>
                            <p>{folder.name} · {folder.photos.length} photos</p>

                            <ul className="folder-photos">
                                {folder.photos.map((photo) => (
                                    <PhotoThumbnail key={photo.url || photo.name} photo={photo} />
                                ))}
                            </ul>

                            <button type="button" disabled={readingFolder || showResult} onClick={() => {
                                setError("");
                                setShowResult(true);
                            }}>
                                {folder.isSampleBurst ? "Stack this folder" : "Show sample result"}
                            </button>
                        </>
                    ) : null}

                    {showResult ? <p>Loading sample result...</p> : null}
                    {error ? <p>{error}</p> : null}
                </section>
            )}
        </main>
    );
}
