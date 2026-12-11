// result page runs the progress bar gets the stacked photo from our api and shows it
// made by yi

"use client";

import { useContext, useEffect, useState } from "react";
import { PhotoContext } from "@/components/PhotoProvider";
import ReturnHomeButton from "@/components/ReturnHomeButton";
import LinkButton from "@/components/LinkButton";
import ProgressBar from "@/components/ProgressBar";
import FinalImage from "@/components/FinalImage";
import ShowSingleFrame from "@/components/ShowSingleFrame";
import DownloadButton from "@/components/DownloadButton";
import PostButton from "@/components/PostButton";
import { MIN_PHOTOS } from "@/components/ProcessButton";

const TOTAL_SECONDS = 5;

export default function Result() {
    const { folder, selected, stackedUrl, setStackedUrl } = useContext(PhotoContext);
    // First visit after choosing a folder: start the bar at 0.
    // Coming back later: the result is already saved in Context, so skip straight to the end.
    const [seconds, setSeconds] = useState(stackedUrl === "" ? 0 : TOTAL_SECONDS);
    const [showOriginal, setShowOriginal] = useState(false);
    const [error, setError] = useState("");

    // Count up one second at a time until TOTAL_SECONDS, to fill the progress bar.
    useEffect(() => {
        const timer = setTimeout(() => {
            if (seconds < TOTAL_SECONDS) {
                setSeconds(seconds + 1);
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [seconds]);

    // Send the first ticked photo's name and how many are ticked to our API route,
    // and get the stacked photo back. Show an error if it fails.
    // Skip it if we already have the stacked photo for this folder,
    // or if fewer than MIN_PHOTOS photos are ticked (no folder means none are ticked).
    useEffect(() => {
        if (stackedUrl !== "" || selected.length < MIN_PHOTOS) {
            return;
        }

        async function fetchResult(): Promise<void> {
            const rawData = await fetch("/api/results?first=" + selected[0] + "&count=" + selected.length);
            if (rawData.status > 299) {
                setError("Something went wrong (error " + rawData.status + "). Please try again.");
            } else {
                const data: { imageUrl: string } = await rawData.json();
                setStackedUrl(data.imageUrl);
            }
        }
        fetchResult()
            .catch((e: Error) => setError("Something went wrong: " + e));
    }, [selected, stackedUrl, setStackedUrl]);

    // No folder chosen yet, for example after the page was refreshed.
    if (!folder) {
        return (
            <main>
                <h1>No photos chosen yet</h1>
                <ReturnHomeButton />
            </main>
        );
    }

    // The nav bar can open this page even when fewer than MIN_PHOTOS photos are ticked.
    if (selected.length < MIN_PHOTOS) {
        return (
            <main>
                <h1>Tick at least {MIN_PHOTOS} photos first</h1>
                <LinkButton href="/preview" text="Go back and pick photos" />
            </main>
        );
    }

    if (error) {
        return (
            <main>
                <h1>Something went wrong</h1>
                <p>{error}</p>
                <ReturnHomeButton />
            </main>
        );
    }

    // The single frame to compare with: the first ticked photo.
    const firstPhoto = folder.photos.filter((photo) => selected.includes(photo.name))[0];

    return (
        <main>
            {
                seconds < TOTAL_SECONDS || stackedUrl === ""
                    ?
                    <>
                        <h1>Stacking {selected.length} photos...</h1>
                        <ProgressBar done={seconds} total={TOTAL_SECONDS} />
                    </>
                    :
                    <>
                        <h1>Your stacked photo</h1>
                        <FinalImage
                            src={showOriginal ? firstPhoto.url : stackedUrl}
                            count={selected.length}
                            showOriginal={showOriginal}
                        />
                        <ShowSingleFrame
                            onHold={() => setShowOriginal(true)}
                            onRelease={() => setShowOriginal(false)}
                        />
                        <DownloadButton src={stackedUrl} />
                        <PostButton src={stackedUrl} count={selected.length} />
                    </>
            }
        </main>
    );
}
